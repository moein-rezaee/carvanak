package sqlite

import (
	"carvanak/internal/customer"
	"carvanak/internal/identity"
	"crypto/sha256"
	"database/sql"
	"path/filepath"
	"testing"
	"time"
)

func TestCustomerUpgradeAndRestart(t *testing.T) {
	path := filepath.Join(t.TempDir(), "shop.db")
	legacy, e := sql.Open("sqlite", path)
	if e != nil {
		t.Fatal(e)
	}
	if _, e = legacy.Exec("CREATE TABLE options_shop(id INTEGER PRIMARY KEY,name TEXT,lang TEXT,unit TEXT);INSERT INTO options_shop VALUES(1,'آزمایش','fa','IRR');PRAGMA user_version=2;"); e != nil {
		t.Fatal(e)
	}
	legacy.Close()
	d, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	ctx := t.Context()
	token, e := identity.IssueVerified(ctx, d, "09120000000")
	if e != nil {
		t.Fatal(e)
	}
	_, e = (customer.Service{Store: d}).Execute(ctx, customer.Request{Kind: "RealCustomer", Action: "Create", Input: customer.Row{"firstName": "سارا", "phoneNumber": "09120000000"}})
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
	if shop, e := d.Shop(ctx); e != nil || shop.Name != "آزمایش" {
		t.Fatal(shop, e)
	}
	hash := sha256.Sum256([]byte(token))
	now := time.Now().Unix()
	if _, e = d.CustomerPhone(ctx, hash, now+3601); e == nil {
		t.Fatal("expired token")
	}
	phone, e := d.CustomerPhone(ctx, hash, now)
	if e != nil {
		t.Fatal(e)
	}
	actor, e := d.ShopperSession(ctx, hash, now)
	if e != nil || actor.Subject == "" || actor.Subject == phone {
		t.Fatal(e)
	}
	profile, e := (customer.Service{Store: d}).Execute(ctx, customer.Request{Kind: "Me", Action: "GetCustomer", Subject: actor.Subject, Phone: phone})
	if e == nil || profile != nil {
		t.Fatal(profile, e)
	}
}

// Prove that the additive upgrade quarantines phone-only data and can be
// rolled back to an exact offline snapshot without guessing any ownership.
func TestShopperLegacySnapshot(t *testing.T) {
	ctx := t.Context()
	file := filepath.Join(t.TempDir(), "legacy.db")
	db, err := Open(file)
	check := func(e error) {
		t.Helper()
		if e != nil {
			t.Fatal(e)
		}
	}
	check(err)
	const phone = "09120000000"
	const old = `{"id":"legacy","normalized":"09120000000","profileOrigin":"self","firstName":"قدیمی"}`
	digest := sha256.Sum256([]byte("previous"))
	_, err = db.Exec("INSERT INTO identity_customer_sessions(hash,phone,expires) VALUES(?,?,unixepoch()+3600)", digest[:], phone)
	check(err)
	_, err = db.Exec("INSERT INTO customer_customers(id,data) VALUES('legacy',?)", old)
	check(err)
	_, err = db.Exec(`DROP TRIGGER shopper_logout; DROP INDEX customer_subject_link; DROP TABLE identity_party_events; DROP TABLE identity_shopper_sessions; DROP TABLE identity_shoppers`)
	check(err)
	backup := filepath.Join(t.TempDir(), "rollback.db")
	_, err = db.Exec("VACUUM INTO ?", backup)
	check(err)
	check(db.Close())
	db, err = Open(file)
	check(err)
	if _, err = db.ShopperSession(ctx, digest, time.Now().Unix()); err == nil {
		t.Fatal("unbound session accepted")
	}
	token, err := identity.IssueVerified(ctx, db, phone)
	check(err)
	p, err := db.ShopperSession(ctx, sha256.Sum256([]byte(token)), time.Now().Unix())
	check(err)
	id, _, err := (customer.Service{Store: db}).BasketProfile(ctx, p.Subject)
	check(err)
	if id != "" {
		t.Fatal("legacy profile adopted")
	}
	assertOld := func(d *sql.DB) {
		var data string
		check(d.QueryRow("SELECT data FROM customer_customers WHERE id='legacy'").Scan(&data))
		if data != old {
			t.Fatal("legacy data mutated")
		}
	}
	assertOld(db.DB)
	check(db.Close())
	restored, err := sql.Open("sqlite", backup)
	check(err)
	defer restored.Close()
	assertOld(restored)
	var count int
	check(restored.QueryRow("SELECT count(*) FROM sqlite_schema WHERE name='identity_shoppers'").Scan(&count))
	if count != 0 {
		t.Fatal("rollback schema")
	}
}
