package sqlite

import (
	"context"
	"database/sql"
	"path/filepath"
	"testing"

	"carvanak/internal/catalog"
	"carvanak/internal/order"
	"github.com/google/uuid"
)

func TestOrderUpgradeReopen(t *testing.T) {
	path := filepath.Join(t.TempDir(), "shop.sqlite")
	legacy, e := sql.Open("sqlite", path)
	if e != nil {
		t.Fatal(e)
	}
	if _, e = legacy.Exec("CREATE TABLE legacy(v TEXT);INSERT INTO legacy VALUES('keep');" + basketSchema); e != nil {
		t.Fatal(e)
	}
	if e = legacy.Close(); e != nil {
		t.Fatal(e)
	}
	d, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	ctx := t.Context()
	s := order.Service{Store: d, Products: emptyCatalog{}}
	key := uuid.New()
	req := order.Request{CustomerID: "c", BasketID: &key, Items: []order.Line{{ItemID: "test", Quantity: catalog.Num(1)}}}
	id, e := s.Create(ctx, req, "")
	if e != nil {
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
	s.Store = d
	again, e := s.Create(ctx, req, "")
	if e != nil || again != id {
		t.Fatal(again, id, e)
	}
	var version int
	var value string
	if e = d.QueryRow("PRAGMA user_version").Scan(&version); e != nil || version != 10 {
		t.Fatal(version, e)
	}
	if e = d.QueryRow("SELECT v FROM legacy").Scan(&value); e != nil || value != "keep" {
		t.Fatal(value, e)
	}
	if _, e = d.Exec("UPDATE order_claims SET expires=0"); e != nil {
		t.Fatal(e)
	}
	after, e := s.Create(ctx, req, "")
	if e != nil || after == id {
		t.Fatal(after, e)
	}
}

type emptyCatalog struct{}

func (emptyCatalog) Snapshot(context.Context) (catalog.Snapshot, error) {
	return catalog.Snapshot{}, nil
}
