package web

import (
	"carvanak/internal/shared/plugins"
	"encoding/json"
	"fmt"
	"sort"
	"strings"
)

// ConfigureModules runs once in the composition root, before opening the database.
func ConfigureModules(disabled string, legacyRatings bool) ([]string, error) {
	_, off, err := ConfigureInstallation("all", disabled, legacyRatings)
	return off, err
}

// ConfigureInstallation selects compiled modules before storage is opened.
// Explicit selections include their prerequisites; exclusions always win by
// rejecting a conflicting plan, never silently enabling an excluded module.
func ConfigureInstallation(selection, disabled string, legacyRatings bool) ([]string, []string, error) {
	explicit := strings.Split(disabled, ",")
	r, err := readRegistry(builtins)
	if err != nil {
		return nil, nil, err
	}
	if legacyRatings {
		disabled += ",ratings"
	}
	if selection != "all" {
		required := map[string]bool{}
		var include func(string) error
		include = func(id string) error {
			if required[id] {
				return nil
			}
			for _, m := range r.modules {
				if m.ID != id {
					continue
				}
				required[id] = true
				for _, dep := range m.Requires {
					if err := include(dep); err != nil {
						return err
					}
				}
				return nil
			}
			return fmt.Errorf("unknown installation module %q", id)
		}
		for _, id := range strings.Split("identity,"+selection, ",") {
			if err := include(strings.TrimSpace(id)); err != nil {
				return nil, nil, err
			}
		}
		for _, id := range strings.Split(disabled, ",") {
			if required[strings.TrimSpace(id)] {
				return nil, nil, fmt.Errorf("required module %q is disabled", id)
			}
		}
		for _, m := range r.modules {
			if !required[m.ID] {
				disabled += "," + m.ID
			}
		}
	}
	active, off, err := r.resolve(disabled)
	if err != nil {
		return nil, nil, err
	}
	ids := make([]string, 0, len(active.modules))
	for _, m := range active.modules {
		ids = append(ids, m.ID)
	}
	// Preserve the original invocation for installations created before -panel.
	active.panelV1 = strings.TrimSpace(selection) == "identity"
	active.excluded = map[string]bool{}
	for _, id := range explicit {
		active.excluded[strings.TrimSpace(id)] = true
	}
	var packages []plugins.Package
	if err := json.Unmarshal(packageManifest, &packages); err != nil {
		return nil, nil, err
	}
	for _, p := range packages {
		if active.has(p.ID) || active.excluded[p.ID] {
			continue
		}
		for _, m := range r.modules {
			if m.ID == p.ID {
				active.dormant = append(active.dormant, m)
			}
		}
	}
	registered = active
	return ids, off, nil
}
func Enabled(id string) bool { return registered.has(id) }
func (r registry) has(id string) bool {
	for _, m := range r.modules {
		if m.ID == id {
			return true
		}
	}
	return false
}
func (r registry) resolve(csv string) (registry, []string, error) {
	all := map[string]module{}
	off := map[string]bool{}
	for _, m := range r.modules {
		all[m.ID] = m
	}
	for _, part := range strings.Split(csv, ",") {
		id := strings.TrimSpace(part)
		if id == "" {
			continue
		}
		if id == "identity" || !r.has(id) {
			return registry{}, nil, fmt.Errorf("unknown or mandatory module %q", id)
		}
		off[id] = true
	}
	seen := map[string]bool{}
	visiting := map[string]bool{}
	var walk func(string) error
	walk = func(id string) error {
		if visiting[id] {
			return fmt.Errorf("module dependency cycle at %s", id)
		}
		if seen[id] {
			return nil
		}
		m, ok := all[id]
		if !ok {
			return fmt.Errorf("missing module %s", id)
		}
		visiting[id] = true
		for _, dep := range m.Requires {
			if e := walk(dep); e != nil {
				return e
			}
			if off[dep] {
				off[id] = true
			}
		}
		visiting[id] = false
		seen[id] = true
		return nil
	}
	for _, m := range r.modules {
		if e := walk(m.ID); e != nil {
			return registry{}, nil, e
		}
	}
	var ids []string
	for id := range off {
		ids = append(ids, id)
		r = r.without(id)
	}
	sort.Strings(ids)
	if len(ids) > 0 {
		for _, id := range []string{"identity", "basket"} {
			raw := r.specs[id]
			if raw == nil {
				continue
			}
			var doc map[string]any
			if e := json.Unmarshal(raw, &doc); e != nil {
				return registry{}, nil, e
			}
			paths := doc["paths"].(map[string]any)
			for path := range paths {
				if strings.HasPrefix(path, "/checkout/api/") && !r.checkoutPath(strings.TrimPrefix(path, "/checkout/api/")) {
					delete(paths, path)
					continue
				}
				if !r.has("discount") && strings.Contains(path, "Coupon") {
					if strings.Contains(path, "ApplyCoupon") {
						delete(paths[path].(map[string]any), "post")
					} else {
						delete(paths, path)
					}
				}
			}
			b, e := json.Marshal(doc)
			if e != nil {
				return registry{}, nil, e
			}
			r.specs[id] = b
		}
	}
	if err := r.checkVersions(); err != nil {
		return registry{}, nil, err
	}
	active, err := r.activeContributions()
	return active, ids, err
}
func (r registry) checkoutPath(p string) bool {
	switch {
	case strings.HasPrefix(p, "my-tickets/"):
		return r.has("ticketing")
	case p == "send" || p == "verify":
		return r.has("customer") && r.has("notification")
	case strings.HasPrefix(p, "Me/Invoices"):
		return r.has("invoice") && r.has("customer")
	case strings.HasPrefix(p, "my-referrers/") || strings.HasPrefix(p, "my-attributions/") || p == "referrer-types/search":
		return r.has("referral") && r.has("customer")
	case strings.HasPrefix(p, "inbox"):
		return r.has("notification") && r.has("customer")
	case p == "wallet":
		return r.has("payment") && r.has("invoice") && r.has("order") && r.has("customer")
	case p == "logout" || p == "profile":
		return r.has("customer")
	case p == "place" || strings.HasPrefix(p, "Me/Basket"):
		return r.has("basket")
	case strings.HasPrefix(p, "Me/Orders"):
		return r.has("order")
	case strings.HasPrefix(p, "Me/Payments"):
		return r.has("payment")
	case strings.HasPrefix(p, "Me/"):
		return r.has("customer")
	}
	return true
}
