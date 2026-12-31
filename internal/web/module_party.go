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
	"slices"
	"strings"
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
func mountReferences(mux *http.ServeMux, e *plugins.Engine, store identity.Store, guard *http.CrossOriginProtection, providers partyref.Providers) {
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
		release := PluginRelease(ctx, module)
		if !ok || !state.Installed[module].Active || release == nil || release.ReferencePolicy == nil {
			fail(404)
			return
		}
		send := func(x any) { w.Header().Set("Content-Type", "application/json"); json.NewEncoder(w).Encode(x) }
		directory := providers.For(module)
		if bound, ok := directory.(interface{ BoundTo(plugins.Store) bool }); ok && !bound.BoundTo(db) {
			fail(503)
			return
		}
		resolver := partyref.Resolver{Directory: directory, Kinds: release.ReferencePolicy.Kinds}
		provider := resolver.Provider(ctx)
		available := provider == partyref.Shared
		dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 16384))
		dec.DisallowUnknownFields()
		if strings.HasSuffix(r.Pattern, "/reconcile") {
			reconciliation, ok := links.(partyref.Reconciler)
			creator, bound := directory.(interface {
				partyref.Creator
				BoundTo(plugins.Store) bool
			})
			if !ok || !available || !bound || !creator.BoundTo(db) {
				fail(503)
				return
			}
			var result any
			if r.Method == "POST" {
				var q partyref.Filter
				if dec.Decode(&q) != nil || dec.Decode(new(any)) != io.EOF || !q.Valid() || q.After != "" && !partyUUID(q.After) || q.ID != "" && !partyUUID(q.ID) || q.Party != "" && !partyUUID(q.Party) {
					fail(400)
					return
				}
				result, err = reconciliation.Query(ctx, q, state.Revision)
			} else {
				var c partyref.Decision
				if dec.Decode(&c) != nil || dec.Decode(new(any)) != io.EOF || !validDecision(c) {
					fail(400)
					return
				}
				if c.Revision != state.Revision {
					fail(409)
					return
				}
				cookie, _ := r.Cookie("carvanak")
				result, err = reconciliation.Decide(ctx, sha256.Sum256([]byte(cookie.Value)), c, creator)
			}
			switch {
			case errors.Is(err, partyref.Conflict):
				fail(409)
			case errors.Is(err, partyref.InvalidCreation):
				fail(400)
			case errors.Is(err, partyref.Missing):
				fail(404)
			case err != nil:
				fail(503)
			default:
				send(result)
			}
			return
		}
		if r.Method == "POST" {
			var q struct {
				Profile bool     `json:"profile"`
				IDs     []string `json:"ids"`
			}
			if dec.Decode(&q) != nil || dec.Decode(new(any)) != io.EOF || len(q.IDs) > 200 || q.Profile && len(q.IDs) != 1 {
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
			out := map[string]any{"available": available, "references": refs, "provider": provider}
			if q.Profile {
				local, ok := links.(partyref.Profiles)
				if !ok {
					fail(503)
					return
				}
				var linked string
				if len(refs) == 1 {
					linked = refs[0].Party
				}
				profile, err := resolver.Resolve(ctx, local, q.IDs[0], linked)
				switch {
				case errors.Is(err, partyref.Missing):
					fail(404)
					return
				case errors.Is(err, partyref.Conflict):
					fail(409)
					return
				case err != nil:
					fail(503)
					return
				}
				out["profile"] = profile
			}
			send(out)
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
			if err == nil && !slices.Contains(resolver.Kinds, kind) {
				fail(409)
				return
			}
			if err != nil {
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
		mux.Handle(verb+" "+referenceRoot+"{module}/reconcile", guard.Handler(http.HandlerFunc(handler)))
		mux.Handle(verb+" "+referenceRoot+"{module}", guard.Handler(http.HandlerFunc(handler)))
	}
}

func validDecision(c partyref.Decision) bool {
	if !partyUUID(c.ID) || !partyUUID(c.Request) || c.Generation < 1 || c.Revision < 1 {
		return false
	}
	switch c.Action {
	case "link":
		return partyUUID(c.Party) && c.Version > 0 && c.Undo == ""
	case "undo":
		return partyUUID(c.Undo) && c.Undo != c.Request && c.Party == "" && c.Version == 0
	case "create", "keep", "detach":
		return c.Party == "" && c.Version == 0 && c.Undo == ""
	}
	return false
}
