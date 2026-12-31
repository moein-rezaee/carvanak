package plugins

import (
	"bytes"
	"context"
	"crypto/ed25519"
	"crypto/rand"
	"encoding/json"
	"fmt"
	"github.com/tetratelabs/wazero"
	"github.com/tetratelabs/wazero/imports/wasi_snapshot_preview1"
	"io"
	"reflect"
	"slices"
	"strings"
	"sync"
	"time"
)

type Runtime struct {
	routes    map[string][]byte
	adapters  map[string]Package
	engine    *Engine
	store     ArchiveStore
	public    ed25519.PublicKey
	legacy    map[string]string
	previous  map[string][]string
	contracts map[string][]byte
	ports     map[string][]string
	mu        sync.Mutex
	cache     map[string]*Release
	slots     chan struct{}
}
type Release struct {
	ReferencePolicy *PartyCapability
	operations      operations
	Manifest        Manifest
	External        bool
	Digest          string
	files           map[string][]byte
	runtime         wazero.Runtime
	module          wazero.CompiledModule
	slots           chan struct{}
}

func (e *Engine) Trust(key []byte, spec map[string][]byte) error {
	store, ok := e.store.(ArchiveStore)
	if !ok || len(key) != ed25519.PublicKeySize {
		return ErrInvalid
	}
	e.runtime = &Runtime{engine: e, store: store, public: key, contracts: spec, cache: map[string]*Release{}, slots: make(chan struct{}, 4)}
	return nil
}

// AllowPreviousContract permits only explicitly reviewed predecessors of
// a bundled contract. Its own signed operations still bound all permissions.
func (e *Engine) AllowPreviousContract(id, digest string) {
	if e.runtime.previous == nil {
		e.runtime.previous = map[string][]string{}
	}
	e.runtime.previous[id] = append(e.runtime.previous[id], digest)
}
func (r *Runtime) compatibleSpec(id string, old, next []byte) bool {
	return bytes.Equal(old, next) || (slices.Contains(r.previous[id], Digest(old)) && bytes.Equal(next, r.contracts[id]))
}

// AllowLegacyOwner pins the exact previous owner-only document during migration.
func (e *Engine) AllowLegacyOwner(id, digest string) {
	if e.runtime.legacy == nil {
		e.runtime.legacy = map[string]string{}
	}
	e.runtime.legacy[id] = digest
}
func (e *Engine) Close() {
	if e.runtime != nil {
		for _, v := range e.runtime.cache {
			if v.runtime != nil {
				v.runtime.Close(context.Background())
			}
		}
	}
}
func (e *Engine) InstallZIP(ctx context.Context, owner bool, revision int64, raw []byte) (Listing, error) {
	if !owner || e.runtime == nil {
		return Listing{}, ErrForbidden
	}
	state, err := e.List(ctx, true)
	if err != nil {
		return Listing{}, err
	}
	if state.Revision != revision {
		return Listing{}, ErrConflict
	}
	v, err := e.runtime.load(ctx, Digest(raw), raw)
	if err != nil {
		return Listing{}, err
	}
	if v.Manifest.ABI != ABI {
		return Listing{}, ErrInvalid
	}
	p := v.Manifest.Package
	return e.change(ctx, true, Command{ID: p.ID, Version: p.Version, Revision: revision, Action: "install"}, raw, &p)
}
func (e *Engine) Release(ctx context.Context, item Entry) (*Release, error) {
	if !item.Active || item.Digest == "" {
		return nil, nil
	}
	if e.runtime == nil {
		return nil, ErrForbidden
	}
	v, err := e.runtime.load(ctx, item.Digest, nil)
	if err != nil {
		return nil, err
	}
	if item.Definition != nil && !reflect.DeepEqual(*item.Definition, v.Manifest.Package) {
		return nil, ErrConflict
	}
	return v, nil
}

