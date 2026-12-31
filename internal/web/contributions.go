package web

import (
	"carvanak/internal/identity"
	"carvanak/internal/shared/plugins"
	"encoding/json"
	"fmt"
	"maps"
	"net/http"
	"regexp"
	"slices"
	"sort"
	"strings"
)

// Only compiled handlers can be bound. Their keys are moduleID.operationId.
type contribution struct {
	ServiceDocs *serviceDocs
	Version     string
	Migrations  []string
	Optional    []string
	Compatible  map[string]string
	Entities    []entity
}
type entity struct{ Tag, Schema, Guide string }
type operationBinding struct{ Pattern, Key, Permission, Needs string }

var identifier = regexp.MustCompile("^[a-z][a-z0-9-]*$")
var release = regexp.MustCompile("^(0|[1-9][0-9]*)[.](0|[1-9][0-9]*)[.](0|[1-9][0-9]*)$")

func validateContribution(m *module, spec []byte, ids map[string]bool) (err error) {
	c := m.Contribution
	if c == nil {
		if m.Format != 0 {
			return fmt.Errorf("unsupported format for %s", m.ID)
		}
		return nil
	}
	if m.Format != 2 || !release.MatchString(c.Version) || len(m.Admin) == 0 || len(c.Entities) == 0 || c.Migrations == nil {
		return fmt.Errorf("incomplete v2 module %s", m.ID)
	}
	seen := map[string]bool{}
	for _, dep := range append(append([]string{}, m.Requires...), c.Optional...) {
		if dep == m.ID || !identifier.MatchString(dep) || seen[dep] {
			return fmt.Errorf("invalid dependency %s", dep)
		}
		seen[dep] = true
	}
	for dep, v := range c.Compatible {
		if !seen[dep] || !release.MatchString(v) {
			return fmt.Errorf("invalid compatibility %s", dep)
		}
	}
	seen = map[string]bool{}
	for _, key := range c.Migrations {
		if !identifier.MatchString(key) || seen[key] {
			return fmt.Errorf("invalid migration %s", key)
		}
		seen[key] = true
	}
	for _, p := range m.Admin {
		if (p.Needs != "" && !slices.Contains(c.Optional, p.Needs)) || !identifier.MatchString(p.Icon) || p.GroupFa == "" || p.GroupEn == "" || !validPermission(m.ID, p.Permission, true) {
			return fmt.Errorf("invalid page %s", p.Anchor)
		}
	}
	var doc struct {
		Components struct{ Schemas map[string]json.RawMessage }
		Paths      map[string]map[string]struct {
			ID         string `json:"operationId"`
			Permission string `json:"x-permission"`
			Needs      string `json:"x-needs"`
			Tags       []string
			Responses  map[string]json.RawMessage
			Security   []map[string][]string
		}
	}
	if err = json.Unmarshal(spec, &doc); err != nil {
		return err
	}
	tags := map[string]bool{}
	for _, e := range c.Entities {
		if _, ok := tags[e.Tag]; ok || e.Tag == "" || !identifier.MatchString(e.Guide) || len(doc.Components.Schemas[e.Schema]) == 0 {
			return fmt.Errorf("invalid entity %s", e.Tag)
		}
		tags[e.Tag] = false
	}
	// Check conflicts (including equivalent wildcard patterns) before opening storage.
	probe := http.NewServeMux()
	defer func() {
		if v := recover(); v != nil {
			err = fmt.Errorf("invalid route in %s: %v", m.ID, v)
		}
	}()
	for path, methods := range doc.Paths {
		if !strings.HasPrefix(path, "/admin/api/modules/"+m.ID+"/") || len(methods) == 0 {
			return fmt.Errorf("invalid module path %s", path)
		}
		for method, op := range methods {
			if (op.Needs != "" && !slices.Contains(c.Optional, op.Needs)) || !allowedMethods[method] || !identifier.MatchString(op.ID) || ids[op.ID] || len(op.Responses) == 0 || len(op.Security) == 0 || len(op.Tags) != 1 || !validPermission(m.ID, op.Permission, method == "get") {
				return fmt.Errorf("invalid operation %s %s", method, path)
			}
			for _, rule := range op.Security {
				if len(rule) == 0 {
					return fmt.Errorf("anonymous security for %s", op.ID)
				}
			}
			if _, ok := tags[op.Tags[0]]; !ok {
				return fmt.Errorf("unknown entity for %s", op.ID)
			}
			tags[op.Tags[0]] = true
			ids[op.ID] = true
			pattern := strings.ToUpper(method) + " " + path
			probe.Handle(pattern, http.NotFoundHandler())
			m.bindings = append(m.bindings, operationBinding{pattern, m.ID + "." + op.ID, op.Permission, op.Needs})
		}
	}
	for tag, used := range tags {
		if !used {
			return fmt.Errorf("undocumented entity %s", tag)
		}
	}
	return nil
}

