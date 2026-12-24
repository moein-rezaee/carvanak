package sqlite

import (
	"carvanak/internal/catalog"
	"carvanak/internal/discount"
	"database/sql"
	"path/filepath"
	"testing"
)

func TestDiscountUpgrade(t *testing.T) {
	ctx := t.Context()
	path := filepath.Join(t.TempDir(), "shop.sqlite")
	legacy, e := sql.Open("sqlite", path)
	if e != nil {
		t.Fatal(e)
	}
	if _, e = legacy.Exec("CREATE TABLE legacy(v TEXT);INSERT INTO legacy VALUES('keep');PRAGMA user_version=9"); e != nil {
		t.Fatal(e)
	}
	legacy.Close()
	d, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	c := discount.Coupon{Code: "save", Kind: "fixed", Value: catalog.Num(1200)}
	if e = d.SaveCoupon(ctx, c, false); e != nil {
		t.Fatal(e)
	}
	d.Close()
	d, e = Open(path)
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	var old string
	if e = d.QueryRow("SELECT v FROM legacy").Scan(&old); e != nil || old != "keep" {
		t.Fatal(e, old)
	}
	coupon, n, m, e := d.CouponUsage(ctx, "SAVE", "owner")
	if e != nil || coupon == nil || coupon.Value.String() != "1200" || n != 0 || m != 0 {
		t.Fatal(coupon, n, m, e)
	}
}
