package main

import (
	"carvanak/internal/accessmanager"
	"carvanak/internal/identity"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/web"
	"context"
	"encoding/json"
	"github.com/google/uuid"
	"io"
	"net/http"
	"slices"
	"strings"
)

func init() {
	for _, action := range []string{"list", "create", "update", "delete"} {
		moduleHandlers["accessmanager."+action+"-roles"] = func(db sqlite.DB) http.Handler { return rolesHandler(db, action) }
	}
}

type roleIAM interface {
	identity.RoleStore
	identity.AccessLog
	TeamDirectory(context.Context) (identity.Directory, error)
}
type roleSource struct{ roleIAM }

func (s roleSource) Roles(ctx context.Context) ([]accessmanager.Role, []string, error) {
	dir, err := s.TeamDirectory(ctx)
	roles := []accessmanager.Role{}
	ids := []string{}
	for _, v := range dir.Roles {
		if v.ID != identity.UnassignedRole {
			roles = append(roles, accessmanager.Role{ID: v.ID, Name: v.Name, Scopes: v.Scopes})
		}
	}
	for _, m := range dir.Members {
		ids = append(ids, m.Role)
	}
	return roles, ids, err
}
func rolesHandler(db roleIAM, action string) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		ctx := r.Context()
		keys := web.RolePermissions(r)
		if action == "list" {
			src := roleSource{db}
			var out accessmanager.Directory
			var err error
			if v := web.PluginRelease(ctx, "accessmanager"); v != nil {
				roles, ids, e := src.Roles(ctx)
				if e != nil {
					web.ModuleProblem(w, r, 503)
					return
				}
				in, _ := json.Marshal(map[string]any{"RolesList": roles, "Assignments": ids, "Available": keys})
				b, e := v.Run(ctx, in)
				if e != nil || json.Unmarshal(b, &out) != nil {
					web.ModuleProblem(w, r, 503)
					return
				}
			} else {
				out, err = accessmanager.List(ctx, src, keys)
			}
			if err != nil {
				web.ModuleProblem(w, r, 503)
				return
			}
			w.Header().Set("Content-Type", "application/json")
			json.NewEncoder(w).Encode(out)
			return
		}
		id := r.PathValue("id")
		status := 500
		defer func() {
			db.RecordAccess(ctx, identity.Event{Actor: web.StaffActor(r), Operation: "accessmanager." + action + "." + id, Status: status})
		}()
		fail := func(code int) { status = code; web.ModuleProblem(w, r, code) }
		var role identity.Role
		var prior *identity.Role
		if action != "create" {
			if uuid.Validate(id) != nil || id == identity.UnassignedRole {
				fail(400)
				return
			}
			old, err := db.RoleByID(ctx, id)
			if err != nil {
				fail(503)
				return
			}
			if old == nil {
				fail(404)
				return
			}
			role = *old
			prior = old
		} else {
			id = uuid.NewString()
			role.ID = id
		}
		if action != "delete" {
			var body struct {
				Name   string
				Scopes []string
			}
			dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 16384))
			dec.DisallowUnknownFields()
			if !strings.HasPrefix(r.Header.Get("Content-Type"), "application/json") || dec.Decode(&body) != nil || dec.Decode(new(any)) != io.EOF {
				fail(400)
				return
			}
			role.Name = body.Name
			role.Scopes = body.Scopes
		}
		plan, planErr := planMutation(ctx, "accessmanager", accessmanager.Mutation{Operation: action, Name: role.Name, Scopes: role.Scopes, Available: keys}, accessmanager.Plan)
		if planErr != nil {
			fail(503)
			return
		}
		if plan.Port != "role."+action {
			fail(400)
			return
		}
		if action != "delete" {
			if !slices.Equal(plan.Scopes, role.Scopes) {
				fail(403)
				return
			}
			role.Name, role.Scopes = plan.Name, plan.Scopes
		}
		grants := map[string]bool{}
		for _, k := range keys {
			grants[k] = true
		}
		err := identity.SaveRoleSnapshot(ctx, db, role, action == "delete", prior, func(id string) bool { return grants[id+".read"] }, grants)
		if err == identity.Invalid {
			fail(400)
			return
		}
		if err == identity.ErrDirectoryUnavailable {
			fail(503)
			return
		}
		if err != nil {
			fail(409)
			return
		}
		status = 204
		w.WriteHeader(status)
	})
}
