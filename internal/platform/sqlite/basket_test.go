package sqlite

import (
	"carvanak/internal/basket"
	"database/sql"
	"github.com/google/uuid"
	"path/filepath"
	"testing"
)

func TestBasketMigrationAndReopen(t *testing.T) {
	path := filepath.Join(t.TempDir(), "upgrade.sqlite")
	legacy, e := sql.Open("sqlite", path)
	if e != nil {
		t.Fatal(e)
	}
	if _, e = legacy.Exec("CREATE TABLE legacy(v TEXT); INSERT INTO legacy VALUES('keep'); PRAGMA user_version=4;"); e != nil {
		t.Fatal(e)
	}
	legacy.Close()
	d, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	ctx := t.Context()
	c := &basket.Cart{User: "u", ID: uuid.New(), Status: basket.Active, Items: []basket.Line{}}
	if e = d.SaveBasket(ctx, c, nil); e != nil {
		t.Fatal(e)
	}
	if e = d.Close(); e != nil {
		t.Fatal(e)
	}
	d, e = Open(path)
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	var v string
	if e = d.QueryRow("SELECT v FROM legacy").Scan(&v); e != nil || v != "keep" {
		t.Fatal(e, v)
	}
	got, e := d.CurrentBasket(ctx, "u")
	if e != nil || got == nil || got.ID != c.ID || got.Version != 1 {
		t.Fatal(got, e)
	}
}
