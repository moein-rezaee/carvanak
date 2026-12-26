package sqlite

import (
	"path/filepath"
	"testing"
)

func TestUpgradePublishingToThemes(t *testing.T) {
	path := filepath.Join(t.TempDir(), "v19.db")
	d, err := Open(path)
	if err != nil {
		t.Fatal(err)
	}
	// Recreate v19 with published content and a menu on this disposable DB.
	_, err = d.Exec(`DROP TABLE ratings_votes; DROP TABLE reviews_entries; DROP TABLE wishlist_items; DROP TABLE identity_logins; DROP TABLE theme_state; DROP TABLE theme_packages;
 INSERT INTO content_entries(id,document,body) VALUES('page','{"id":"page","kind":"page","slug":"about"}','دربارهٔ ما');
 INSERT INTO navigation_items(id,document) VALUES('link','{"id":"link","target":"page"}');
 PRAGMA user_version=19;`)
	if err != nil {
		t.Fatal(err)
	}
	if err = d.Close(); err != nil {
		t.Fatal(err)
	}
	d, err = Open(path)
	if err != nil {
		t.Fatal(err)
	}
	defer d.Close()
	state, err := d.Themes(t.Context())
	if err != nil || state.Active != "builtin" || state.Previous != "" || state.Revision != 0 || len(state.Themes) != 0 {
		t.Fatal(state, err)
	}
	var body, target string
	if err = d.QueryRow(`SELECT body,n.document->>'target' FROM content_entries c, navigation_items n WHERE c.id='page' AND n.id='link'`).Scan(&body, &target); err != nil || body != "دربارهٔ ما" || target != "page" {
		t.Fatal(body, target, err)
	}
}

func TestHomeUpgrade20(t *testing.T) {
	path := filepath.Join(t.TempDir(), "v20.db")
	d, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	_, e = d.Exec(`DROP TABLE ratings_votes; DROP TABLE reviews_entries; DROP TABLE wishlist_items; DROP TABLE identity_logins; ALTER TABLE theme_state DROP COLUMN home; ALTER TABLE theme_state DROP COLUMN home_revision;
 INSERT INTO theme_packages(id,slug,name,version,layout,css) VALUES('sample','travel','Travel','1.0.0','{{ content }}','body{}');
 UPDATE theme_state SET active='sample',previous='builtin',revision=3;PRAGMA user_version=20;`)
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
	c := t.Context()
	s, e := d.Themes(c)
	if e != nil || s.Active != "sample" || s.Previous != "builtin" || s.Revision != 3 {
		t.Fatal(s, e)
	}
	h, e := d.Home(c)
	if e != nil || len(h.Sections) != 6 {
		t.Fatal(h, e)
	}
	h.Sections[0].Heading = "سفر"
	if e = d.SetHome(c, h); e != nil {
		t.Fatal(e)
	}
	if e = d.SwitchTheme(c, "builtin", 3); e != nil {
		t.Fatal(e)
	}
	h, e = d.Home(c)
	if e != nil || h.Revision != 1 || h.Sections[0].Heading != "سفر" {
		t.Fatal(h, e)
	}
}
