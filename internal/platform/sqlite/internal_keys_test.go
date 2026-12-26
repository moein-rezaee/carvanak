package sqlite

import (
	"database/sql"
	"errors"
	driver "modernc.org/sqlite"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestInternalKeys(t *testing.T) {
	d, e := Open(filepath.Join(t.TempDir(), "shop.db"))
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	for _, table := range keyedTables18 {
		var n int
		if e = d.QueryRow("SELECT count(*) FROM pragma_table_info(?) WHERE (name='internal_id' AND pk=1 AND type='INTEGER') OR (name='id' AND pk=0 AND [notnull]=1)", table).Scan(&n); e != nil || n != 2 {
			t.Fatal(table, n, e)
		}
	}
	if _, e = d.Exec("INSERT INTO media_refs VALUES('test','absent')"); e == nil {
		t.Fatal("foreign keys disabled")
	}
	if _, e = d.Exec("INSERT INTO catalog_units(id,title) SELECT id,title FROM catalog_units"); e == nil {
		t.Fatal("duplicate id")
	}
}
func TestSplitRollback(t *testing.T) {
	db, e := sql.Open("sqlite", filepath.Join(t.TempDir(), "shop.db"))
	if e != nil {
		t.Fatal(e)
	}
	defer db.Close()
	_, e = db.Exec(`CREATE TABLE catalog_units(id TEXT PRIMARY KEY,title TEXT);INSERT INTO catalog_units(rowid,id,title) VALUES(99,'old','value');
 CREATE TABLE catalog_prices(id TEXT PRIMARY KEY,item_id TEXT REFERENCES catalog_units(id));
 INSERT INTO catalog_prices VALUES('p','missing'); PRAGMA user_version=17;`)
	if e != nil {
		t.Fatal(e)
	}
	if e = migrate(db); e == nil || !strings.Contains(e.Error(), "foreign key violations") {
		t.Fatal(e)
	}
	var n int
	if e = db.QueryRow("SELECT count(*) FROM catalog_units,pragma_user_version WHERE user_version=17 AND catalog_units.rowid=99 AND id='old' AND (SELECT pk FROM pragma_table_info('catalog_units') WHERE name='id')=1").Scan(&n); e != nil || n != 1 {
		t.Fatal(e, n)
	}
	if _, e = db.Exec("UPDATE catalog_prices SET item_id='old'"); e != nil {
		t.Fatal(e)
	}
	if e = migrate(db); e != nil {
		t.Fatal(e)
	}
	if e = db.QueryRow("SELECT internal_id FROM catalog_units WHERE id='old'").Scan(&n); e != nil || n != 99 {
		t.Fatal(e, n)
	}
}

// CARVANAK_UPGRADE_SOURCE is read-only. Only temporary copies are migrated.
func TestUpgradeBackup(t *testing.T) {
	src := os.Getenv("CARVANAK_UPGRADE_SOURCE")
	if src == "" {
		t.Skip("no source specified")
	}
	root := t.TempDir()
	backup := func(source, dest string) {
		u := url.URL{Scheme: "file", Path: source, RawQuery: "mode=ro"}
		db, e := sql.Open("sqlite", u.String())
		if e != nil {
			t.Fatal(e)
		}
		defer db.Close()
		conn, e := db.Conn(t.Context())
		if e != nil {
			t.Fatal(e)
		}
		defer conn.Close()
		e = conn.Raw(func(raw any) error {
			b, e := raw.(interface {
				NewBackup(string) (*driver.Backup, error)
			}).NewBackup(dest)
			if e != nil {
				return e
			}
			_, e = b.Step(-1)
			return errors.Join(e, b.Finish())
		})
		if e != nil {
			t.Fatal(e)
		}
	}
	if !filepath.IsAbs(src) {
		t.Fatal("use absolute path")
	}
	before, work := filepath.Join(root, "before.db"), filepath.Join(root, "work.db")
	backup(src, before)
	backup(before, work)
	d, e := Open(work)
	if e != nil {
		t.Fatal(e)
	}
	if e = d.Close(); e != nil {
		t.Fatal(e)
	}
	if os.Getenv("CARVANAK_TEST_MODULE_CYCLE") == "1" {
		disabled, err := OpenEnabled(work, func(id string) bool { return id == "identity" })
		if err != nil {
			t.Fatal(err)
		}
		if err = disabled.Close(); err != nil {
			t.Fatal(err)
		}
		t.Log("reopening after disabling optional modules")
	}
	d, e = Open(work)
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	if _, e = d.Exec("ATTACH DATABASE ? AS prior", before); e != nil {
		t.Fatal(e)
	}
	number := func(q string) int {
		t.Helper()
		var n int
		if e := d.QueryRow(q).Scan(&n); e != nil {
			t.Fatal(e)
		}
		return n
	}
	version := number("PRAGMA prior.user_version")
	var integrity string
	if e = d.QueryRow("PRAGMA integrity_check").Scan(&integrity); e != nil || integrity != "ok" || number("PRAGMA user_version") != 24 || number("SELECT count(*) FROM pragma_foreign_key_check") != 0 {
		t.Fatal("integrity check failed", e)
	}
	rows, e := d.Query("SELECT name FROM prior.sqlite_schema WHERE type='table' AND name NOT LIKE 'sqlite_%'")
	if e != nil {
		t.Fatal(e)
	}
	var tables []string
	for rows.Next() {
		var name string
		if e = rows.Scan(&name); e != nil {
			t.Fatal(e)
		}
		tables = append(tables, name)
	}
	if e = rows.Err(); e != nil {
		t.Fatal(e)
	}
	quote := func(s string) string { return `"` + strings.ReplaceAll(s, `"`, `""`) + `"` }
	checked := 0
	for _, name := range tables {
		table := quote(name)
		if version < 17 && name == "integration_feed" {
			continue
		}
		count := number("SELECT count(*) FROM prior." + table)
		if count != number("SELECT count(*) FROM main."+table) {
			t.Fatal("row count changed", name)
		}
		if version >= 17 || name == "identity_owner" || name == "options_shop" || name == "identity_sessions" {
			var cols string
			if e = d.QueryRow(`SELECT group_concat('"'||replace(name,'"','""')||'"',',') FROM pragma_table_info(?,'prior')`, name).Scan(&cols); e != nil {
				t.Fatal(e)
			}
			if number("SELECT EXISTS(SELECT rowid,"+cols+" FROM prior."+table+" EXCEPT SELECT rowid,"+cols+" FROM main."+table+")") != 0 {
				t.Fatal("record changed", name)
			}
		}
		checked += count
	}
	t.Logf("v%d -> v24: %d source tables, %d rows checked, customers=%d orders=%d payments=%d invoices=%d", version, len(tables), checked, number("SELECT count(*) FROM customer_customers"), number("SELECT count(*) FROM order_orders"), number("SELECT count(*) FROM payment_payments"), number("SELECT count(*) FROM invoice_invoices"))
}
