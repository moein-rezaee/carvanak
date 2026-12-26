package web

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"reflect"
	"strings"
	"testing"
	"time"

	"carvanak/internal/catalog"
	"carvanak/internal/platform/sqlite"
	"github.com/google/uuid"
)

type successCase struct {
	Path, Method, Mime, Location, Disposition, XML string
	Data                                           json.RawMessage
	Body                                           any
	Status                                         int
}

func successStore(t *testing.T) sqlite.DB {
	t.Helper()
	db, err := sqlite.Open(filepath.Join(t.TempDir(), "catalog.db"))
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { db.Close() })
	for _, p := range []catalog.Product{{Name: "دفتر", Items: []catalog.Item{{Stock: 12, Price: 150}}}, {Name: "کتاب", Items: []catalog.Item{{Stock: 2, Price: 310}}},
		{Name: "پنهان", Items: []catalog.Item{{Stock: 8, Price: 310}}},
		{Name: "مداد", Items: []catalog.Item{{Stock: 0, Price: 100}}},
	} {
		if err = db.Save(t.Context(), p); err != nil {
			t.Fatal(err)
		}
	}
	marketFixtureIDs(t, db)
	_, err = db.Exec(`UPDATE catalog_items SET details='{"barcode":"001","taxRate":0.1,"weight":1.25,"brokerSellable":true}' WHERE id=1;
 UPDATE catalog_items SET details='{"volume":2.5,"consumerFee":450,"dutyRate":3,"isTaxExempt":true,"saleGroupId":"G","codingGroupId":"C","purchaseGroupId":"P"}' WHERE id=2;
 UPDATE catalog_items SET details='{"isActive":false}' WHERE id=3;
 DELETE FROM catalog_prices WHERE item_id=4;
 INSERT INTO catalog_prices(id,item_id,sale_type,unit,currency,fee,details)
 SELECT '20000000-0000-4000-8000-000000000005',item_id,sale_type,unit,currency,'179.75',
 '{"tracingId":"T","customerCategoryId":"retail","canChangeInvoiceFee":true,"canChangeInvoiceDiscount":true,"upperMargin":15,"lowerMargin":1,"additionRate":0.25}' FROM catalog_prices WHERE item_id=1;
 INSERT INTO catalog_media(code,url) VALUES('1','/media/front.webp')`)
	if err != nil {
		t.Fatal(err)
	}
	return db
}

