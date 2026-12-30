package plugins_test

import (
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/shared/plugins"
	"context"
	"errors"
	"path/filepath"
	"sync"
	"testing"
)

func TestRegistry(t *testing.T) {
	a := plugins.Package{ID: "suite", Version: "1.0.0", Modules: []string{"a", "b"}, Requires: []string{"identity"}}
	b := plugins.Package{ID: "second", Version: "1.0.0", Modules: []string{"c"}, Requires: []string{"a"}}
	for _, ps := range [][]plugins.Package{{b}, {a, a}, {a, {ID: "another", Version: "1.0.0", Modules: []string{"b"}}}, {a, {ID: "identity", Version: "1.0.0", Modules: []string{"identity"}}}, {b, {ID: "cycle", Version: "1.0.0", Modules: []string{"a"}, Requires: []string{"c"}}}} {
		if _, err := plugins.New(nil, []string{"identity"}, ps); err == nil {
			t.Fatal("invalid graph admitted")
		}
	}
	ctx := context.Background()
	db, err := sqlite.Open(filepath.Join(t.TempDir(), "shop.db"))
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	if ok, err := db.ManagePlugins(ctx, false); err != nil || ok {
		t.Fatal("implicit enrollment")
	}
	if _, err = db.ManagePlugins(ctx, true); err != nil {
		t.Fatal(err)
	}
	e, err := plugins.New(db, []string{"identity"}, []plugins.Package{a, b})
	if err != nil {
		t.Fatal(err)
	}
	if _, err = e.List(ctx, false); err != plugins.ErrForbidden {
		t.Fatal(err)
	}
	c := plugins.Command{ID: b.ID, Version: b.Version, Action: "install"}
	if _, err = e.Change(ctx, true, c); err != plugins.ErrConflict {
		t.Fatal("missing prerequisite")
	}
	c.ID = a.ID
	if _, err = e.Change(ctx, false, c); err != plugins.ErrForbidden {
		t.Fatal(err)
	}
	var wg sync.WaitGroup
	results := make(chan error, 2)
	for range 2 {
		wg.Add(1)
		go func() { defer wg.Done(); _, err := e.Change(ctx, true, c); results <- err }()
	}
	wg.Wait()
	x, y := <-results, <-results
	if (x == nil) == (y == nil) || !errors.Is(errors.Join(x, y), plugins.ErrConflict) {
		t.Fatal(x, y)
	}
	c.Revision = 1
	c.ID = b.ID
	if _, err = e.Change(ctx, true, c); err != nil {
		t.Fatal(err)
	}
	c.Revision = 2
	c.ID = a.ID
	c.Action = "disable"
	if _, err = e.Change(ctx, true, c); err != plugins.ErrConflict {
		t.Fatal("active dependent")
	}
	c.ID = b.ID
	if _, err = db.Exec("CREATE TRIGGER reject_state BEFORE INSERT ON core_plugin_log BEGIN SELECT RAISE(ABORT,'rollback'); END"); err != nil {
		t.Fatal(err)
	}
	if _, err = e.Change(ctx, true, c); err == nil {
		t.Fatal("failed commit")
	}
	if l, err := e.List(ctx, true); err != nil || l.Revision != 2 || !l.Installed[b.ID].Active {
		t.Fatal("state changed after failure")
	}
}
