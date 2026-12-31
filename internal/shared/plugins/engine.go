// Package plugins manages trusted, locally supplied releases. It has no UI,
// transport, session or storage dependencies.
package plugins

import (
	"context"
	"errors"
	"maps"
	"reflect"
	"regexp"
	"slices"
	"sort"
)

type PanelMenu struct {
	Permission string `json:"permission,omitempty"`
	GroupFa    string `json:"groupFa"`
	GroupEn    string `json:"groupEn"`
	Icon       string `json:"icon"`
}
type Capabilities struct {
	Party *PartyCapability `json:"party,omitempty"`
}
type PartyCapability struct {
	Optional bool     `json:"optional"`
	Kinds    []string `json:"kinds"`
	Fallback string   `json:"fallback"`
}

func (m Package) PartyPolicy() *PartyCapability {
	if m.Capabilities == nil {
		return nil
	}
	return m.Capabilities.Party
}
func (m Package) ValidCapabilities() bool {
	if slices.Contains(m.Requires, "party") {
		return false
	}
	if m.Capabilities == nil {
		return true
	}
	p := m.PartyPolicy()
	if p == nil || m.ID == "party" || !p.Optional || p.Fallback != "local" || len(p.Kinds) == 0 {
		return false
	}
	for i, k := range p.Kinds {
		if (k != "person" && k != "organization") || slices.Contains(p.Kinds[:i], k) {
			return false
		}
	}
	return true
}

type Package struct {
	Capabilities *Capabilities `json:"capabilities,omitempty"`
	Menu         *PanelMenu    `json:"menu,omitempty"`
	Headless     bool          `json:"headless,omitempty"`
	Bundled      bool          `json:"bundled,omitempty"`
	ID           string        `json:"id"`
	Version      string        `json:"version"`
	Modules      []string      `json:"modules"`
	Requires     []string      `json:"requires"`
	Title        string        `json:"title,omitempty"`
	English      string        `json:"english,omitempty"`
	Access       string        `json:"access,omitempty"`
	License      string        `json:"license,omitempty"`
	Export       string        `json:"export,omitempty"`
}
type Entry struct {
	Definition *Package `json:"definition,omitempty"`
	Digest     string   `json:"digest,omitempty"`
	Version    string   `json:"version"`
	Active     bool     `json:"active"`
}
type Snapshot struct {
	Revision  int64            `json:"revision"`
	Installed map[string]Entry `json:"installed"`
}
type Store interface {
	PluginState(context.Context, int64) (Snapshot, error)        // -1 reads latest
	SavePlugins(context.Context, Snapshot, string, string) error // CAS on revision
}
type Engine struct {
	runtime  *Runtime
	store    Store
	packages map[string]Package
	allow    func(context.Context, Package) bool
	base     map[string]bool
	owners   map[string]string
}

var ErrConflict = errors.New("incompatible plugin state or revision")
var ErrForbidden = errors.New("plugin administration requires owner")
var ErrUnknown = errors.New("unknown package")
var ErrInvalid = errors.New("invalid plugin operation")
var idPattern = regexp.MustCompile("^[a-z][a-z0-9-]*$")
var versionPattern = regexp.MustCompile("^(0|[1-9][0-9]*)[.](0|[1-9][0-9]*)[.](0|[1-9][0-9]*)$")

func New(store Store, base []string, packages []Package) (*Engine, error) {
	e := &Engine{store: store, packages: map[string]Package{}, base: map[string]bool{}, owners: map[string]string{}}
	for _, m := range base {
		e.base[m] = true
	}
	for _, p := range packages {
		if !idPattern.MatchString(p.ID) || !versionPattern.MatchString(p.Version) || len(p.Modules) == 0 || e.packages[p.ID].ID != "" {
			return nil, ErrConflict
		}
		for _, m := range p.Modules {
			if !idPattern.MatchString(m) || e.base[m] || e.owners[m] != "" {
				return nil, ErrConflict
			}
			e.owners[m] = p.ID
		}
		e.packages[p.ID] = p
	}
	seen := map[string]int{}
	var visit func(string) bool
	visit = func(id string) bool {
		if seen[id] != 0 {
			return seen[id] == 2
		}
		seen[id] = 1
		for _, dep := range e.packages[id].Requires {
			if !e.base[dep] && (e.owners[dep] == "" || !visit(e.owners[dep])) {
				return false
			}
		}
		seen[id] = 2
		return true
	}
	for id := range e.packages {
		if !visit(id) {
			return nil, ErrConflict
		}
	}
	return e, nil
}