var allowedMethods = map[string]bool{"get": true, "post": true, "put": true, "patch": true, "delete": true}

func validPermission(id, p string, read bool) bool {
	return plugins.ValidGrant(id, p) || p == "owner" || p == id+".write" || read && p == id+".read"
}

func (r registry) checkVersions() error {
	versions := map[string]string{}
	for _, m := range r.modules {
		if m.Contribution != nil {
			versions[m.ID] = m.Contribution.Version
		}
	}
	for _, m := range r.modules {
		if m.Contribution == nil {
			continue
		}
		for dep, want := range m.Contribution.Compatible {
			if r.has(dep) && versions[dep] != want {
				return fmt.Errorf("%s requires %s version %s", m.ID, dep, want)
			}
		}
	}
	return nil
}

// Compile the installation plan in dependency order, preserving migration order.
func (r registry) plan() (routes []operationBinding, migrations []string) {
	done := map[string]bool{}
	var add func(module)
	add = func(m module) {
		if done[m.ID] {
			return
		}
		done[m.ID] = true
		for _, dep := range m.Requires {
			for _, d := range r.modules {
				if d.ID == dep {
					add(d)
				}
			}
		}
		if m.Contribution == nil {
			return
		}
		routes = append(routes, m.bindings...)
		for _, key := range m.Contribution.Migrations {
			migrations = append(migrations, m.ID+"."+key)
		}
	}
	for _, m := range r.modules {
		add(m)
	}
	return
}

func permitted(r *http.Request, id, key string) bool {
	if !staffAuthorized(r) {
		return true
	}
	if plugins.ValidGrant(id, key) {
		v := PluginRelease(r.Context(), id)
		return v != nil && slices.Contains(v.Permissions(), key) && slices.Contains(staffScopes(r), key)
	}
	return key != "owner" && granted(staffScopes(r), id, key == id+".write")
}
func (r registry) pages(req *http.Request) []adminPage {
	var result []adminPage
	for _, m := range r.modules {
		if m.Contribution == nil {
			continue
		}
		for _, p := range m.Admin {
			if !permitted(req, m.ID, p.Permission) {
				continue
			}
			p.Actor = workerID(req)
			p.Module = m.ID
			if v := PluginRelease(req.Context(), m.ID); v != nil {
				if staffAuthorized(req) {
					p.Grants = strings.Join(slices.DeleteFunc(v.Permissions(), func(k string) bool { return !slices.Contains(staffScopes(req), k) }), " ")
				} else {
					p.Grants = "owner"
				}
				p.Bundle = v.Digest
				p.Export = v.Manifest.Export
			}
			p.ModuleFa, p.ModuleEn = m.Fa, m.En
			result = append(result, p)
		}
	}
	if _, managed := req.Context().Value(pluginView{}).(registry); managed {
		loaded, _ := req.Context().Value(packageKey{}).(releases)
		for id, v := range loaded {
			if (v.External || v.Manifest.Headless) && v.Manifest.HasPanel() && (!staffAuthorized(req) || v.PanelVisibleTo(staffScopes(req))) {
				keys := v.Permissions()
				if staffAuthorized(req) {
					keys = slices.DeleteFunc(keys, func(k string) bool { return !slices.Contains(staffScopes(req), k) })
				} else {
					keys = append(keys, "owner")
				}
				m := v.Manifest
				groupFa, groupEn, icon := "پلاگین‌ها", "Plugins", "package"
				if m.Menu != nil {
					groupFa, groupEn, icon = m.Menu.GroupFa, m.Menu.GroupEn, m.Menu.Icon
				}
				result = append(result, adminPage{Grants: strings.Join(keys, " "), Anchor: id, Module: id, Export: m.Export, Bundle: v.Digest, ModuleFa: m.Title, ModuleEn: m.English, Fa: m.Title, En: m.English, GroupFa: groupFa, GroupEn: groupEn, Icon: icon, Order: 90})
			}
		}
		if !staffAuthorized(req) {
			result = append(result, adminPage{Anchor: "plugins", Module: "plugins", ModuleFa: "پلاگین‌ها", ModuleEn: "Plugins", Fa: "مدیریت پلاگین‌ها", En: "Manage plugins", GroupFa: "سیستم", GroupEn: "System", Icon: "layers", Order: 100})
		}
	}
	sort.SliceStable(result, func(i, j int) bool {
		if result[i].Order == result[j].Order {
			return result[i].Anchor < result[j].Anchor
		}
		return result[i].Order < result[j].Order
	})
	if !staffAuthorized(req) {
		seen := map[string]bool{}
		for i, page := range result {
			if v := PluginRelease(req.Context(), page.Module); v != nil && v.ReferencePolicy != nil && !seen[page.Module] {
				result[i].ReferenceConsumer = true
				seen[page.Module] = true
			}
		}
	}
	return result
}

