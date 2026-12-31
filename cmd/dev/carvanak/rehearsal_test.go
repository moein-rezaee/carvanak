package main

import (
	"bytes"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/shared/plugins"
	"carvanak/internal/web"
	"crypto/ed25519"
	"io"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

// Use a standalone SQLite backup, never open the original for writes.
// The only code executed is from archives verified by the supplied publisher.
func TestRehearseUpdates(t *testing.T) {
	snapshot, dir := os.Getenv("CARVANAK_TEST_BACKUP"), os.Getenv("CARVANAK_TEST_ZIPS")
	if snapshot == "" || dir == "" {
		t.Skip("requires a standalone backup and signed candidate packages")
	}
	must := func(err error) {
		t.Helper()
		if err != nil {
			t.Fatal(err)
		}
	}
	read := func(path string) []byte { t.Helper(); b, err := os.ReadFile(path); must(err); return b }
	site := t.TempDir()
	path := filepath.Join(site, "shop.db")
	source, err := os.Open(snapshot)
	must(err)
	dest, err := os.OpenFile(path, os.O_CREATE|os.O_EXCL|os.O_WRONLY, 0600)
	must(err)
	_, err = io.Copy(dest, source)
	must(source.Close())
	must(dest.Close())
	must(err)
	_, _, err = web.ConfigureInstallation(web.DefaultPluginModules(), "", false)
	must(err)
	t.Cleanup(func() { web.ConfigureInstallation("all", "", false) })
	db, err := sqlite.OpenEnabled(path, web.Enabled)
	must(err)
	defer db.Close()
	ctx := t.Context()
	e, err := web.LocalPlugins(db)
	must(err)
	defer e.Close()
	pub := ed25519.PublicKey(read(filepath.Join(dir, "party.pub")))
	must(web.TrustPublisher(e, pub))
	state, err := e.List(ctx, true)
	must(err)
	const fixture = "44f53c53-55b1-42b6-a3a6-c0ef36724966"
	const payload = `{"id":"` + fixture + `","firstName":"آزمون","customerType":1}`
	_, err = db.Exec("INSERT INTO customer_customers(id,data) VALUES(?,?)", fixture, payload)
	must(err)
	// Include the fixture in the baseline. Compare both directions without
	// printing values or retaining a second copy of the site after the test.
	db.SetMaxOpenConns(1)
	baseline := filepath.Join(site, "baseline.db")
	_, err = db.Exec("VACUUM INTO ?", baseline)
	must(err)
	_, err = db.Exec("ATTACH DATABASE ? AS baseline", baseline)
	must(err)
	rows, err := db.Query("SELECT name FROM baseline.sqlite_schema WHERE type='table' AND (name GLOB 'customer_*' OR name GLOB 'identity_*' OR name IN ('module_party_events','module_create_receipts','core_plugin_data','options_shop'))")
	must(err)
	var tables []string
	for rows.Next() {
		var table string
		must(rows.Scan(&table))
		tables = append(tables, `"`+strings.ReplaceAll(table, `"`, `""`)+`"`)
	}
	must(rows.Err())
	must(rows.Close())
	t.Logf("checking %d business and identity tables after each operation", len(tables))
	verify := func() {
		t.Helper()
		var ok string
		must(db.QueryRow("PRAGMA integrity_check").Scan(&ok))
		if ok != "ok" {
			t.Fatal("integrity")
		}
		for _, table := range tables {
			var changed bool
			a, b := "SELECT * FROM main."+table, "SELECT * FROM baseline."+table
			must(db.QueryRow("SELECT EXISTS(" + a + " EXCEPT " + b + ") OR EXISTS(" + b + " EXCEPT " + a + ") OR (SELECT count(*) FROM main." + table + ")<>(SELECT count(*) FROM baseline." + table + ")").Scan(&changed))
			if changed {
				t.Fatalf("unexpected change to %s", table)
			}
		}
		var data string
		must(db.QueryRow("SELECT data FROM customer_customers WHERE id=?", fixture).Scan(&data))
		if data != payload {
			t.Fatal("customer changed")
		}
	}
	if !state.Installed["party"].Active {
		// The only new document allowed is the empty Party store at version zero.
		_, err = db.Exec("INSERT OR IGNORE INTO baseline.core_plugin_data(package_id,document,version) VALUES(?,?,0)", "party", []byte("{}"))
		must(err)
		state, err = e.InstallZIP(ctx, true, state.Revision, read(filepath.Join(dir, "party.zip")))
		must(err)
		verify()
	}
	for _, id := range []string{"party", "users", "customer"} {
		raw := read(filepath.Join(dir, id+".zip"))
		previous := state.Installed[id]
		if id == "party" && previous.Digest == plugins.Digest(raw) {
			continue
		}
		prior, err := e.Release(ctx, previous)
		must(err)
		_, assets, err := plugins.Verify(raw, pub)
		must(err)
		upgrade := id == "party" && prior != nil && !bytes.Equal(prior.Asset(plugins.Spec), assets[plugins.Spec])
		if !previous.Active || previous.Digest == plugins.Digest(raw) {
			t.Fatal(id, "requires a different, active predecessor")
		}
		for attempt := 0; attempt < 2; attempt++ {
			must(publishSite(ctx, site, id, raw, pub, upgrade))
			state, err = e.List(ctx, true)
			must(err)
			verify()
			if attempt == 0 {
				state, err = e.Change(ctx, true, plugins.Command{ID: id, Action: "rollback", Version: previous.Version, Revision: state.Revision})
				must(err)
				verify()
				if !state.Installed[id].Active || state.Installed[id].Digest != previous.Digest {
					t.Fatal(id, "rollback digest mismatch")
				}
			}
		}
	}
}