// Keep one database and one job registry across the entire reference session.
func TestCatalogSuccess(t *testing.T) {
	raw, err := os.ReadFile("testdata/success.json")
	if err != nil {
		t.Fatal(err)
	}
	var cases []successCase
	if err = json.Unmarshal(raw, &cases); err != nil || len(cases) != 120 {
		t.Fatal(err, len(cases))
	}
	db := successStore(t)
	h := catalogHTTP(catalog.Service{Store: db}, func(*http.Request) (catalogPrincipal, bool) {
		return catalogPrincipal{Scopes: []string{"catalog.write"}}, true
	})
	covered := map[catalogRoute]bool{}
	var created, original, track, requested string
	var completed time.Time
	for i, v := range cases {
		t.Run(fmt.Sprintf("%02d_%s_%s", i, v.Method, v.Path), func(t *testing.T) {
			path := "/v1/api/" + strings.NewReplacer("{created}", created, "{track}", track).Replace(v.Path)
			route, ok := routeFor(v.Method, strings.Split(path, "?")[0])
			if !ok {
				t.Fatal(path)
			}
			covered[route] = true
			var w *httptest.ResponseRecorder
			var got any
			deadline := time.Now().Add(3 * time.Second)
			for {
				data := v.Data
				if string(data) == "null" {
					data = nil
				}
				r := httptest.NewRequest(v.Method, path, bytes.NewReader(data))
				if len(data) > 0 {
					r.Header.Set("Content-Type", "application/json; charset=utf-8")
				}
				w = httptest.NewRecorder()
				h(w, r)
				if w.Code != v.Status {
					t.Fatalf("status %d want %d: %s", w.Code, v.Status, w.Body.String())
				}
				if w.Code == 204 || v.XML != "" {
					break
				}
				got = nil
				if err := json.Unmarshal(w.Body.Bytes(), &got); err != nil {
					t.Fatal(err)
				}
				if !strings.Contains(v.Path, "?trackId=") || got.(map[string]any)["status"] != "pending" {
					break
				}
				if time.Now().After(deadline) {
					t.Fatal("report timeout")
				}
				time.Sleep(time.Millisecond)
			}
			if mime := w.Header().Get("Content-Type"); mime != v.Mime {
				t.Errorf("mime %q want %q", mime, v.Mime)
			}
			if v.Status == 204 && w.Body.Len() != 0 {
				t.Error("nonempty 204")
			}
			if v.Status == 201 {
				created = got.(map[string]any)["id"].(string)
				original = v.Body.(map[string]any)["id"].(string)
				if uuid.Validate(created) != nil {
					t.Fatal("invalid created ID")
				}
			}
			if v.Status == 201 || strings.Contains(v.Path, "{created}") && v.Method == "GET" {
				obj := got.(map[string]any)
				if obj["id"] != created {
					t.Fatal("unstable ID")
				}
				obj["id"] = original
			}
			location := v.Location
			if location != "" {
				location = strings.TrimSuffix(location, original) + created
			}
			if w.Header().Get("Location") != location {
				t.Errorf("location %q want %q", w.Header().Get("Location"), location)
			}
			if v.XML != "" {
				if w.Body.String() != v.XML {
					t.Errorf("spreadsheet differs: %s", w.Body.String())
				}
				stamp := completed.UTC().Format("20060102150405")
				disp := w.Header().Get("Content-Disposition")
				if !strings.Contains(disp, stamp) || strings.ReplaceAll(disp, stamp, "{date}") != v.Disposition {
					t.Errorf("disposition %q", disp)
				}
				return
			}
			if strings.HasPrefix(v.Path, "Product/WithoutImageExcel") {
				obj := got.(map[string]any)
				ref := v.Body.(map[string]any)
				if track == "" {
					track = obj["trackId"].(string)
					requested = obj["requestedAtUtc"].(string)
				}
				if len(track) != 32 || uuid.Validate(track) != nil || track != obj["trackId"] || requested != obj["requestedAtUtc"] {
					t.Fatal("unstable report metadata")
				}
				for _, key := range []string{"requestedAtUtc", "completedAtUtc"} {
					if stamp, ok := obj[key].(string); ok {
						parsed, err := time.Parse(time.RFC3339Nano, stamp)
						if err != nil || parsed.UTC().Format("2006-01-02T15:04:05.9999999-07:00") != stamp {
							t.Fatalf("invalid DateTimeOffset %s", stamp)
						}
					}
				}
				start, err := time.Parse(time.RFC3339Nano, requested)
				if err != nil {
					t.Fatal(err)
				}
				obj["requestedAtUtc"] = ref["requestedAtUtc"]
				obj["trackId"] = ref["trackId"]
				if obj["completedAtUtc"] != nil {
					completed, err = time.Parse(time.RFC3339Nano, obj["completedAtUtc"].(string))
					if err != nil || completed.Before(start) {
						t.Fatal("completion time")
					}
					obj["completedAtUtc"] = ref["completedAtUtc"]
					obj["downloadUrl"] = strings.Replace(obj["downloadUrl"].(string), track, ref["trackId"].(string), 1)
				}
			}
			if !reflect.DeepEqual(got, v.Body) {
				t.Errorf("body %v want %v", got, v.Body)
			}
		})
	}
	for _, route := range catalogRoutes {
		exempt := (strings.HasPrefix(route.Path, "/v1/api/Price/") || strings.HasPrefix(route.Path, "/v1/api/Item/") || route.Path == "/v1/api/Price" || route.Path == "/v1/api/Item") && route.Method != "GET" && !strings.HasSuffix(route.Path, "Batch")
		if covered[route] == exempt {
			t.Errorf("unexpected coverage: %v", route)
		}
	}
	if len(covered) != 39 {
		t.Fatal(len(covered))
	}
}

// Seed the exact identifiers and product codes of the recorded Market dataset.
func marketFixtureIDs(t *testing.T, db sqlite.DB) {
	t.Helper()
	if _, e := db.Exec(`DELETE FROM integration_feed WHERE resource IN ('items','prices'); UPDATE catalog_items SET sku=cast(id AS text),public_id=printf('10000000-0000-4000-8000-%012x',id);
 UPDATE catalog_prices SET id=printf('20000000-0000-4000-8000-%012x',item_id) WHERE is_native=1;`); e != nil {
		t.Fatal(e)
	}
}
