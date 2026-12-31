package geostore_test

import (
	"carvanak/internal/platform/geostore"
	"carvanak/internal/shared/geography"
	"database/sql"
	"testing"

	_ "modernc.org/sqlite"
)

// A directory can be used without creating a shop, customer or address schema.
func TestIndependentDirectory(t *testing.T) {
	db, e := sql.Open("sqlite", ":memory:")
	if e != nil {
		t.Fatal(e)
	}
	defer db.Close()
	tx, e := db.Begin()
	if e != nil {
		t.Fatal(e)
	}
	defer tx.Rollback()
	for _, table := range []string{geostore.Country, geostore.Province, geostore.City} {
		if _, e = tx.Exec("CREATE TABLE " + table + "(id TEXT PRIMARY KEY,data TEXT NOT NULL)"); e != nil {
			t.Fatal(e)
		}
	}
	type row = map[string]any
	service := geography.Service[row]{Store: geostore.Store[row]{Context: t.Context(), Tx: tx, InUse: func(string) (bool, error) { return false, nil }}}
	create := func(kind string, r row) string {
		out, e := service.Change(kind, "Create", "", r)
		if e != nil {
			t.Fatal(e)
		}
		return out["id"].(string)
	}
	country := create("Country", row{"name": "Iran", "isoCode": "IR"})
	province := create("Province", row{"name": "Tehran", "countryId": country})
	city := create("City", row{"name": "Rey", "countryId": country, "provinceId": province})
	if _, e = service.Change("City", "Update", city, row{"name": "x", "provinceId": country}); e == nil {
		t.Fatal("changed parent")
	}
	if _, e = service.Change("Country", "Delete", country, nil); e == nil {
		t.Fatal("deleted non-empty country")
	}
	if _, e = service.Change("City", "Update", city, row{"name": "Ray"}); e != nil {
		t.Fatal(e)
	}
	cities, e := service.Rows("City", "ByProvince", province)
	if e != nil || len(cities) != 1 || cities[0]["id"] != city || cities[0]["name"] != "Ray" {
		t.Fatal(cities, e)
	}
	for _, item := range [][2]string{{"City", city}, {"Province", province}, {"Country", country}} {
		if _, e = service.Change(item[0], "Delete", item[1], nil); e != nil {
			t.Fatal(e)
		}
	}
	if e = tx.Commit(); e != nil {
		t.Fatal(e)
	}
}