// RegistrationKeys exposes only active, trusted operation and migration keys.
func RegistrationKeys() (handlers, migrations []string) {
	routes, migrations := registered.plan()
	for _, route := range routes {
		handlers = append(handlers, route.Key)
	}
	return handlers, migrations
}
func MountContributions(mux *http.ServeMux, store identity.Store, handlers map[string]http.Handler) {
	mountBindings(mux, store, handlers, registered)
}

// MountDormant binds transport only. Each request still requires an active,
// signed release and the same session and permission checks as local routes.
func MountDormant(mux *http.ServeMux, store identity.Store, resolve func(string) http.Handler) {
	r := registry{modules: registered.dormant}
	routes, _ := r.plan()
	handlers := map[string]http.Handler{}
	for _, rt := range routes {
		handlers[rt.Key] = resolve(rt.Key)
	}
	mountBindings(mux, store, handlers, r)
}
func mountBindings(mux *http.ServeMux, store identity.Store, handlers map[string]http.Handler, r registry) {
	routes, _ := r.plan()
	for _, route := range routes {
		handler := handlers[route.Key]
		if handler == nil {
			panic("unbound operation " + route.Key)
		}
		protection := http.NewCrossOriginProtection()
		protection.SetDenyHandler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { ModuleProblem(w, r, 403) }))
		mux.Handle(route.Pattern, protection.Handler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.Header().Set("Cache-Control", "private, no-store")
			id, _, _ := strings.Cut(route.Key, ".")
			if !currentRegistry(r).has(id) {
				http.NotFound(w, r)
				return
			}
			if _, ok := ownerSession(store)(r); !ok {
				ModuleProblem(w, r, 401)
				return
			}

			if !permitted(r, id, route.Permission) {
				ModuleProblem(w, r, 403)
				return
			}
			if r.Method != "GET" && r.Method != "HEAD" && r.Header.Get("X-Carvanak") != "1" {
				ModuleProblem(w, r, 403)
				return
			}
			handler.ServeHTTP(w, r)
		})))
	}
}

// Resolve optional pages, routes and Scalar together without mutating the source.
func (r registry) activeContributions() (registry, error) {
	r.modules = slices.Clone(r.modules)
	r.specs = maps.Clone(r.specs)
	for i, m := range r.modules {
		if m.Contribution == nil || len(m.Contribution.Optional) == 0 {
			continue
		}
		r.modules[i].Admin = slices.DeleteFunc(slices.Clone(m.Admin), func(p adminPage) bool { return p.Needs != "" && !r.has(p.Needs) })
		var doc map[string]json.RawMessage
		var paths map[string]map[string]json.RawMessage
		if err := json.Unmarshal(r.specs[m.ID], &doc); err != nil {
			return registry{}, err
		}
		if err := json.Unmarshal(doc["paths"], &paths); err != nil {
			return registry{}, err
		}
		var active []operationBinding
		for _, b := range m.bindings {
			if b.Needs == "" || r.has(b.Needs) {
				active = append(active, b)
				continue
			}
			method, path, _ := strings.Cut(b.Pattern, " ")
			delete(paths[path], strings.ToLower(method))
			if len(paths[path]) == 0 {
				delete(paths, path)
			}
		}
		r.modules[i].bindings = active
		if len(active) != len(m.bindings) {
			doc["paths"], _ = json.Marshal(paths)
			r.specs[m.ID], _ = json.Marshal(doc)
		}
	}
	return r, nil
}
