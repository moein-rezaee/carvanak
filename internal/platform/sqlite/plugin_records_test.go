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

func TestGuardedRecordRemoval(t *testing.T) {
	db, err := Open(filepath.Join(t.TempDir(), "shop.db"))
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	ctx := t.Context()
	if _, err = db.ManagePlugins(ctx, true); err != nil {
		t.Fatal(err)
	}
	const id = "12345678-1234-4234-8234-0123456789ab"
	const key = "party:" + id
	doc := []byte(`{"version":1}`)
	if err = db.ReplacePluginDocument(ctx, key, 0, -1, doc); err != nil {
		t.Fatal(err)
	}
	if _, err = db.RecordLinks(ctx, "unregistered", id); !errors.Is(err, plugins.ErrForbidden) {
		t.Fatal(err)
	}
	if err = db.RemoveRecord(ctx, "party", id, 0, 1); !errors.Is(err, plugins.ErrConflict) {
		t.Fatal(err)
	}
	if err = db.RemoveRecord(ctx, "party", id, 0, 0); err != nil {
		t.Fatal(err)
	}
	tx, err := db.BeginTx(ctx, nil)
	if err != nil {
		t.Fatal(err)
	}
	gone, err := removedParty(ctx, tx, id)
	tx.Rollback()
	if !gone || err != nil {
		t.Fatal("stale provider read allowed", err)
	}
	if err = db.ReplacePluginDocument(ctx, key, 0, plugins.RemovedVersion, doc); !errors.Is(err, plugins.ErrConflict) {
		t.Fatal("revived removed record", err)
	}
}
