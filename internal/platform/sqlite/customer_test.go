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
	result, e := (customer.Service{Store: d}).Execute(ctx, customer.Request{Kind: "RealCustomer", Action: "Create", Input: customer.Row{"firstName": "سارا", "phoneNumber": "09120000000"}})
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
	profile, e := (customer.Service{Store: d}).Execute(ctx, customer.Request{Kind: "Me", Action: "GetCustomer", Phone: phone})
	if e != nil || profile.(customer.Row)["id"] != result.(customer.Row)["id"] {
		t.Fatal(profile, e)
	}
}
