package main

import (
	"carvanak/internal/identity"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/shared/partyref"
	"carvanak/internal/users"
	"carvanak/internal/web"
	"context"
	"encoding/json"
	"io"
	"net/http"
	"net/url"
	"strconv"
)

func init() {
	for _, action := range []string{"create", "profile", "password", "approve", "role", "suspend", "activate"} {
		moduleHandlers["users."+action+"-panel-member"] = func(db sqlite.DB) http.Handler { return staffActionHandler(db, action) }
	}
	moduleHandlers["users.panel-member-details"] = func(db sqlite.DB) http.Handler { return directoryHandler(db) }
	moduleHandlers["users.assignable-roles"] = func(db sqlite.DB) http.Handler { return directoryHandler(db) }
	moduleHandlers["users.list-members"] = func(db sqlite.DB) http.Handler { return directoryHandler(db) }
}
func directoryHandler(d users.Directory) http.Handler { return directoryView(d, false) }
func directoryView(d users.Directory, raw bool) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "private, no-store")
		r = r.WithContext(web.StaffContext(r))
		v, err := url.ParseQuery(r.URL.RawQuery)
		if err != nil {
			web.ModuleProblem(w, r, 400)
			return
		}
		for key, vals := range v {
			switch key {
			case "search", "page", "size":
				if len(vals) != 1 {
					web.ModuleProblem(w, r, 400)
					return
				}
			case "role", "status", "sort":
			default:
				web.ModuleProblem(w, r, 400)
				return
			}
		}
		q := users.Query{Page: 1, Size: 10, Search: v.Get("search"), Roles: v["role"], Statuses: v["status"], Sort: v["sort"]}
		if v.Has("page") {
			q.Page, _ = strconv.Atoi(v.Get("page"))
		}
		if v.Has("size") {
			q.Size, _ = strconv.Atoi(v.Get("size"))
		}
		q.ID = r.PathValue("id")
		roles := r.URL.Path == "/admin/api/modules/users/assignable-roles"
		if roles {
			q.ID = "roles-only"
		}
		if q.ID != "" {
			if len(v) != 0 {
				web.ModuleProblem(w, r, 400)
				return
			}
			q = users.Query{ID: q.ID, Page: 1, Size: 10}
		}
		var result users.Page
		if release := web.PluginRelease(r.Context(), "users"); release != nil {
			input, _ := json.Marshal(q)
			out, runErr := release.Run(r.Context(), input)
			var approved *users.Query
			if runErr != nil || json.Unmarshal(out, &approved) != nil {
				web.ModuleProblem(w, r, 503)
				return
			}
			if approved == nil {
				web.ModuleProblem(w, r, 400)
				return
			}
			w.Header().Set("X-Users-Runtime", "wasm")
			result, err = d.ListMembers(r.Context(), *approved)
		} else {
			result, err = users.List(r.Context(), d, q)
		}
		if err == errIAMUnavailable {
			web.ModuleProblem(w, r, 503)
			return
		}
		if err == users.ErrQuery {
			web.ModuleProblem(w, r, 400)
			return
		}
		if err != nil {
			web.ModuleProblem(w, r, 500)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		enc := json.NewEncoder(w)
		if raw {
			enc.Encode(result)
			return
		}
		if roles {
			enc.Encode(result.Assignable)
			return
		}
		if q.ID != "" {
			if len(result.Rows) == 0 {
				web.ModuleProblem(w, r, 404)
				return
			}
			enc.Encode(result.Rows[0])
			return
		}
		enc.Encode(result)
	})
}

type panelWriter interface {
	identity.StaffActionStore
	identity.Registration
	RemovePanelPortrait(context.Context, identity.StaffAction) error
	SaveStaffCard(context.Context, string, identity.StaffCard) error
}

