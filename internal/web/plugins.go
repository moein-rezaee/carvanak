package web

import (
	"carvanak/internal/customer/contract"
	"carvanak/internal/identity"
	"carvanak/internal/platform/partyprovider"
	"carvanak/internal/shared/partyref"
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
	"strconv"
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
type packageKey struct{}

type releases map[string]*plugins.Release

func PluginRelease(ctx context.Context, id string) *plugins.Release {
	v, _ := ctx.Value(packageKey{}).(releases)
	return v[id]
}
func TrustPublisher(e *plugins.Engine, key []byte) error {
	contracts := map[string][]byte{}
	for _, m := range registered.modules {
		if m.OpenAPI != "" {
			spec, err := builtins.ReadFile(m.OpenAPI)
			if err != nil {
				return err
			}
			contracts[m.ID] = spec
		}
	}
	for _, m := range registered.dormant {
		spec, err := builtins.ReadFile(m.OpenAPI)
		if err != nil {
			return err
		}
		contracts[m.ID] = spec
	}
	if err := e.Trust(key, contracts); err != nil {
		return err
	}
	var packages []plugins.Package
	if err := json.Unmarshal(packageManifest, &packages); err != nil {
		return err
	}
	for _, p := range packages {
		if contracts[p.ID] == nil {
			continue
		}
		var required []string
		var routes []byte
		if p.ID == "customer" {
			routes = contract.Routes
			required = []string{"customers", "phones", "addresses", "categories", "countries", "cities", "provinces"}
		}
		if err := e.BindAdapter(p, required, routes); err != nil {
			return err
		}
	}
	e.AllowPreviousContract("customer", "d7bee9b6bb2556f88d5c47b7d55c218eee37eec37cd1dce2a1a15419abaa8012")
	e.AllowPreviousContract("users", "2805894496c398fb1ccaac829e570a7ed2c47e18e4cb880e535e3ac258d9708e")
	e.AllowPreviousContract("customer", "4d545a84074cd6c175c8108d4ae43e73bbdc788eba4040fb3d1b81e2b169c5f0")
	e.AllowPreviousContract("users", "c3a48c8d2532769bd5d0ec333997a74667fa525cc3217e35799b050b989bd748")
	e.AllowLegacyOwner("users", "70e5971467f258dcc06101d1f11d9dde63584b28b6c4bf12ed405eb2609ce36c")
	return nil
}
func DefaultPluginModules() string {
	var packages []plugins.Package
	if json.Unmarshal(packageManifest, &packages) != nil {
		return ""
	}
	ids := []string{"identity"}
	for _, p := range packages {
		ids = append(ids, p.Modules...)
	}
	return strings.Join(ids, ",")
}

func currentRegistry(r *http.Request) registry {
	if view, ok := r.Context().Value(pluginView{}).(registry); ok {
		return view
	}
	return registered
}

// Validate bundled host adapters separately from signed runtime contributions.
func LocalPlugins(store plugins.Store) (*plugins.Engine, error) {
	var base []string
	var packages []plugins.Package
	if err := json.Unmarshal(packageManifest, &packages); err != nil {
		return nil, err
	}
	owned := map[string]bool{}
	packages = slices.DeleteFunc(packages, func(p plugins.Package) bool { return !registered.has(p.ID) })
	for _, p := range packages {
		var deps []string
		for _, id := range p.Modules {
			found := false
			for _, m := range registered.modules {
				if m.ID != id {
					continue
				}
				if p.Headless {
					if _, err := auditContract(m.ID, registered.specs[m.ID]); err != nil {
						return nil, err
					}
				} else if m.Contribution == nil || len(m.Contribution.Migrations) != 0 || m.Contribution.Version != p.Version || len(m.Contribution.Optional) > 0 {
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
	e, err := plugins.New(store, base, packages)
	if err == nil {
		e.SetEntitlement(func(_ context.Context, p plugins.Package) bool { return p.License == "free" })
	}
	return e, err
}
func pluginRequest(path string) bool {
	return strings.HasPrefix(path, referenceRoot) || strings.HasPrefix(path, "/api/v1/extensions/") || strings.HasPrefix(path, "/api/v1/plugins/assets/")
}
func RolePermissions(r *http.Request) []string {
	keys := slices.Sorted(maps.Keys(activePermissions(r)))
	for _, m := range currentRegistry(r).modules {
		if m.Contribution == nil && identity.Delegable(m.ID) {
			keys = append(keys, m.ID+".read", m.ID+".write")
		}
	}
	return keys
}
func activePermissions(r *http.Request) map[string]bool {
	loaded, _ := r.Context().Value(packageKey{}).(releases)
	result := map[string]bool{}
	if currentRegistry(r).has("customer") && loaded["customer"] == nil {
		for _, key := range customerGrantKeys {
			result[key] = true
		}
	}
	for _, v := range loaded {
		for _, key := range v.Permissions() {
			result[key] = true
		}
	}
	return result
}
func WithPlugins(next http.Handler, e *plugins.Engine) http.Handler {
	return WithPluginProviders(next, e, partyref.Providers{Default: partyprovider.Local{Engine: e}})
}
func WithPluginProviders(next http.Handler, e *plugins.Engine, providers partyref.Providers) http.Handler {
	if e == nil {
		return next
	}
	active := registered
	active.specs = maps.Clone(active.specs)
	active.specs["plugins"] = pluginSpec

	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if !strings.HasPrefix(r.URL.Path, "/checkout/api/") && !strings.HasPrefix(r.URL.Path, "/v1/api/") && !strings.HasPrefix(r.URL.Path, "/admin") && !pluginRequest(r.URL.Path) {
			next.ServeHTTP(w, r)
			return
		}
		off, state, err := e.View(r.Context())
		if err != nil {
			pluginProblem(w, r, 503)
			return
		}
		view := active
		loaded := releases{}
		for id, item := range state.Installed {
			v, err := e.Release(r.Context(), item)
			if err != nil {
				pluginProblem(w, r, 503)
				return
			}
			if v != nil {
				loaded[id] = v
			}
		}
		r = r.WithContext(context.WithValue(context.WithValue(r.Context(), createConfigKey{}, createConfig{state.Revision, providers}), packageKey{}, loaded))
		for _, module := range off {
			view = view.without(module)
		}
		if len(off) > 0 {
			view.specs["plugins"] = pluginSpec
		}
		view.specs = maps.Clone(view.specs)
		for id, v := range loaded {
			if !v.External && !view.has(id) {
				for _, m := range active.dormant {
					if m.ID == id {
						view.modules = append(slices.Clone(view.modules), m)
						break
					}
				}
			}
			if v.External || !active.has(id) {
				view.specs[id] = v.Asset(plugins.Spec)
			}
		}
		if path, ok := strings.CutPrefix(r.URL.Path, "/checkout/api/"); ok && !view.checkoutPath(path) {
			http.NotFound(w, r)
			return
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
	MountPluginsWithDirectory(mux, e, store, partyprovider.Local{Engine: e})
}
func MountPluginsWithDirectory(mux *http.ServeMux, e *plugins.Engine, store identity.Store, directory partyref.Directory) {
	MountPluginsWithProviders(mux, e, store, partyref.Providers{Default: directory})
}

// Each composition owns its overrides. A nil override keeps that module local.
func MountPluginsWithProviders(mux *http.ServeMux, e *plugins.Engine, store identity.Store, providers partyref.Providers) {
	if e == nil {
		return
	}
	handler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "private, no-store")
		if staffAuthorized(r) && r.PathValue("extension") == "" && r.PathValue("asset") == "" {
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
		if id := r.PathValue("extension"); id != "" {
			var body json.RawMessage
			if r.Method != "GET" && r.Method != "HEAD" {
				if r.Header.Get("X-Carvanak") != "1" {
					pluginProblem(w, r, 403)
					return
				}
				typ, _, _ := mime.ParseMediaType(r.Header.Get("Content-Type"))
				b, err := io.ReadAll(http.MaxBytesReader(w, r.Body, 65536))
				if err != nil || typ != "application/json" || !json.Valid(b) {
					pluginProblem(w, r, 400)
					return
				}
				body = b
			}
			var out json.RawMessage
			var err error
			if staffAuthorized(r) {
				out, err = e.InvokeStaff(r.Context(), staffScopes(r), id, r.URL.Path, strings.ToLower(r.Method), body)
			} else {
				out, err = e.Invoke(r.Context(), true, id, r.URL.Path, strings.ToLower(r.Method), body)
			}
			if err != nil {
				pluginFailure(w, r, err)
				return
			}
			reply(w, 200, out)
			return
		}
		if name := r.PathValue("asset"); name != "" {
			l, err := e.List(r.Context(), true)
			if err != nil {
				pluginProblem(w, r, 503)
				return
			}
			item := l.Installed[r.PathValue("package")]
			if !item.Active || item.Digest == "" || item.Digest != r.PathValue("digest") {
				pluginProblem(w, r, 404)
				return
			}
			v, err := e.Release(r.Context(), item)
			if err != nil || v == nil || !v.Manifest.HasPanel() || (name != "page.js" && name != "page.css") {
				pluginProblem(w, r, 404)
				return
			}
			if staffAuthorized(r) && !v.PanelVisibleTo(staffScopes(r)) {
				pluginProblem(w, r, 403)
				return
			}
			w.Header().Set("X-Content-Type-Options", "nosniff")
			w.Header().Set("Content-Type", map[string]string{"page.js": "text/javascript", "page.css": "text/css"}[name])
			w.Write(v.Asset("frontend/" + name))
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
			if r.URL.Path == "/api/v1/plugins/zip" {
				revision, parseErr := strconv.ParseInt(r.Header.Get("X-Plugin-Revision"), 10, 64)
				if typ != "application/zip" || parseErr != nil || revision < 0 {
					pluginProblem(w, r, 400)
					return
				}
				raw, readErr := io.ReadAll(http.MaxBytesReader(w, r.Body, plugins.MaxArchive))
				if readErr != nil {
					pluginProblem(w, r, 400)
					return
				}
				out, err = e.InstallZIP(r.Context(), true, revision, raw)
			} else {
				d := json.NewDecoder(http.MaxBytesReader(w, r.Body, 2048))
				d.DisallowUnknownFields()
				var in plugins.Command
				in.Revision = -1
				if typ != "application/json" || d.Decode(&in) != nil || d.Decode(new(any)) != io.EOF || in.Revision < 0 || in.Version == "" || in.ID == "" {
					pluginProblem(w, r, 400)
					return
				}
				out, err = e.Change(r.Context(), true, in)
			}
		} else {
			out, err = e.List(r.Context(), true)
		}
		if err != nil {
			pluginFailure(w, r, err)
			return
		}
		reply(w, 200, out)
	})
	guard := http.NewCrossOriginProtection()
	guard.SetDenyHandler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { pluginProblem(w, r, 403) }))
	mountReferences(mux, e, store, guard, providers)
	for _, method := range []string{"GET", "POST", "PUT", "PATCH", "DELETE"} {
		for _, suffix := range []string{"", "/{rest...}"} {
			mux.Handle(method+" /api/v1/extensions/{extension}"+suffix, guard.Handler(handler))
		}
	}
	for _, path := range []string{"POST /api/v1/plugins/zip", "GET /api/v1/plugins/assets/{package}/{digest}/{asset}", "GET /api/v1/plugins", "POST /api/v1/plugins", "GET /api/v1/plugins/openapi.json"} {
		mux.Handle(path, guard.Handler(handler))
	}
}

func pluginFailure(w http.ResponseWriter, r *http.Request, err error) {
	switch {

	case errors.Is(err, plugins.ErrForbidden):
		pluginProblem(w, r, 403)
	case errors.Is(err, plugins.ErrInvalid):
		pluginProblem(w, r, 400)
	case errors.Is(err, plugins.ErrConflict):
		pluginProblem(w, r, 409)
	case errors.Is(err, plugins.ErrUnknown):
		pluginProblem(w, r, 404)
	default:
		pluginProblem(w, r, 503)
	}
}

func ManagedRequest(ctx context.Context) bool { _, ok := ctx.Value(packageKey{}).(releases); return ok }
