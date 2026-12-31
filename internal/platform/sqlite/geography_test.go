package sqlite

import (
	"carvanak/internal/customer"
	"carvanak/internal/platform/geostore"
	"carvanak/internal/shared/geography"
	"context"
	"os"
	"path/filepath"
	"reflect"
	"testing"
)

type disconnected struct{ customer.Repository }

func (disconnected) Geography() customer.Geography { return nil }

type offlineStore struct{ DB }

func (s offlineStore) CustomerTransaction(ctx context.Context, fn func(customer.Repository) error) error {
	return s.DB.CustomerTransaction(ctx, func(r customer.Repository) error { return fn(disconnected{r}) })
}
func TestGeographyExtraction(t *testing.T) {
	ctx := t.Context()
	open := func(source string) DB {
		path := filepath.Join(t.TempDir(), "shop.db")
		if source != "" {
			data, err := os.ReadFile(source)
			if err != nil {
				t.Fatal(err)
			}
			if err = os.WriteFile(path, data, 0600); err != nil {
				t.Fatal(err)
			}
		}
		d, e := Open(path)
		if e != nil {
			t.Fatal(e)
		}
		t.Cleanup(func() { d.Close() })
		return d
	}
	a, b := open(os.Getenv("CARVANAK_TEST_GEO_BACKUP")), open("")
	const country = "11111111-1111-4111-8111-111111111111"
	const province = "22222222-2222-4222-8222-222222222222"
	const city = "33333333-3333-4333-8333-333333333333"
	const addr = "44444444-4444-4444-8444-444444444444"
	const owner = "55555555-5555-4555-8555-555555555555"
	for table, raw := range map[string]string{
		"customer_countries": `{"id":"` + country + `","name":"Iran","isoCode":"IR"}`,
		"customer_provinces": `{"id":"` + province + `","countryId":"` + country + `","name":"Tehran"}`,
		"customer_cities":    `{"id":"` + city + `","countryId":"` + country + `","provinceId":"` + province + `","name":"Rey"}`,
		"customer_addresses": `{"id":"` + addr + `","customerId":"` + owner + `","cityId":"` + city + `","city":"Rey","address":"Street"}`,
		"customer_customers": `{"id":"` + owner + `"}`,
	} {
		if _, e := a.Exec("INSERT INTO "+table+"(id,data) VALUES(json_extract(?,'$.id'),?)", raw, raw); e != nil {
			t.Fatal(e)
		}
	}
	snapshot := func() []string {
		var result []string
		for _, table := range []string{"customer_countries", "customer_provinces", "customer_cities", "customer_addresses"} {
			rows, e := a.Query("SELECT rowid||id||data FROM " + table + " ORDER BY rowid")
			if e != nil {
				t.Fatal(e)
			}
			for rows.Next() {
				var raw string
				if e = rows.Scan(&raw); e != nil {
					t.Fatal(e)
				}
				result = append(result, raw)
			}
			if e = rows.Err(); e != nil {
				t.Fatal(e)
			}
			rows.Close()
		}
		return result
	}
	before := snapshot()
	tx, e := a.Begin()
	if e != nil {
		t.Fatal(e)
	}
	defer tx.Rollback()
	type row = map[string]any
	g := geography.Service[row]{Store: geostore.Store[row]{Context: ctx, Tx: tx}}
	rows, e := g.Rows("City", "ByProvince", province)
	if e != nil || len(rows) != 1 || rows[0]["id"] != city {
		t.Fatal(rows, e)
	}
	if _, e = g.Change("City", "Update", city, row{"name": "Changed"}); e != nil {
		t.Fatal(e)
	}
	if _, e = g.Change("City", "Create", "", row{"name": "Bad", "provinceId": province, "countryId": owner}); e == nil {
		t.Fatal("mismatched parent accepted")
	}
	if _, e = tx.Exec("DELETE FROM customer_countries WHERE id=?", country); e != nil {
		t.Fatal(e)
	}
	if _, e = g.Change("City", "Create", "", row{"name": "Orphan", "provinceId": province, "countryId": country}); e == nil {
		t.Fatal("orphan province accepted")
	}
	if e = tx.Rollback(); e != nil {
		t.Fatal(e)
	}
	svc := customer.Service{Store: a}
	req := customer.Request{Kind: "City", Action: "Get", ID: city}
	v, e := svc.Execute(ctx, req)
	if e != nil || v.(customer.Row)["province"].(customer.Row)["country"].(customer.Row)["id"] != country {
		t.Fatal(v, e)
	}
	if v, e = (customer.Service{Store: b}).Execute(ctx, req); e != nil || v != nil {
		t.Fatal("cross-shop read", v, e)
	}
	for kind, id := range map[string]string{"Country": country, "Province": province, "City": city} {
		if _, e = svc.Execute(ctx, customer.Request{Kind: kind, Action: "Delete", ID: id}); e == nil {
			t.Fatal("deleted referenced", kind)
		}
	}
	offline := customer.Service{Store: offlineStore{a}}
	if _, e = offline.Execute(ctx, req); e == nil {
		t.Fatal("unavailable directory reported success")
	}
	v, e = offline.Execute(ctx, customer.Request{Kind: "Address", Action: "Get", ID: addr})
	if e != nil {
		t.Fatal(e)
	}
	label := v.(customer.Row)["city"].(customer.Row)
	if label["name"] != "Rey" || label["id"] != city || label["province"] != nil {
		t.Fatal(label)
	}
	if _, e = svc.Execute(ctx, req); e != nil {
		t.Fatal(e)
	}
	if !reflect.DeepEqual(before, snapshot()) {
		t.Fatal("record changed")
	}
	if _, e = offline.Execute(ctx, customer.Request{Kind: "Address", Action: "Create", Input: customer.Row{"customerId": owner, "title": "Home", "address": "Free text"}}); e != nil {
		t.Fatal(e)
	}
}