func staffActionHandler(store panelWriter, action string) http.Handler {
	return parseAction(store, action, nil)
}
func parseAction(store panelWriter, action string, remote http.HandlerFunc) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		r = r.WithContext(web.StaffContext(r))
		a := identity.StaffAction{Actor: web.StaffActor(r), Action: action, ID: r.PathValue("id")}
		fields := map[string]*string{"status": &a.Status, "roleId": &a.RoleID}
		var newUser identity.NewPanelMember
		switch action {
		case "create":
			fields = map[string]*string{"firstName": &newUser.FirstName, "lastName": &newUser.LastName, "phone": &newUser.Phone, "email": &newUser.Email, "password": &newUser.Password, "confirmation": &newUser.Confirmation, "nextRole": &newUser.NextRole}
		case "profile":
			if a.ID == "owner" {
				fields = map[string]*string{}
			}
			fields["name"] = &a.Name
			fields["phone"] = &a.Phone
		case "password":
			fields["password"] = &a.Password
			fields["confirmation"] = &a.Confirmation
		case "role", "activate", "approve":
			fields["nextRole"] = &a.NextRole
		}
		body := make(map[string]json.RawMessage)
		dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 180000))
		start, err := dec.Token()
		if err != nil || start != json.Delim('{') {
			web.ModuleProblem(w, r, 400)
			return
		}
		for dec.More() {
			key, err := dec.Token()
			name, ok := key.(string)
			var value json.RawMessage
			if err != nil || !ok || body[name] != nil || dec.Decode(&value) != nil {
				web.ModuleProblem(w, r, 400)
				return
			}
			body[name] = value
		}
		if end, err := dec.Token(); err != nil || end != json.Delim('}') || dec.Decode(new(any)) != io.EOF {
			web.ModuleProblem(w, r, 400)
			return
		}
		if raw, ok := body["jobTitle"]; ok && (action == "profile" || action == "create") {
			var title string
			if len(raw) == 0 || raw[0] != '"' || json.Unmarshal(raw, &title) != nil || !identity.ValidJobTitle(&title) {
				web.ModuleProblem(w, r, 400)
				return
			}
			if action == "create" {
				newUser.JobTitle = &title
			} else {
				a.JobTitle = &title
			}
			delete(body, "jobTitle")
		}
		if action == "profile" && body["portrait"] != nil {
			var photo []byte
			if body["portrait"][0] != '"' || json.Unmarshal(body["portrait"], &photo) != nil {
				web.ModuleProblem(w, r, 400)
				return
			}
			a.Portrait = &photo
			delete(body, "portrait")
		}
		removeOnly := a.Portrait != nil && len(*a.Portrait) == 0 && body["name"] == nil && body["phone"] == nil
		if removeOnly && a.JobTitle != nil {
			web.ModuleProblem(w, r, 400)
			return
		}
		if removeOnly {
			delete(fields, "name")
			delete(fields, "phone")
		}
		if action == "profile" && !removeOnly && a.ID != "owner" && body["nextStatus"] != nil {
			if string(body["nextStatus"]) == `""` {
				web.ModuleProblem(w, r, 400)
				return
			}
			fields["nextStatus"] = &a.NextStatus
		}
		if len(body) != len(fields) {
			web.ModuleProblem(w, r, 400)
			return
		}
		for key, dst := range fields {
			if string(body[key]) == "null" || json.Unmarshal(body[key], dst) != nil {
				web.ModuleProblem(w, r, 400)
				return
			}
		}
		if a.Actor != "owner" && (a.Actor == "" ||
			a.ID == "owner" || a.ID == a.Actor || a.NextStatus != "") {
			web.ModuleProblem(w, r, 403)
			return
		}
		if remote != nil {
			remote(w, r)
			return
		}
		m := users.Mutation{Operation: action, Owner: a.ID == "owner", RemoveOnly: removeOnly, Status: a.Status, NextStatus: a.NextStatus, Name: a.Name, Phone: a.Phone, FirstName: newUser.FirstName, LastName: newUser.LastName, Email: newUser.Email}
		if action == "create" {
			m.Phone = newUser.Phone
		}
		plan, planErr := planMutation(r.Context(), "users", m, users.Plan)
		if planErr != nil {
			web.ModuleProblem(w, r, 503)
			return
		}
		// Bind each port to the authenticated operation. A guest cannot switch
		// authority, target, status, role, credentials or portrait.
		switch {
		case plan.Port == "portrait.remove" && action == "profile" && removeOnly:
			err = store.RemovePanelPortrait(r.Context(), a)
		case plan.Port == "register" && action == "create":
			newUser.FirstName, newUser.LastName, newUser.Phone, newUser.Email = plan.FirstName, plan.LastName, plan.Phone, plan.Email
			ctx, proceed := web.PrepareCreation(w, r, store, "users", "person", newUser.FirstName+" "+newUser.LastName, newUser, partyref.Seed{FirstName: newUser.FirstName, LastName: newUser.LastName})
			if !proceed {
				return
			}
			err = identity.AddPanelMember(ctx, store, newUser)
		case plan.Port == "owner.profile" && action == "profile" && !removeOnly && a.ID == "owner":
			a.Name, a.Phone = plan.Name, plan.Phone
			if !identity.ValidatePanelCard(&a) {
				web.ModuleProblem(w, r, 400)
				return
			}
			err = store.SaveStaffCard(r.Context(), "owner", identity.StaffCard{Name: a.Name, Phone: a.Phone, Portrait: a.Portrait, JobTitle: a.JobTitle})
		case plan.Port == "member."+action && action != "create" && !removeOnly && a.ID != "owner":
			if action == "profile" {
				a.Name, a.Phone = plan.Name, plan.Phone
			}
			err = identity.ActOnStaff(r.Context(), store, a)
		default:
			web.ModuleProblem(w, r, 400)
			return
		}
		if err == identity.ErrDelegation {
			web.ModuleProblem(w, r, 403)
			return
		}
		if err == identity.Invalid {
			web.ModuleProblem(w, r, 400)
			return
		}
		if err != nil {
			web.ModuleProblem(w, r, 409)
			return
		}
		w.WriteHeader(204)
	})
}
