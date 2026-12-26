package sqlite

import (
	"carvanak/internal/ratings"
	"path/filepath"
	"testing"
)

func TestRatingsLifecycle(t *testing.T) {
	c := t.Context()
	path := filepath.Join(t.TempDir(), "shop.db")
	open := func(enabled bool) DB {
		d, e := OpenModules(path, enabled)
		if e != nil {
			t.Fatal(e)
		}
		t.Cleanup(func() { d.Close() })
		return d
	}
	d := open(false)
	var n int
	if e := d.QueryRow("SELECT count(*) FROM sqlite_master WHERE name='ratings_votes'").Scan(&n); e != nil || n != 0 {
		t.Fatal(n, e)
	}
	d.Close()
	d = open(true)
	target := ratings.Target{Kind: "seller", Key: "store"}
	if e := d.Rate(c, target, "u", 4); e != nil {
		t.Fatal(e)
	}
	d.Close()
	open(false).Close()
	d = open(true)
	if s, e := d.Score(c, target, "u"); e != nil || s.Mine == nil || s.Mine.Stars != 4 {
		t.Fatal(s, e)
	}
}
func TestRatingsUpgrade23(t *testing.T) {
	c := t.Context()
	path := filepath.Join(t.TempDir(), "shop.db")
	d, e := OpenModules(path, false)
	if e != nil {
		t.Fatal(e)
	}
	if _, e = d.Exec(`DROP TABLE reviews_entries;` + feedbackSchema + `
 INSERT INTO reviews_entries(public_id,subject,item,stars,body,state) VALUES('r1','a','sku',4,'first','approved'),('r2','b','sku',2,'second','pending'),('r3','c','sku',1,'third','rejected');`); e != nil {
		t.Fatal(e)
	}
	d.Close()
	d, e = OpenModules(path, false)
	if e != nil {
		t.Fatal(e)
	}
	d.Close()
	d, e = Open(path)
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	for i, u := range []string{"a", "b", "c"} {
		s, e := d.Score(c, ratings.Target{Kind: "product", Key: "sku"}, u)
		if e != nil || s.Count != 1 || s.Average != 4 || s.Mine == nil || s.Mine.Stars != []int{4, 2, 1}[i] {
			t.Fatal(s, e)
		}
		rows, e := d.Opinions(c, "sku", u)
		if e != nil || len(rows) != 1 || rows[0].State != s.Mine.State || rows[0].Text != []string{"first", "second", "third"}[i] {
			t.Fatal(rows, e)
		}
	}
}
