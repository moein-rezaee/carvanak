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
func referenceConsumer(store identity.Store, module string) (partyref.Store, bool) {
	consumers, ok := store.(partyref.Consumers)
	if !ok {
		return nil, false
	}
	return consumers.ReferenceStore(module)
}
func supportsReferences(store identity.Store, module string) bool {
	_, ok := referenceConsumer(store, module)
	return ok
}
func mountReferences(mux *http.ServeMux, e *plugins.Engine, store identity.Store, guard *http.CrossOriginProtection, directory partyref.Directory) {
	db, ok := store.(interface {
		partyref.Consumers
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
		links, ok := referenceConsumer(store, module)
		if !ok || !state.Installed[module].Active || PluginRelease(ctx, module) == nil {
			fail(404)
			return
		}
		send := func(x any) { w.Header().Set("Content-Type", "application/json"); json.NewEncoder(w).Encode(x) }
		available := directory != nil && directory.Available(ctx)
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
			refs, err := links.References(ctx, q.IDs)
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
		var kind string
		if *c.Party != "" {
			if !available {
				fail(503)
				return
			}
			kind, err = directory.Kind(ctx, *c.Party)
			if errors.Is(err, partyref.Missing) {
				fail(404)
				return
			}
			if err != nil || (kind != "person" && kind != "organization") {
				fail(503)
				return
			}
		}
		cookie, _ := r.Cookie("carvanak")
		ref, err := links.ChangeReference(ctx, sha256.Sum256([]byte(cookie.Value)), c, kind, state.Revision)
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
