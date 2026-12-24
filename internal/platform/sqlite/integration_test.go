package sqlite

import (
	"carvanak/internal/catalog"
	i "carvanak/internal/integration"
	"database/sql"
	"errors"
	"path/filepath"
	"testing"
	"time"
)

func TestIntegrationUpgradeRaceAndRecovery(t *testing.T) {
	ctx := t.Context()
	path := filepath.Join(t.TempDir(), "shop.db")
	old, e := sql.Open("sqlite", path)
	if e != nil {
		t.Fatal(e)
	}
	_, e = old.Exec(`CREATE TABLE catalog_products(id INTEGER PRIMARY KEY,name TEXT NOT NULL);
CREATE TABLE catalog_items(id INTEGER PRIMARY KEY,product INTEGER NOT NULL REFERENCES catalog_products(id),color TEXT NOT NULL,size TEXT NOT NULL,price INTEGER NOT NULL,stock INTEGER NOT NULL);
INSERT INTO catalog_products VALUES(1,'آزمون');
INSERT INTO catalog_items VALUES(1,1,'r','M',500,10);` + catalogV2 + "PRAGMA user_version=13;")
	if e != nil {
		t.Fatal(e)
	}
	old.Close()
	d, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	d2, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	s := i.Service{Keys: d, Feed: d, Catalog: d}
	_, token, e := s.Issue(ctx, "sync", []string{"catalog.read", "inventory.write"})
	if e != nil {
		t.Fatal(e)
	}
	k, e := s.Authenticate(ctx, token)
	if e != nil {
		t.Fatal(e)
	}
	page, e := s.Pull(ctx, k, "", 100)
	if e != nil {
		t.Fatal(e)
	}
	var item i.Change
	for _, v := range page.Items {
		if v.Resource == "items" {
			item = v
		}
	}
	if item.ID == "" {
		t.Fatal(page)
	}
	w := i.Write{Mutation: i.Mutation{Item: item.ID, Stock: i.MainStock, Delta: 2, Reason: "count"}, Operation: "inventory", Token: "doc-1", Version: item.Version}
	if _, e = d.Exec("CREATE TRIGGER reject_log BEFORE INSERT ON integration_writes BEGIN SELECT RAISE(ABORT,'log'); END"); e != nil {
		t.Fatal(e)
	}
	if _, e = s.Apply(ctx, k, w); e == nil {
		t.Fatal("write without receipt")
	}
	if _, e = d.Exec("DROP TRIGGER reject_log"); e != nil {
		t.Fatal(e)
	}
	type result struct {
		v i.Result
		e error
	}
	ch := make(chan result, 2)
	for _, db := range []DB{d, d2} {
		go func() { v, err := (i.Service{Catalog: db}).Apply(ctx, k, w); ch <- result{v, err} }()
	}
	a, b := <-ch, <-ch
	if a.e != nil || b.e != nil || a.v.ID != b.v.ID || a.v.Stock != "12" {
		t.Fatal(a, b)
	}
	d2.Close()
	d.Close()
	d, e = Open(path)
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	s = i.Service{Keys: d, Feed: d, Catalog: d}
	k, e = s.Authenticate(ctx, token)
	if e != nil {
		t.Fatal(e)
	}
	if v, e := s.Apply(ctx, k, w); e != nil || v.ID != a.v.ID {
		t.Fatal(v, e)
	}
	w.Token = "new"
	if _, e = s.Apply(ctx, k, w); !errors.Is(e, i.Stale) {
		t.Fatal(e)
	}
	for range 100 {
		if _, e = d.Exec("UPDATE catalog_items SET revision=revision+1"); e != nil {
			t.Fatal(e)
		}
	}
	if p, e := s.Pull(ctx, k, page.Next, 10); e != nil || len(p.Items) != 1 || p.Items[0].ID != item.ID {
		t.Fatal(p, e)
	}
	if e = d.RevokeIntegrationKey(ctx, k.ID, time.Now()); e != nil {
		t.Fatal(e)
	}
	if _, e = s.Apply(ctx, k, w); !errors.Is(e, i.Unauthorized) {
		t.Fatal(e)
	}
	if len(projections) != len(i.Resources) {
		t.Fatal("resource mismatch")
	}
	for kind := range i.Resources {
		if _, ok := projections[kind]; !ok {
			t.Fatal(kind)
		}
	}
}
func TestIntegrationConcurrentBootstrap(t *testing.T) {
	ctx := t.Context()
	d, e := Open(filepath.Join(t.TempDir(), "shop.db"))
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	s := i.Service{Keys: d, Feed: d}
	_, token, e := s.Issue(ctx, "sync", []string{"catalog.read"})
	if e != nil {
		t.Fatal(e)
	}
	k, e := s.Authenticate(ctx, token)
	if e != nil {
		t.Fatal(e)
	}
	p, e := s.Pull(ctx, k, "", 1)
	if e != nil || !p.More {
		t.Fatal(p, e)
	}
	if e = d.Save(ctx, catalog.Product{Name: "new", Items: []catalog.Item{{Stock: 1, Price: 100}}}); e != nil {
		t.Fatal(e)
	}
	seen := false
	for p.More {
		p, e = s.Pull(ctx, k, p.Next, 1)
		if e != nil {
			t.Fatal(e)
		}
		if p.Items[0].Resource == "items" {
			seen = true
		}
	}
	if !seen {
		t.Fatal("lost changes during bootstrap")
	}
}
