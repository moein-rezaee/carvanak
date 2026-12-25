package sqlite

import (
	"carvanak/internal/catalog"
	"context"
	"database/sql"
	"path/filepath"
	"reflect"
	"strings"
	"testing"
)

func TestUpgradeAndPriceRules(t *testing.T) {
	path := filepath.Join(t.TempDir(), "v1.db")
	old, e := sql.Open("sqlite", path)
	if e != nil {
		t.Fatal(e)
	}
	_, e = old.Exec(`CREATE TABLE catalog_products(id INTEGER PRIMARY KEY,name TEXT NOT NULL);
 CREATE TABLE catalog_items(id INTEGER PRIMARY KEY,product INTEGER NOT NULL REFERENCES catalog_products(id),color TEXT NOT NULL,size TEXT NOT NULL,price INTEGER NOT NULL CHECK(price>0),stock INTEGER NOT NULL CHECK(stock>=0),UNIQUE(product,color,size));
 INSERT INTO catalog_products VALUES(7,'کتاب');
 INSERT INTO catalog_items VALUES(11,7,'آبی','M',100,5),(12,7,'آبی','L',99,4); PRAGMA user_version=1;`)
	if e != nil {
		t.Fatal(e)
	}
	old.Close()
	db, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	c := context.Background()
	s, e := db.Snapshot(c)
	if e != nil {
		t.Fatal(e)
	}
	if len(s.Items) != 2 || len(s.Prices) != 1 || s.Items[0].Code != "11" || s.MinimumStock.String() != "5" || s.Prices[0].Fee.String() != "100" {
		t.Fatal(s)
	}
	id := s.Items[0].Id
	scoped, err := db.SnapshotItems(c, []string{strings.ToUpper(id), id, "missing"})
	if err != nil || !reflect.DeepEqual(scoped.Items, s.Items[:1]) || !reflect.DeepEqual(scoped.Prices, s.Prices) {
		t.Fatal(err, scoped)
	}
	empty, err := db.SnapshotItems(c, []string{})
	if err != nil || len(empty.Items)+len(empty.Prices) != 0 {
		t.Fatal(err, empty)
	}
	_, e = db.Exec(`UPDATE catalog_items SET details='{"taxRate":0.1,"unitsRatio":12}' WHERE id=11;UPDATE catalog_settings SET minimum_fee='0'`)
	if e != nil {
		t.Fatal(e)
	}
	db.Close()
	db, e = Open(path)
	if e != nil {
		t.Fatal(e)
	}
	defer db.Close()
	s, e = db.Snapshot(c)
	if e != nil || len(s.Prices) != 2 || s.Items[0].Id != id {
		t.Fatal(e, s)
	}
	res, e := s.Checkout([]catalog.RequestLine{{ItemId: id, SaleTypeId: s.SaleTypes[0].Id, RequestedQty: 5}})
	if e != nil || !res.IsValid || res.Items[0].TotalPrice.String() != "550" {
		t.Fatal(res, e)
	}
	if _, e = db.Exec("DELETE FROM catalog_units"); e == nil {
		t.Fatal("foreign keys disabled")
	}
}

func TestMediaCursor(t *testing.T) {
	db, e := Open(filepath.Join(t.TempDir(), "warm.db"))
	if e != nil {
		t.Fatal(e)
	}
	defer db.Close()
	c := t.Context()
	for i := range 24 {
		if e = db.Save(c, catalog.Product{Name: "کالا", Items: []catalog.Item{{Stock: int64(i / 2), Price: 200}}}); e != nil {
			t.Fatal(e)
		}
	}
	if _, e = db.Exec(`UPDATE catalog_items SET details='{"isActive":false}' WHERE id=24;UPDATE catalog_items SET details='{"isSellable":false}' WHERE id=22`); e != nil {
		t.Fatal(e)
	}
	s, e := db.Snapshot(c)
	if e != nil {
		t.Fatal(e)
	}
	a := s.Products(catalog.Filter{Sort: "stock", Desc: true})
	m := catalog.NewMedia(nil)
	offset := 0
	for _, next := range []int{20, 40, 0} {
		codes, err := db.MediaCodes(c, offset)
		if err != nil || len(codes) != min(20, max(0, len(a)-offset)) {
			t.Fatal(codes, err)
		}
		for i, k := range codes {
			if k != a[offset+i].Code {
				t.Fatal(k, a[offset+i].Code)
			}
		}
		offset, e = m.WarmPage(c, db, offset)
		if e != nil || offset != next {
			t.Fatal(offset, e)
		}
	}
}
