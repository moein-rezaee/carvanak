package sqlite

import (
	"carvanak/internal/ratings"
	"context"
	"path/filepath"
	"strings"
	"testing"
)

func TestModuleStorageCycle(t *testing.T) {
	path := filepath.Join(t.TempDir(), "shop.db")
	open := func(active bool) DB {
		t.Helper()
		d, e := OpenEnabled(path, func(id string) bool { return active || id == "identity" })
		if e != nil {
			t.Fatal(e)
		}
		t.Cleanup(func() { d.Close() })
		return d
	}
	tables := strings.Fields("customer_customers catalog_items media_files integration_feed order_orders invoice_invoices payment_payments referral_types basket_baskets notification_subscriptions ticketing_tickets licensing_licenses discount_coupons theme_state content_entries navigation_items wishlist_items reviews_entries ratings_votes")
	check := func(d DB, want int) {
		t.Helper()
		for _, name := range tables {
			var n int
			if e := d.QueryRow("SELECT count(*) FROM sqlite_schema WHERE name=?", name).Scan(&n); e != nil || n != want {
				t.Fatalf("%s count=%d %v", name, n, e)
			}
		}
	}
	d := open(false)
	check(d, 0)
	d.Close()
	d = open(true)
	check(d, 1)
	c := context.Background()
	if _, e := d.Favorite(c, "u", "sku", true); e != nil {
		t.Fatal(e)
	}
	target := ratings.Target{Kind: "product", Key: "sku"}
	if e := d.Rate(c, target, "u", 4); e != nil {
		t.Fatal(e)
	}
	if _, e := d.Exec("INSERT INTO options_shop VALUES(1,'sample','fa','IRT','physical')"); e != nil {
		t.Fatal(e)
	}
	d.Close()
	d = open(false)
	check(d, 1)
	d.Close()
	d = open(true)
	check(d, 1)
	if s, e := d.Shop(c); e != nil || s.Name != "sample" {
		t.Fatal(s, e)
	}
	if a, e := d.Favorites(c, "u"); e != nil || len(a) != 1 || a[0] != "sku" {
		t.Fatal(a, e)
	}
	if v, e := d.Score(c, target, "u"); e != nil || v.Mine == nil || v.Mine.Stars != 4 {
		t.Fatal(v, e)
	}
	var version, broken int
	if e := d.QueryRow("SELECT user_version,(SELECT count(*) FROM pragma_foreign_key_check) FROM pragma_user_version").Scan(&version, &broken); e != nil || version != 24 || broken != 0 {
		t.Fatal(version, broken, e)
	}
}
func TestPaymentDisableGuard(t *testing.T) {
	path := filepath.Join(t.TempDir(), "shop.db")
	d, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	if _, e = d.Exec("INSERT INTO payment_payments(id,user_id,purpose,reference,provider,status,created,updated,done,version,document) VALUES('id','u',1,'ref',1,1,1,1,0,1,'{}')"); e != nil {
		t.Fatal(e)
	}
	d.Close()
	for _, state := range []int{1, 2, 3} {
		d, e = Open(path)
		if e != nil {
			t.Fatal(e)
		}
		if _, e = d.Exec("UPDATE payment_payments SET status=?", state); e != nil {
			t.Fatal(e)
		}
		d.Close()
		if _, e = OpenEnabled(path, func(id string) bool { return id != "payment" }); e == nil || !strings.Contains(e.Error(), "unsettled") {
			t.Fatal(e)
		}
	}
	d, e = Open(path)
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	var n int
	if e = d.QueryRow("SELECT count(*) FROM payment_payments").Scan(&n); e != nil || n != 1 {
		t.Fatal(n, e)
	}
}

func TestBasketDisableGuard(t *testing.T) {
	path := filepath.Join(t.TempDir(), "shop.db")
	d, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	if _, e = d.Exec("INSERT INTO basket_baskets(id,user_id,status,updated,version,document) VALUES('id','u',2,1,1,'{}')"); e != nil {
		t.Fatal(e)
	}
	d.Close()
	if _, e = OpenEnabled(path, func(id string) bool { return id != "basket" }); e == nil || !strings.Contains(e.Error(), "during checkout") {
		t.Fatal(e)
	}
	d, e = Open(path)
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	var status int
	if e = d.QueryRow("SELECT status FROM basket_baskets").Scan(&status); e != nil || status != 2 {
		t.Fatal(status, e)
	}
}

func TestExistingTaxonomyActivation(t *testing.T) {
	path := filepath.Join(t.TempDir(), "partial.db")
	d, e := OpenEnabled(path, func(id string) bool { return id == "identity" })
	if e != nil {
		t.Fatal(e)
	}
	if _, e = d.Exec(taxonomySchema + `INSERT INTO catalog_terms(kind,name,slug,position,image,icon,type,options,revision) VALUES('brand','sample','sample',0,'','','','[]',1);PRAGMA user_version=24;`); e != nil {
		t.Fatal(e)
	}
	tx, e := d.Begin()
	if e != nil {
		t.Fatal(e)
	}
	if e = migratePublicIDs(tx); e != nil {
		t.Fatal(e)
	}
	if _, e = tx.Exec("PRAGMA user_version=24"); e != nil {
		t.Fatal(e)
	}
	if e = tx.Commit(); e != nil {
		t.Fatal(e)
	}
	var original string
	if e = d.QueryRow("SELECT business_id FROM catalog_terms").Scan(&original); e != nil {
		t.Fatal(e)
	}
	d.Close()
	for range 2 {
		d, e = Open(path)
		if e != nil {
			t.Fatal(e)
		}
		var id string
		if e = d.QueryRow("SELECT business_id FROM catalog_terms WHERE slug='sample'").Scan(&id); e != nil || id != original {
			t.Fatal(id, e)
		}
		if _, e = d.Snapshot(t.Context()); e != nil {
			t.Fatal(e)
		}
		d.Close()
	}
}
