package main

import (
	"carvanak/internal/identity"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/users"
	"context"
	"encoding/json"
	"io"
	"net/http"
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
func directoryHandler(d users.Directory) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "private, no-store")
		v := r.URL.Query()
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
			q = users.Query{ID: q.ID, Page: 1, Size: 10}
		}
		result, err := users.List(r.Context(), d, q)
		if err == users.ErrQuery {
			w.WriteHeader(400)
			return
		}
		if err != nil {
			w.WriteHeader(500)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		enc := json.NewEncoder(w)
		if roles {
			enc.Encode(result.Assignable)
			return
		}
		if q.ID != "" {
			if len(result.Rows) == 0 {
				w.WriteHeader(404)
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
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		a := identity.StaffAction{Action: action, ID: r.PathValue("id")}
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
		var body map[string]json.RawMessage
		dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 180000))
		if dec.Decode(&body) != nil || dec.Decode(new(any)) != io.EOF {
			w.WriteHeader(400)
			return
		}
		if action == "profile" && body["portrait"] != nil {
			var photo []byte
			if body["portrait"][0] != '"' || json.Unmarshal(body["portrait"], &photo) != nil {
				w.WriteHeader(400)
				return
			}
			a.Portrait = &photo
			delete(body, "portrait")
		}
		removeOnly := a.Portrait != nil && len(*a.Portrait) == 0 && body["name"] == nil && body["phone"] == nil
		if removeOnly {
			delete(fields, "name")
			delete(fields, "phone")
		}
		if action == "profile" && !removeOnly && a.ID != "owner" && body["nextStatus"] != nil {
			if string(body["nextStatus"]) == `""` {
				w.WriteHeader(400)
				return
			}
			fields["nextStatus"] = &a.NextStatus
		}
		if len(body) != len(fields) {
			w.WriteHeader(400)
			return
		}
		for key, dst := range fields {
			if string(body[key]) == "null" || json.Unmarshal(body[key], dst) != nil {
				w.WriteHeader(400)
				return
			}
		}
		var err error
		switch {
		case removeOnly:
			err = store.RemovePanelPortrait(r.Context(), a)
		case action == "create":
			err = identity.AddPanelMember(r.Context(), store, newUser)
		case action == "profile" && a.ID == "owner":
			if !identity.ValidatePanelCard(&a) {
				w.WriteHeader(400)
				return
			}
			err = store.SaveStaffCard(r.Context(), "owner", identity.StaffCard{Name: a.Name, Phone: a.Phone, Portrait: a.Portrait})
		default:
			err = identity.ActOnStaff(r.Context(), store, a)
		}
		if err == identity.Invalid {
			w.WriteHeader(400)
			return
		}
		if err != nil {
			w.WriteHeader(409)
			return
		}
		w.WriteHeader(204)
	})
}
