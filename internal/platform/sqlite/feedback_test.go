package sqlite

import (
	"carvanak/internal/wishlist"
	"fmt"
	"path/filepath"
	"testing"
)

func TestFeedbackUpgrade(t *testing.T) {
	path := filepath.Join(t.TempDir(), "shop.db")
	d, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	if _, e = d.Exec(`DROP TABLE ratings_votes;DROP TABLE wishlist_items;DROP TABLE reviews_entries;INSERT INTO options_shop VALUES(1,'sample','fa','IRT','physical');PRAGMA user_version=22;`); e != nil {
		t.Fatal(e)
	}
	d.Close()
	d, e = Open(path)
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	c := t.Context()
	if s, e := d.Shop(c); e != nil || s.Name != "sample" {
		t.Fatal(s, e)
	}
	for i := 0; i <= wishlist.Limit; i++ {
		if ok, e := d.Favorite(c, "u", fmt.Sprint(i), true); e != nil || ok != (i < wishlist.Limit) {
			t.Fatal(i, e)
		}
	}
	if ok, e := d.Favorite(c, "u", "0", true); e != nil || !ok {
		t.Fatal(e)
	}
}