// Rebuild the graph from the same revision as the request. Never mutate the
// process-wide catalog when installing a release for one tenant.
func (e *Engine) graph(s Snapshot) (*Engine, error) {
	defs := maps.Clone(e.packages)
	for id, item := range s.Installed {
		if item.Definition != nil {
			if item.Digest == "" || item.Definition.ID != id {
				return nil, ErrConflict
			}
			defs[id] = *item.Definition
		}
	}
	exports := map[string]bool{}
	for _, p := range defs {
		if p.Export != "" {
			if exports[p.Export] || p.Export == "CarvanakVue" || p.Export == "CarvanakUI" {
				return nil, ErrConflict
			}
			exports[p.Export] = true
		}
	}
	return New(e.store, slices.Collect(maps.Keys(e.base)), slices.Collect(maps.Values(defs)))
}
func (e *Engine) validate(s Snapshot) error {
	g, err := e.graph(s)
	if err != nil {
		return err
	}
	for id, item := range s.Installed {
		p, ok := g.packages[id]
		if !ok || p.Version != item.Version {
			return ErrConflict
		}
		for _, dep := range p.Requires {
			if e.base[dep] {
				continue
			}
			other, ok := s.Installed[g.owners[dep]]
			if !ok || item.Active && !other.Active {
				return ErrConflict
			}
		}
	}
	return nil
}

type Listing struct {
	Snapshot
	Previous *Snapshot `json:"previous,omitempty"`
	Packages []Package `json:"packages"`
}

func (e *Engine) List(ctx context.Context, owner bool) (Listing, error) {
	if !owner {
		return Listing{}, ErrForbidden
	}
	s, err := e.store.PluginState(ctx, -1)
	if err != nil {
		return Listing{}, err
	}
	if err = e.validate(s); err != nil {
		return Listing{}, err
	}
	l := Listing{Snapshot: s, Packages: []Package{}}
	if s.Revision > 0 {
		prev, err := e.store.PluginState(ctx, s.Revision-1)
		if err != nil {
			return Listing{}, err
		}
		l.Previous = &prev
	}
	catalog := maps.Clone(e.packages)
	for id, item := range s.Installed {
		if item.Definition != nil {
			catalog[id] = *item.Definition
		}
	}
	if l.Previous != nil {
		for id, item := range l.Previous.Installed {
			if _, ok := catalog[id]; !ok && item.Definition != nil {
				catalog[id] = *item.Definition
			}
		}
	}
	for _, p := range catalog {
		// A host API has no local install action. It appears after verified ZIP upload.
		if _, installed := s.Installed[p.ID]; p.Headless && !installed {
			continue
		}
		_, p.Bundled = e.packages[p.ID]
		l.Packages = append(l.Packages, p)
	}
	sort.Slice(l.Packages, func(i, j int) bool { return l.Packages[i].ID < l.Packages[j].ID })
	return l, nil
}

type Command struct {
	ID       string `json:"id"`
	Action   string `json:"action"`
	Version  string `json:"version"`
	Revision int64  `json:"revision"`
}

// SetEntitlement binds the store-specific licensing policy at startup.
func (e *Engine) SetEntitlement(f func(context.Context, Package) bool) { e.allow = f }
func (e *Engine) Change(ctx context.Context, owner bool, c Command) (Listing, error) {
	return e.change(ctx, owner, c, nil, nil)
}

type ArchiveStore interface {
	SaveArchive(context.Context, Snapshot, string, string, []byte, []byte, *CollectionPlan) error
	Archive(context.Context, string) ([]byte, error)
}