// BindAdapter reserves an approved transport ABI without publishing it as
// an installed package or granting access to an inactive release.
func (e *Engine) BindAdapter(p Package, required []string, routes []byte) error {
	if e.runtime == nil || len(e.runtime.contracts[p.ID]) == 0 || !identifier.MatchString(p.ID) || e.base[p.ID] {
		return ErrInvalid
	}
	if e.runtime.adapters == nil {
		e.runtime.routes = map[string][]byte{}
		e.runtime.adapters = map[string]Package{}
		e.runtime.ports = map[string][]string{}
	}
	e.runtime.adapters[p.ID] = p
	if len(required) > 0 {
		var buf bytes.Buffer
		if json.Compact(&buf, routes) != nil {
			return ErrInvalid
		}
		e.runtime.routes[p.ID] = buf.Bytes()
		e.runtime.ports[p.ID] = slices.Clone(required)
	}
	return nil
}
func (r *Runtime) load(ctx context.Context, id string, raw []byte) (*Release, error) {
	stored := raw == nil
	r.mu.Lock()
	defer r.mu.Unlock()
	if v := r.cache[id]; v != nil {
		if !stored && v.ReferencePolicy != nil && v.Manifest.PartyPolicy() == nil {
			return nil, ErrConflict
		}
		return v, nil
	}
	if raw == nil {
		var err error
		raw, err = r.store.Archive(ctx, id)
		if err != nil || Digest(raw) != id {
			return nil, ErrInvalid
		}
	}
	m, files, err := Verify(raw, r.public)
	if err != nil {
		return nil, err
	}
	if m.ABI == ABI && r.engine.allow != nil && !r.engine.allow(ctx, m.Package) {
		return nil, ErrForbidden
	}
	base, bundled := r.engine.packages[m.ID]
	if !bundled {
		base, bundled = r.adapters[m.ID]
		if bundled && m.ABI != ABI {
			return nil, ErrConflict
		}
	}
	// Only installed pre-capability archives inherit the approved host binding.
	if bundled && !reflect.DeepEqual(m.Capabilities, base.Capabilities) && !(stored && m.Capabilities == nil) {
		return nil, ErrConflict
	}
	if required := r.ports[m.ID]; required != nil && m.Headless {
		plan, err := ParseCollections(files[Plan])
		if err != nil {
			// Read pre-plan releases already stored in the shop, never new installs.
			if !stored || string(bytes.TrimSpace(files[Plan])) != "{}" {
				return nil, ErrInvalid
			}
		} else {
			if !bytes.Equal(plan.Routes, r.routes[m.ID]) {
				return nil, ErrConflict
			}
			for _, name := range required {
				if _, ok := plan.Collections[name]; !ok {
					return nil, ErrInvalid
				}
			}
		}
	}
	if bundled && (m.Headless != base.Headless || m.Headless && (m.ABI != ABI || !r.compatibleSpec(m.ID, files[Spec], r.contracts[m.ID]))) {
		return nil, ErrConflict
	}
	if bundled {
		legacy := m.Access == "owner" && r.legacy[m.ID] == Digest(files[Spec])
		if (!legacy && (m.Access != base.Access && m.ABI == ABI || !r.compatibleSpec(m.ID, files[Spec], r.contracts[m.ID]))) || base.Version != m.Version || !slices.Equal(base.Requires, m.Requires) || !slices.Equal(base.Modules, m.Modules) {
			return nil, ErrConflict
		}
		if m.ABI != ABI {
			m.Export = base.Export
		}
	} else {
		if m.ABI != ABI || r.engine.base[m.ID] || m.ID == "plugins" || !ValidExtensionSpec(m.ID, files[Spec]) {
			return nil, ErrInvalid
		}
	}
	var index operations
	if !bundled || m.Access == "delegated" {
		index, err = indexOperations(m.Package, files[Spec], bundled)
		if err != nil {
			return nil, err
		}
	}
	if m.ABI == ABI {
		var labels map[string]string
		var initial map[string]any
		if json.Unmarshal(files[Locale], &labels) != nil || labels["title"] != m.Title || json.Unmarshal(files[Plan], &initial) != nil || initial == nil {
			return nil, ErrInvalid
		}
	}
	ctx, cancel := context.WithTimeout(ctx, compileBudget())
	defer cancel()
	vm := wazero.NewRuntimeWithConfig(ctx, wazero.NewRuntimeConfig().WithMemoryLimitPages(1024).WithCloseOnContextDone(true))
	if _, err = wasi_snapshot_preview1.Instantiate(ctx, vm); err != nil {
		vm.Close(ctx)
		return nil, err
	}
	mod, err := vm.CompileModule(ctx, files[Backend])
	if err != nil {
		vm.Close(ctx)
		return nil, ErrInvalid
	}
	policy := m.PartyPolicy()
	if bundled && stored && policy == nil {
		policy = base.PartyPolicy()
	}
	v := &Release{ReferencePolicy: policy, operations: index, Manifest: m, External: !bundled, Digest: id, files: files, runtime: vm, module: mod, slots: r.slots}
	if m.ABI == ABI {
		out, err := v.Run(ctx, []byte(`{"method":"probe"}`))
		if err != nil || !bytes.Equal(bytes.TrimSpace(out), []byte(`{"ok":true}`)) {
			vm.Close(ctx)
			return nil, ErrInvalid
		}
	}
	r.cache[id] = v
	return v, nil
}
func (v *Release) Asset(name string) []byte { return v.files[name] }

