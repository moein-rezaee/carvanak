package plugins

import (
	"bytes"
	"context"
	"crypto/ed25519"
	"github.com/tetratelabs/wazero"
	"github.com/tetratelabs/wazero/imports/wasi_snapshot_preview1"
	"sync"
	"time"
)

type Runtime struct {
	engine   *Engine
	store    ArchiveStore
	public   ed25519.PublicKey
	contract []byte
	mu       sync.Mutex
	cache    map[string]*Release
	slots    chan struct{}
}
type Release struct {
	Digest  string
	files   map[string][]byte
	runtime wazero.Runtime
	module  wazero.CompiledModule
	slots   chan struct{}
}

func (e *Engine) Trust(key []byte, spec []byte) error {
	store, ok := e.store.(ArchiveStore)
	if !ok || len(key) != ed25519.PublicKeySize {
		return ErrInvalid
	}
	e.runtime = &Runtime{engine: e, store: store, public: key, contract: spec, cache: map[string]*Release{}, slots: make(chan struct{}, 4)}
	return nil
}
func (e *Engine) Close() {
	if e.runtime != nil {
		for _, v := range e.runtime.cache {
			v.runtime.Close(context.Background())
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
	if state.Revision != revision || state.Installed["users"].Digest != "" {
		return Listing{}, ErrConflict
	}
	p := e.packages["users"]
	if _, err := e.runtime.load(ctx, Digest(raw), raw); err != nil {
		return Listing{}, err
	}
	return e.change(ctx, true, Command{ID: p.ID, Version: p.Version, Revision: revision, Action: "install"}, raw)
}
func (e *Engine) Release(ctx context.Context, item Entry) (*Release, error) {
	if !item.Active || item.Digest == "" {
		return nil, nil
	}
	if e.runtime == nil {
		return nil, ErrForbidden
	}
	return e.runtime.load(ctx, item.Digest, nil)
}
func (r *Runtime) load(ctx context.Context, id string, raw []byte) (*Release, error) {
	r.mu.Lock()
	defer r.mu.Unlock()
	if v := r.cache[id]; v != nil {
		return v, nil
	}
	if raw == nil {
		var err error
		raw, err = r.store.Archive(ctx, id)
		if err != nil || Digest(raw) != id {
			return nil, ErrInvalid
		}
	}
	files, err := Verify(raw, r.public, r.engine.packages["users"])
	if err != nil || !bytes.Equal(files["openapi.json"], r.contract) {
		return nil, ErrInvalid
	}
	// Cache only one signed payload per release. Different ZIP encodings
	// must not allocate additional runtimes.
	if len(r.cache) > 0 {
		return nil, ErrConflict
	}
	ctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()
	vm := wazero.NewRuntimeWithConfig(ctx, wazero.NewRuntimeConfig().WithMemoryLimitPages(1024).WithCloseOnContextDone(true))
	if _, err = wasi_snapshot_preview1.Instantiate(ctx, vm); err != nil {
		vm.Close(ctx)
		return nil, err
	}
	mod, err := vm.CompileModule(ctx, files["users.wasm"])
	if err != nil {
		vm.Close(ctx)
		return nil, ErrInvalid
	}
	v := &Release{id, files, vm, mod, r.slots}
	if out, err := v.Run(ctx, []byte(`{"Page":1,"Size":10}`)); err != nil || !bytes.Contains(out, []byte(`"Page":1`)) {
		vm.Close(ctx)
		return nil, ErrInvalid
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
	ctx, cancel := context.WithTimeout(ctx, 3*time.Second)
	defer cancel()
	select {
	case v.slots <- struct{}{}:
		defer func() { <-v.slots }()
	case <-ctx.Done():
		return nil, ctx.Err()
	}
	var out output
	m, err := v.runtime.InstantiateModule(ctx, v.module, wazero.NewModuleConfig().WithName("").WithStdin(bytes.NewReader(in)).WithStdout(&out))
	if m != nil {
		m.Close(ctx)
	}
	return out.Bytes(), err
}
