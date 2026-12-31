package web

import (
	"carvanak/internal/identity"
	"carvanak/internal/shared/partyref"
	"carvanak/internal/shared/plugins"
	"crypto/sha256"
	"encoding/json"
	"errors"
	"github.com/google/uuid"
	"io"
	"net/http"
)

const referenceRoot = "/api/v1/plugins/references/"

func partyUUID(s string) bool {
	u, err := uuid.Parse(s)
	return err == nil && u.String() == s && u.Version() == 4 && u.Variant() == uuid.RFC4122
}
func mountReferences(mux *http.ServeMux, e *plugins.Engine, store identity.Store, guard *http.CrossOriginProtection) {
	db, ok := store.(interface {
		partyref.Store
		plugins.Store
	})
	if !ok || !e.UsesStore(db) {
		return
	}
	handler := func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "private, no-store")
		fail := func(n int) { pluginProblem(w, r, n) }
		if staffAuthorized(r) || r.Header.Get("X-Carvanak") != "1" {
			fail(403)
			return
		}
		if _, ok := ownerSession(store)(r); !ok {
			fail(401)
			return
		}
		ctx := r.Context()
		module := r.PathValue("module")
		state, err := e.List(ctx, true)
		if err != nil {
			fail(503)
			return
		}
		if (module != "users" && module != "customer") || !state.Installed[module].Active || PluginRelease(ctx, module) == nil {
			fail(404)
			return
		}
		send := func(x any) { w.Header().Set("Content-Type", "application/json"); json.NewEncoder(w).Encode(x) }
		available := state.Installed["party"].Active
		dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 16384))
		dec.DisallowUnknownFields()
		if r.Method == "POST" {
			var q struct {
				IDs []string `json:"ids"`
			}
			if dec.Decode(&q) != nil || dec.Decode(new(any)) != io.EOF || len(q.IDs) > 200 {
				fail(400)
				return
			}
			for _, id := range q.IDs {
				if !partyUUID(id) {
					fail(400)
					return
				}
			}
			refs, err := db.References(ctx, module, q.IDs)
			if err != nil {
				fail(503)
				return
			}
			send(map[string]any{"available": available, "references": refs})
			return
		}
		var c partyref.Change
		if dec.Decode(&c) != nil || dec.Decode(new(any)) != io.EOF || !partyUUID(c.ID) || !partyUUID(c.Request) || c.Expected == nil || *c.Expected < 0 || *c.Expected >= 1<<53 || c.Party == nil || (*c.Party != "" && !partyUUID(*c.Party)) {
			fail(400)
			return
		}
		var p struct{ ID, Kind string }
		if *c.Party != "" {
			if !available {
				fail(503)
				return
			}
			body, _ := json.Marshal(map[string]string{"id": *c.Party})
			raw, err := e.Invoke(ctx, true, "party", "/api/v1/extensions/party/read", "post", body)
			if errors.Is(err, plugins.ErrUnknown) {
				fail(404)
				return
			}
			if err != nil || json.Unmarshal(raw, &p) != nil || p.ID != *c.Party {
				fail(503)
				return
			}
		}
		cookie, _ := r.Cookie("carvanak")
		ref, err := db.ChangeReference(ctx, sha256.Sum256([]byte(cookie.Value)), module, c, p.Kind, state.Revision)
		if errors.Is(err, partyref.Conflict) {
			fail(409)
			return
		}
		if err != nil {
			fail(503)
			return
		}
		send(ref)
	}
	for _, verb := range []string{"POST", "PUT"} {
		mux.Handle(verb+" "+referenceRoot+"{module}", guard.Handler(http.HandlerFunc(handler)))
	}
}