type output struct{ bytes.Buffer }

func (o *output) Write(p []byte) (int, error) {
	if o.Len()+len(p) > 65536 {
		return 0, ErrInvalid
	}
	return o.Buffer.Write(p)
}
func (v *Release) Run(ctx context.Context, in []byte) ([]byte, error) {
	var out output
	err := v.runIO(ctx, bytes.NewReader(in), &out)
	return out.Bytes(), err
}
func (v *Release) runIO(ctx context.Context, in io.Reader, out io.Writer) error {
	ctx, cancel := context.WithTimeout(ctx, 3*time.Second)
	defer cancel()
	select {
	case v.slots <- struct{}{}:
		defer func() { <-v.slots }()
	case <-ctx.Done():
		return ctx.Err()
	}
	m, err := v.runtime.InstantiateModule(ctx, v.module, wazero.NewModuleConfig().WithName("").WithStdin(in).WithStdout(out).WithRandSource(rand.Reader))
	if m != nil {
		m.Close(ctx)
	}
	return err
}

func ValidExtensionSpec(id string, raw []byte) bool {
	var spec struct {
		OpenAPI string
		Info    struct{ Title string }
		Paths   map[string]map[string]struct {
			Summary   string
			Responses map[string]json.RawMessage
		}
	}
	if json.Unmarshal(raw, &spec) != nil || spec.OpenAPI == "" || !symbol.MatchString(spec.Info.Title) || len(spec.Paths) == 0 || len(spec.Paths) > 64 {
		return false
	}
	prefix := "/api/v1/extensions/" + id
	for route, ops := range spec.Paths {
		if route != prefix {
			suffix, ok := strings.CutPrefix(route, prefix+"/")
			if !ok {
				return false
			}
			for _, part := range strings.Split(suffix, "/") {
				if !idPattern.MatchString(part) {
					return false
				}
			}
		}
		if len(ops) == 0 {
			return false
		}
		for method, op := range ops {
			if !slices.Contains([]string{"get", "post", "put", "patch", "delete"}, method) || !symbol.MatchString(op.Summary) || len(op.Responses["200"]) == 0 {
				return false
			}
		}
	}
	return true
}

// UpdateZIP publishes a compatible rebuild in one revision. Initial installation,
// version changes and migrations use separate workflows.
func (e *Engine) UpdateZIP(ctx context.Context, owner bool, id string, revision int64, raw []byte) (Listing, error) {
	return e.updateZIP(ctx, owner, id, revision, raw, nil)
}