func (e *Engine) change(ctx context.Context, owner bool, c Command, archive []byte, incoming *Package) (Listing, error) {
	l, err := e.List(ctx, owner)
	if err != nil {
		return Listing{}, err
	}
	p, ok := e.packages[c.ID]
	if incoming != nil {
		p, ok = *incoming, true
	} else if c.Action != "install" {
		for _, candidate := range l.Packages {
			if candidate.ID == c.ID {
				p, ok = candidate, true
			}
		}
	}
	if !ok {
		return Listing{}, ErrUnknown
	}
	if c.Revision != l.Revision || c.Version != p.Version {
		return Listing{}, ErrConflict
	}

	l.Installed = maps.Clone(l.Installed)
	item, installed := l.Installed[c.ID]
	switch c.Action {
	case "install":
		if p.Headless && archive == nil {
			return Listing{}, ErrInvalid
		}
		if installed && (archive == nil || item.Digest == Digest(archive) || item.Definition != nil) {
			return Listing{}, ErrConflict
		}
		item = Entry{Version: p.Version, Active: true}
		if archive != nil {
			item.Digest = Digest(archive)
			item.Definition = incoming
		}
		l.Installed[c.ID] = item
	case "update":
		if incoming == nil || archive == nil || !installed || !item.Active {
			return Listing{}, ErrConflict
		}
		item.Digest = Digest(archive)
		item.Definition = incoming
		l.Installed[c.ID] = item
	case "enable", "disable":
		if !installed || item.Active == (c.Action == "enable") {
			return Listing{}, ErrConflict
		}
		item.Active = !item.Active
		l.Installed[c.ID] = item
	case "uninstall":
		if !installed || item.Active {
			return Listing{}, ErrConflict
		}
		delete(l.Installed, c.ID)
	case "rollback":
		if l.Revision < 1 {
			return Listing{}, ErrConflict
		}
		previous, err := e.store.PluginState(ctx, l.Revision-1)
		if err != nil {
			return Listing{}, err
		}
		before, exists := previous.Installed[c.ID]
		if exists == installed && reflect.DeepEqual(before, item) {
			return Listing{}, ErrConflict
		}
		if before.Definition != nil {
			p = *before.Definition
		} else if original, ok := e.packages[c.ID]; ok {
			p = original
		}
		l.Installed = previous.Installed
	default:
		return Listing{}, ErrInvalid
	}
	if err = e.validate(l.Snapshot); err != nil {
		return Listing{}, err
	}
	if l.Installed[c.ID].Active && e.allow != nil && !e.allow(ctx, p) {
		return Listing{}, ErrForbidden
	}
	if entry := l.Installed[c.ID]; archive == nil && entry.Active && entry.Digest != "" {
		if _, err = e.Release(ctx, entry); err != nil {
			return Listing{}, err
		}
	}
	if archive != nil {
		v, loadErr := e.Release(ctx, l.Installed[c.ID])
		if loadErr != nil {
			return Listing{}, loadErr
		}
		var schema *CollectionPlan
		if !v.External && e.runtime.ports[c.ID] != nil {
			plan, err := ParseCollections(v.Asset(Plan))
			if err != nil {
				return Listing{}, err
			}
			schema = &plan
		}
		err = e.store.(ArchiveStore).SaveArchive(ctx, l.Snapshot, c.ID, c.Action+"-zip", archive, v.Asset(Plan), schema)
	} else {
		err = e.store.SavePlugins(ctx, l.Snapshot, c.ID, c.Action)
	}
	if err != nil {
		return Listing{}, err
	}
	return e.List(ctx, true)
}
func (e *Engine) Inactive(ctx context.Context) ([]string, error) {
	off, _, err := e.View(ctx)
	return off, err
}
func (e *Engine) View(ctx context.Context) ([]string, Snapshot, error) {
	s, err := e.store.PluginState(ctx, -1)
	if err != nil {
		return nil, Snapshot{}, err
	}
	if err = e.validate(s); err != nil {
		return nil, Snapshot{}, err
	}
	var off []string
	for module, id := range e.owners {
		if !s.Installed[id].Active {
			off = append(off, module)
		}
	}
	sort.Strings(off)
	return off, s, nil
}

// UsesStore guards adapters composed with two shop-scoped dependencies.
func (e *Engine) UsesStore(s Store) bool {
	return e != nil && s != nil && reflect.ValueOf(s).Comparable() && e.store == s
}
