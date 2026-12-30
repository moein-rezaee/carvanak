package sqlite

import (
	"carvanak/internal/shared/plugins"
	"errors"
	"path/filepath"
	"testing"
)

func TestRecordCompareAndSwap(t *testing.T) {
	db, err := Open(filepath.Join(t.TempDir(), "store.db"))
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	ctx := t.Context()
	if _, err = db.ManagePlugins(ctx, true); err != nil {
		t.Fatal(err)
	}
	const key = "sample:12345678-1234-4234-8234-0123456789ab"
	doc, v, err := db.PluginDocument(ctx, key)
	if err != nil || v != -1 || string(doc) != "null" {
		t.Fatal(v, err)
	}
	write := func(rev, version int64) error {
		return db.ReplacePluginDocument(ctx, key, rev, version, []byte(`{"version":1}`))
	}
	if !errors.Is(write(1, v), plugins.ErrConflict) || write(0, v) != nil || !errors.Is(write(0, v), plugins.ErrConflict) {
		t.Fatal("stale insert")
	}
	if write(0, 0) != nil || !errors.Is(write(0, 0), plugins.ErrConflict) || !errors.Is(write(1, 1), plugins.ErrConflict) {
		t.Fatal("stale update")
	}
}