// UpgradeZIP only accepts reviewed, additive external API transitions.
func (e *Engine) UpgradeZIP(ctx context.Context, owner bool, id string, revision int64, raw []byte, approved map[string]string) (Listing, error) {
	if approved == nil {
		return Listing{}, ErrConflict
	}
	return e.updateZIP(ctx, owner, id, revision, raw, approved)
}
func (e *Engine) updateZIP(ctx context.Context, owner bool, id string, revision int64, raw []byte, approved map[string]string) (Listing, error) {
	if !owner || e.runtime == nil {
		return Listing{}, ErrForbidden
	}
	state, err := e.List(ctx, true)
	if err != nil {
		return Listing{}, err
	}
	item := state.Installed[id]
	if revision != state.Revision || !item.Active || item.Definition == nil || item.Digest == "" {
		return Listing{}, ErrConflict
	}
	old, err := e.Release(ctx, item)
	if err != nil {
		// A signed pre-executable manifest may only be read as an upgrade source.
		if !item.Definition.Headless || !e.packages[id].Headless {
			return Listing{}, err
		}
		prior, readErr := e.runtime.store.Archive(ctx, item.Digest)
		if readErr != nil || Digest(prior) != item.Digest {
			return Listing{}, ErrInvalid
		}
		manifest, files, readErr := verify(prior, e.runtime.public, true)
		if readErr != nil || !manifest.Headless || manifest.ID != id {
			return Listing{}, ErrInvalid
		}
		old = &Release{Manifest: manifest, files: files}
	}
	if item.Digest == Digest(raw) {
		return state, nil
	}
	next, err := e.runtime.load(ctx, Digest(raw), raw)
	if err != nil {
		return Listing{}, err
	}
	previous := old.Manifest.Package
	previous.Menu = next.Manifest.Menu
	if previous.Capabilities == nil && !next.External {
		previous.Capabilities = next.Manifest.Capabilities
	}
	// Changing only the optional presentation cannot alter API authority.
	if previous.Headless && next.Manifest.Headless {
		previous.Export = next.Manifest.Export
	}
	from, to := old.Asset(Spec), next.Asset(Spec)
	if approved != nil {
		if !old.External || !next.External || !bytes.Equal(old.Asset(Plan), next.Asset(Plan)) || approved[Digest(from)] != Digest(to) || !additiveContract(from, to) {
			return Listing{}, fmt.Errorf("%w: %s contract %s -> %s is not an approved additive upgrade", ErrConflict, id, Digest(from), Digest(to))
		}
	} else if !e.runtime.compatibleSpec(id, from, to) {
		return Listing{}, fmt.Errorf("%w: %s contract %s -> %s changed, use plugin upgrade after review", ErrConflict, id, Digest(from), Digest(to))
	}
	if old.Manifest.ABI != ABI || next.Manifest.ABI != ABI || next.Manifest.ID != id || !reflect.DeepEqual(previous, next.Manifest.Package) || !compatiblePlan(old, next) {
		return Listing{}, ErrConflict
	}
	return e.change(ctx, true, Command{ID: id, Version: item.Version, Revision: revision, Action: "update"}, raw, &next.Manifest.Package)
}

// Exact digest approval is also required. Only new routes and optional root
// JSON properties are additive. Compare all existing constraints and grants.
func additiveContract(from, to []byte) bool {
	parse := func(b []byte) (map[string]any, map[string]any) {
		var doc map[string]any
		dec := json.NewDecoder(bytes.NewReader(b))
		dec.UseNumber()
		if dec.Decode(&doc) != nil {
			return nil, nil
		}
		paths, _ := doc["paths"].(map[string]any)
		delete(doc, "paths")
		if info, ok := doc["info"].(map[string]any); ok {
			delete(info, "description")
		}
		return doc, paths
	}
	a, old := parse(from)
	b, next := parse(to)
	if len(old) == 0 || len(next) < len(old) || !reflect.DeepEqual(a, b) {
		return false
	}
	added := len(next) > len(old)
	for path, op := range old {
		methods := objectMap(op)
		for method, entry := range methods {
			if !slices.Contains([]string{"post", "get", "put", "patch", "delete"}, method) {
				continue
			}
			before, after := objectMap(entry), objectMap(objectMap(next[path])[method])
			delete(before, "description")
			delete(after, "description")
			if optionalFields(before["requestBody"], after["requestBody"]) {
				added = true
			}
			for status, res := range objectMap(before["responses"]) {
				if strings.HasPrefix(status, "2") && optionalFields(res, objectMap(after["responses"])[status]) {
					added = true
				}
			}
		}
		if !reflect.DeepEqual(op, next[path]) {
			return false
		}
	}
	return added
}

func objectMap(v any) map[string]any { m, _ := v.(map[string]any); return m }

func optionalFields(old, next any) bool {
	root := func(v any) map[string]any {
		media := objectMap(objectMap(objectMap(v)["content"])["application/json"])
		delete(media, "example")
		return objectMap(media["schema"])
	}
	a, b := root(old), root(next)
	if a["type"] != "object" || b["type"] != "object" {
		return false
	}
	before, after := objectMap(a["properties"]), objectMap(b["properties"])
	if before == nil || after == nil {
		return false
	}
	required, _ := b["required"].([]any)
	added := false
	for name, value := range after {
		if _, exists := before[name]; exists {
			continue
		}
		if len(objectMap(value)) == 0 || slices.Contains(required, any(name)) {
			continue
		}
		delete(after, name)
		added = true
	}
	return added
}
