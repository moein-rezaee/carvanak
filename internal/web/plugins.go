package web

import (
	"carvanak/internal/identity"
	"carvanak/internal/shared/plugins"
	"context"
	_ "embed"
	"encoding/json"
	"errors"
	"io"
	"maps"
	"mime"
	"net/http"
	"slices"
	"strings"
)

//go:embed plugin-api.json
var pluginRaw []byte

//go:embed packages.json
var packageManifest []byte
var pluginSpec = func() []byte {
	spec, err := localizeExamples(pluginRaw, nil)
	if err != nil {
		panic(err)
	}
	return spec
}()

type pluginView struct{}

func currentRegistry(r *http.Request) registry {
	if view, ok := r.Context().Value(pluginView{}).(registry); ok {
		return view
	}
	return registered
}

// Only audited v2 releases with no eager schema or background work are
// admitted. Never interpret uploaded code, paths or client-supplied manifests.
func LocalPlugins(store plugins.Store) (*plugins.Engine, error) {
	var base []string
	var packages []plugins.Package
	if err := json.Unmarshal(packageManifest, &packages); err != nil {
		return nil, err
	}
	owned := map[string]bool{}
	for _, p := range packages {
		var deps []string
		for _, id := range p.Modules {
			found := false
			for _, m := range registered.modules {
				if m.ID != id {
					continue
				}
				if m.Contribution == nil || len(m.Contribution.Migrations) != 0 || m.Contribution.Version != p.Version || len(m.Contribution.Optional) > 0 {
					return nil, plugins.ErrConflict
				}
				for _, dep := range m.Requires {
					if !slices.Contains(p.Modules, dep) && !slices.Contains(deps, dep) {
						deps = append(deps, dep)
					}
				}
				found = true
			}
			if !found {
				return nil, plugins.ErrUnknown
			}
			owned[id] = true
		}
		slices.Sort(deps)
		if !slices.Equal(deps, p.Requires) {
			return nil, plugins.ErrConflict
		}
	}
	for _, m := range registered.modules {
		if !owned[m.ID] {
			for _, dep := range m.Requires {
				if owned[dep] {
					return nil, plugins.ErrConflict
				}
			}
			base = append(base, m.ID)
		}
	}
	return plugins.New(store, base, packages)
}
func WithPlugins(next http.Handler, e *plugins.Engine) http.Handler {
	if e == nil {
		return next
	}
	active := registered
	active.specs = maps.Clone(active.specs)
	active.specs["plugins"] = pluginSpec

	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if !strings.HasPrefix(r.URL.Path, "/admin") {
			next.ServeHTTP(w, r)
			return
		}
		off, err := e.Inactive(r.Context())
		if err != nil {
			pluginProblem(w, r, 503)
			return
		}
		view := active
		for _, module := range off {
			view = view.without(module)
		}
		if len(off) > 0 {
			view.specs["plugins"] = pluginSpec
		}
		next.ServeHTTP(w, r.WithContext(context.WithValue(r.Context(), pluginView{}, view)))
	})
}
func pluginProblem(w http.ResponseWriter, r *http.Request, status int) {
	code := map[int]string{400: "validation_error", 401: "unauthorized", 403: "forbidden", 404: "not_found", 409: "conflict", 503: "unavailable"}[status]
	tag := coreCatalog.Resolve(r.Header.Get("Accept-Language"), pilotLanguages.Base, pilotLanguages.Enabled).Tag.String()
	languageHeaders(w, tag)
	title, detail := localizedProblem(nil, tag, "error.", code)
	writeProblem(w, r, status, code, title, detail, detail)
}
func MountPlugins(mux *http.ServeMux, e *plugins.Engine, store identity.Store) {
	if e == nil {
		return
	}
	handler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "private, no-store")
		if staffAuthorized(r) {
			pluginProblem(w, r, 403)
			return
		}
		if _, ok := ownerSession(store)(r); !ok {
			pluginProblem(w, r, 401)
			return
		}
		if r.URL.Path == "/api/v1/plugins/openapi.json" {
			w.Header().Set("Content-Type", "application/json")
			w.Write(pluginSpec)
			return
		}
		var out plugins.Listing
		var err error
		if r.Method == "POST" {
			if r.Header.Get("X-Carvanak") != "1" {
				pluginProblem(w, r, 403)
				return
			}
			typ, _, _ := mime.ParseMediaType(r.Header.Get("Content-Type"))
			d := json.NewDecoder(http.MaxBytesReader(w, r.Body, 2048))
			d.DisallowUnknownFields()
			var in plugins.Command
			in.Revision = -1
			if typ != "application/json" || d.Decode(&in) != nil || d.Decode(new(any)) != io.EOF || in.Revision < 0 || in.Version == "" || in.ID == "" {
				pluginProblem(w, r, 400)
				return
			}
			out, err = e.Change(r.Context(), true, in)
		} else {
			out, err = e.List(r.Context(), true)
		}
		switch {
		case err == nil:
			reply(w, 200, out)
		case errors.Is(err, plugins.ErrInvalid):
			pluginProblem(w, r, 400)
		case errors.Is(err, plugins.ErrConflict):
			pluginProblem(w, r, 409)
		case errors.Is(err, plugins.ErrUnknown):
			pluginProblem(w, r, 404)
		default:
			pluginProblem(w, r, 503)
		}
	})
	guard := http.NewCrossOriginProtection()
	guard.SetDenyHandler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { pluginProblem(w, r, 403) }))
	for _, path := range []string{"GET /api/v1/plugins", "POST /api/v1/plugins", "GET /api/v1/plugins/openapi.json"} {
		mux.Handle(path, guard.Handler(handler))
	}
}
