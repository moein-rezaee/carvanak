package sqlite

import (
	"carvanak/internal/catalog"
	"database/sql"
	"path/filepath"
	"testing"
)

func TestTaxonomyUpgrade(t *testing.T) {
	path := filepath.Join(t.TempDir(), "shop.sqlite")
	legacy, e := sql.Open("sqlite", path)
	if e != nil {
		t.Fatal(e)
	}
	if _, e = legacy.Exec("CREATE TABLE catalog_products(id INTEGER PRIMARY KEY,name TEXT NOT NULL); INSERT INTO catalog_products VALUES(7,'کفش');PRAGMA user_version=14;"); e != nil {
		t.Fatal(e)
	}
	legacy.Close()
	d, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	ctx := t.Context()
	add := func(term catalog.Term) catalog.Term {
		t.Helper()
		v, e := d.WriteTerm(ctx, term)
		if e != nil {
			t.Fatal(e)
		}
		return v
	}
	root := add(catalog.Term{Kind: "category", Name: "ورزش", Icon: "tent", Image: "photo-1"})
	child := add(catalog.Term{Kind: "category", Name: "کوه", Parent: root.ID})
	second := add(catalog.Term{Kind: "category", Name: "سفر"})
	brand := add(catalog.Term{Kind: "brand", Name: "کیان"})
	a := add(catalog.Term{Kind: "attribute", Name: "وزن", Type: "number"})
	b := add(catalog.Term{Kind: "attribute", Name: "جنس", Type: "choice", Options: []string{"چرم", "پارچه"}})
	x := root
	x.Parent = child.ID
	if _, e = d.WriteTerm(ctx, x); e != catalog.Invalid {
		t.Fatal("cycle", e)
	}
	if _, e = d.WriteTerm(ctx, catalog.Term{Kind: "brand", Name: "كيان"}); e != catalog.InUse {
		t.Fatal("duplicate", e)
	}
	if e = d.DeleteTerm(ctx, root.ID, 1); e != catalog.InUse {
		t.Fatal("orphan", e)
	}
	c := catalog.Classification{Categories: []int64{second.ID, child.ID}, Brand: brand.ID, Primary: child.ID, Values: map[int64]string{a.ID: "۱۲٫۵۰", b.ID: "چرم"}}
	if e = d.Assign(ctx, 7, c); e != nil {
		t.Fatal(e)
	}
	if e = d.Assign(ctx, 7, c); e != catalog.InUse {
		t.Fatal("stale", e)
	}
	for _, id := range []int64{child.ID, second.ID, brand.ID, a.ID, b.ID} {
		if e = d.DeleteTerm(ctx, id, 1); e != catalog.InUse {
			t.Fatal(id, e)
		}
	}
	b.Options = []string{"پارچه"}
	if _, e = d.WriteTerm(ctx, b); e != catalog.InUse {
		t.Fatal("remove used option", e)
	}
	b.Options = []string{"پارچه", "چرم", "پشم"}
	add(b)
	c.Revision = 1
	c.Primary = root.ID
	if e = d.Assign(ctx, 7, c); e != catalog.Invalid {
		t.Fatal("main", e)
	}
	c.Primary = child.ID
	c.Values[b.ID] = "نخ"
	if e = d.Assign(ctx, 7, c); e != catalog.Invalid {
		t.Fatal("choice", e)
	}
	c.Values[b.ID] = "پشم"
	if _, e = d.Exec("CREATE TRIGGER fail_assignment BEFORE INSERT ON catalog_properties BEGIN SELECT RAISE(ABORT,'rollback'); END;"); e != nil {
		t.Fatal(e)
	}
	if e = d.Assign(ctx, 7, c); e == nil {
		t.Fatal("expected write error")
	}
	d.Close()
	db, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	defer db.Close()
	got, e := db.Classification(ctx, 7)
	if e != nil || got.Values[a.ID] != "12.5" || got.Values[b.ID] != "چرم" || got.Revision != 1 || got.Primary != child.ID || len(got.Categories) != 2 {
		t.Fatal(got, e)
	}
	matches, e := db.Classified(ctx, catalog.Facets{Category: root.ID, Brand: brand.ID, Values: map[int64]string{a.ID: "12.50", b.ID: "چرم"}})
	if e != nil || !matches[7] {
		t.Fatal(matches, e)
	}
	child.Parent = second.ID
	addAgain, e := db.WriteTerm(ctx, child)
	if e != nil || addAgain.Revision != 2 {
		t.Fatal(e)
	}
	matches, e = db.Classified(ctx, catalog.Facets{Category: root.ID})
	if e != nil || matches[7] {
		t.Fatal(matches, e)
	}
	if e = db.DeleteTerm(ctx, root.ID, 1); e != nil {
		t.Fatal(e)
	}
	if e = db.Assign(ctx, 7, catalog.Classification{Revision: 1}); e != nil {
		t.Fatal(e)
	}
	if e = db.DeleteTerm(ctx, child.ID, 1); e != catalog.InUse {
		t.Fatal(e)
	}
	if e = db.DeleteTerm(ctx, child.ID, 2); e != nil {
		t.Fatal(e)
	}
}
