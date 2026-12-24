package sqlite

import (
	l "carvanak/internal/licensing"
	"carvanak/internal/platform/licensekeys"
	"database/sql"
	"errors"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestLicenseUpgradeBindingAndAudit(t *testing.T) {
	ctx := t.Context()
	root := t.TempDir()
	path := filepath.Join(root, "shop.db")
	old, e := sql.Open("sqlite", path)
	if e != nil {
		t.Fatal(e)
	}
	if _, e = old.Exec("CREATE TABLE legacy(v TEXT);INSERT INTO legacy VALUES('keep');PRAGMA user_version=12;"); e != nil {
		t.Fatal(e)
	}
	old.Close()
	d, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	keys := licensekeys.Local{Dir: filepath.Join(root, "secrets")}
	s := l.Service{Store: d, Secrets: keys}
	a := l.Actor{ID: "owner", Tenant: "local"}
	result, e := s.Execute(ctx, a, "issue", l.Command{Tenant: "local", Terms: l.Terms{Customer: "c", Product: "p", Name: "name", Features: "a"}})
	if e != nil {
		t.Fatal(e)
	}
	issued := result.(map[string]string)
	code := issued["activationKey"]
	id := issued["licenseId"]
	var raw, digest string
	if e = d.QueryRow("SELECT doc,digest FROM licensing_licenses").Scan(&raw, &digest); e != nil || strings.Contains(raw, code) || len(digest) != 64 {
		t.Fatal("key storage", e)
	}
	if _, e = d.Exec("CREATE TRIGGER fail_event BEFORE INSERT ON licensing_events BEGIN SELECT RAISE(ABORT,'audit failed'); END"); e != nil {
		t.Fatal(e)
	}
	activate := func(s l.Service, m string) error {
		_, err := s.Execute(ctx, l.Actor{}, "activate", l.Command{Code: code, Terms: l.Terms{Machine: &m}})
		return err
	}
	if activate(s, "rollback") == nil {
		t.Fatal("missing audit accepted")
	}
	if _, e = d.Exec("DROP TRIGGER fail_event"); e != nil {
		t.Fatal(e)
	}
	second, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	ch := make(chan error, 2)
	go func() { ch <- activate(s, "a") }()
	go func() { ch <- activate(l.Service{Store: second, Secrets: keys}, "b") }()
	wins := 0
	for range 2 {
		err := <-ch
		if err == nil {
			wins++
		} else if !errors.Is(err, l.Fault("This licence is bound to another machine.")) {
			t.Fatal(err)
		}
	}
	if wins != 1 {
		t.Fatal("binding winners", wins)
	}
	second.Close()
	d.Close()
	d, e = Open(path)
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	s.Store = d
	if _, e = s.Execute(ctx, a, "export", l.Command{ID: id}); e != nil {
		t.Fatal(e)
	}
	var count int
	if e = d.QueryRow("SELECT count(*) FROM licensing_events WHERE instr(doc,?)=0", code).Scan(&count); e != nil || count != 4 {
		t.Fatal(e, count)
	}
	if e = d.QueryRow("SELECT v FROM legacy").Scan(&raw); e != nil || raw != "keep" {
		t.Fatal(e)
	}
	st, e := os.Stat(filepath.Join(keys.Dir, "pepper"))
	if e != nil || st.Mode().Perm() != 0600 {
		t.Fatal("pepper file", e)
	}

	pepper := filepath.Join(keys.Dir, "pepper")
	if e = os.Rename(pepper, pepper+".backup"); e != nil {
		t.Fatal(e)
	}
	if activate(s, "a") == nil {
		t.Fatal("missing pepper accepted")
	}
	if _, e = os.Stat(pepper); !os.IsNotExist(e) {
		t.Fatal("silently replaced missing pepper")
	}
}
