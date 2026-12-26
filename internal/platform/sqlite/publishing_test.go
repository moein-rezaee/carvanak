package sqlite

import (
	"carvanak/internal/content"
	"carvanak/internal/navigation"
	"path/filepath"
	"testing"
)

func TestPublishingReferences(t *testing.T) {
	d, e := Open(filepath.Join(t.TempDir(), "shop.db"))
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	ctx := t.Context()
	_, e = d.Exec(`INSERT INTO media_files(id,name,folder,alt,mime,public,size,thumb,width,height,revision,created,digest,ticket,author) VALUES('m_public','hero','','','image/webp',1,12,10,1,1,1,1,'img','','')`)
	if e != nil {
		t.Fatal(e)
	}
	c := content.Service{Store: d}
	n := navigation.Service{Store: d}
	banner, e := c.Save(ctx, content.Entry{Kind: "banner", Title: "تخفیف", Image: "m_public", Mobile: "m_public", Published: true}, false)
	if e != nil {
		t.Fatal(e)
	}
	link, e := n.Save(ctx, navigation.Item{Location: "footer", Title: "خانه", Kind: "link", Target: "/", Icon: "m_public"}, false)
	if e != nil {
		t.Fatal(e)
	}
	check := func(expected int) {
		t.Helper()
		f, e := d.MediaFile(ctx, "m_public")
		if e != nil || int(f.References) != expected {
			t.Fatal(e, f.References)
		}
	}
	check(2)
	if e = d.RetireMedia(ctx, "m_public", 1); e == nil {
		t.Fatal("removed linked image")
	}
	link.Icon = "m_unknown"
	if _, e = n.Save(ctx, link, false); e != navigation.Invalid {
		t.Fatal(e)
	}
	check(2)
	if _, e = n.Save(ctx, link, true); e != nil {
		t.Fatal(e)
	}
	check(1)
	if _, e = c.Save(ctx, banner, true); e != nil {
		t.Fatal(e)
	}
	check(0)
}

func TestPublishingUpgrade18(t *testing.T) {
	path := filepath.Join(t.TempDir(), "shop.db")
	d, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	// Reproduce schema v18 in this disposable database only.
	if _, e = d.Exec(`DROP TABLE ratings_votes; DROP TABLE reviews_entries; DROP TABLE wishlist_items; DROP TABLE identity_logins; DROP TABLE theme_packages; DROP TABLE theme_state; DROP TABLE content_entries; DROP TABLE navigation_items;
 INSERT INTO catalog_products(name) VALUES('sample');
 PRAGMA user_version=18;`); e != nil {
		t.Fatal(e)
	}
	var id string
	if e = d.QueryRow("SELECT business_id FROM catalog_products").Scan(&id); e != nil {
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
	if _, e = d.GroupID(t.Context(), id); e != nil {
		t.Fatal(e)
	}
	if list, e := d.Entries(t.Context(), ""); e != nil || len(list) != 0 {
		t.Fatal(e)
	}
	if list, e := d.MenuItems(t.Context()); e != nil || len(list) != 0 {
		t.Fatal(e)
	}
}
