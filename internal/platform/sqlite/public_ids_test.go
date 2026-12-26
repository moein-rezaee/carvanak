package sqlite

import (
	"database/sql"
	"github.com/google/uuid"
	"path/filepath"
	"testing"
)

func TestBusinessIDUpgradeRollbackAndReopen(t *testing.T) {
	path := filepath.Join(t.TempDir(), "copy.db")
	db, e := sql.Open("sqlite", path)
	if e != nil {
		t.Fatal(e)
	}
	defer db.Close()
	exec := func(q string) {
		t.Helper()
		if _, e := db.Exec(q); e != nil {
			t.Fatal(e)
		}
	}
	exec(`CREATE TABLE catalog_products(id INTEGER PRIMARY KEY,name TEXT NOT NULL);
 CREATE TABLE catalog_items(id INTEGER PRIMARY KEY,product INTEGER NOT NULL REFERENCES catalog_products(id),color TEXT,size TEXT,price INTEGER,stock INTEGER);
 INSERT INTO catalog_products VALUES(7,'bag'); INSERT INTO catalog_items VALUES(9,7,'red','L',100,3);` + catalogV2 + taxonomySchema + basketSchema + orderSchema + invoiceSchema + integrationSchema + `
 INSERT INTO catalog_terms VALUES(11,'category',null,'Bag','bag',0,'','','','[]',1);
 INSERT INTO basket_baskets VALUES('basket','buyer',1,1,7,'{"lines":[{"itemId":"10000000-0000-4000-8000-000000000009","priceId":"20000000-0000-4000-8000-000000000009"}],"note":"10000000-0000-4000-8000-000000000009"}');
 INSERT INTO order_orders(id,customer,status,document) VALUES('order','buyer',1,'{"items":[{"itemId":"10000000-0000-4000-8000-000000000009","amount":98765.4321}]}');
 INSERT INTO invoice_invoices(id,customer,order_id,paid_by,document) SELECT 'invoice','buyer',id,'bank-reference',document FROM order_orders;
 INSERT INTO integration_feed(resource,entity,deleted) VALUES('orders','order',0),('products','7',0);
 CREATE TRIGGER interrupt BEFORE UPDATE ON basket_baskets BEGIN SELECT raise(abort,'interrupted');END;
 PRAGMA user_version=16;`)
	if e = migrate(db); e == nil {
		t.Fatal("expected rollback")
	}
	var v int
	if e = db.QueryRow("PRAGMA user_version").Scan(&v); e != nil || v != 16 {
		t.Fatal(v, e)
	}
	exec("DROP TRIGGER interrupt")
	if e = db.Close(); e != nil {
		t.Fatal(e)
	}
	var original [4]string
	for n := 0; n < 2; n++ {
		d, e := Open(path)
		if e != nil {
			t.Fatal(e)
		}
		var ids [4]string
		e = d.QueryRow(`SELECT p.business_id,t.business_id,i.public_id,r.id FROM catalog_products p JOIN catalog_items i ON i.product=p.id JOIN catalog_prices r ON r.item_id=i.id CROSS JOIN catalog_terms t JOIN basket_baskets b ON json_extract(b.document,'$.lines[0].itemId')=i.public_id AND json_extract(b.document,'$.lines[0].priceId')=r.id WHERE p.id=7 AND t.id=11 AND i.sku='9' AND r.is_native=1 AND b.version=7 AND json_extract(b.document,'$.note')='10000000-0000-4000-8000-000000000009'`).Scan(&ids[0], &ids[1], &ids[2], &ids[3])
		if e != nil {
			t.Fatal(e)
		}
		for _, id := range ids {
			u, e := uuid.Parse(id)
			if e != nil || u.Version() != 4 {
				t.Fatal(id, e)
			}
		}
		var count int
		if e = d.QueryRow(`SELECT count(*) FROM order_orders o JOIN invoice_invoices i ON i.order_id=o.id JOIN integration_feed f ON f.entity=o.id WHERE f.seq>(SELECT floor FROM integration_store) AND i.paid_by='bank-reference' AND json_extract(o.document,'$.items[0].itemId')=? AND json_extract(i.document,'$.items[0].itemId')=? AND json_extract(i.document,'$.items[0].amount')=98765.4321`, ids[2], ids[2]).Scan(&count); e != nil || count != 1 {
			t.Fatal("financial links", count, e)
		}
		if n == 1 && ids != original {
			t.Fatal("changed on restart")
		}
		original = ids
		if id, e := d.GroupID(t.Context(), ids[0]); e != nil || id != 7 {
			t.Fatal(id, e)
		}
		if _, _, err := d.Changes(t.Context(), []string{"products"}, 2, 2); err == nil {
			t.Fatal("old cursor accepted")
		}
		if _, err := d.Exec("UPDATE catalog_products SET public_key=NULL WHERE id=7"); err == nil {
			t.Fatal("public ID removed")
		}
		if _, e = d.Resource(t.Context(), "products", "7"); e == nil {
			t.Fatal("legacy alias")
		}
		if _, e = d.Resource(t.Context(), "products", ids[0]); e != nil {
			t.Fatal(e)
		}
		if e = d.QueryRow("SELECT count(*) FROM catalog_retired_ids WHERE fresh IN (?,?)", ids[2], ids[3]).Scan(&v); e != nil || v != 2 {
			t.Fatal(v, e)
		}
		d.Close()
	}
}

func TestPublicOwnersStableAcrossSessions(t *testing.T) {
	path := filepath.Join(t.TempDir(), "users.db")
	const phone = "09121111111"
	var first string
	for n := 0; n < 2; n++ {
		d, e := Open(path)
		if e != nil {
			t.Fatal(e)
		}
		ids, e := d.PublicUsers(t.Context(), []string{phone, "09120000000", phone})
		if e != nil || len(ids) != 2 || ids[phone] == ids["09120000000"] || uuid.Validate(ids[phone]) != nil {
			t.Fatal(e, ids)
		}
		if n == 1 && ids[phone] != first {
			t.Fatal("owner changed")
		}
		first = ids[phone]
		if who, err := d.UserSubject(t.Context(), first); err != nil || who != phone {
			t.Fatal(who, err)
		}
		d.Close()
	}
}
