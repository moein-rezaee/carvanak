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
	_, err = d.Exec(`DROP TABLE theme_state; DROP TABLE theme_packages;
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
