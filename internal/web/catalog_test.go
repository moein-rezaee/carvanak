package web

import (
	"carvanak/internal/catalog"
	"carvanak/internal/platform/sqlite"
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"reflect"
	"strings"
	"sync/atomic"
	"testing"
	"time"
)

func TestCatalogRoutes(t *testing.T) {
	db, e := sqlite.Open(filepath.Join(t.TempDir(), "routes.db"))
	if e != nil {
		t.Fatal(e)
	}
	defer db.Close()
	err := db.Save(t.Context(), catalog.Product{Name: "کتاب", Items: []catalog.Item{{Stock: 10, Price: 150}}})
	if err != nil {
		t.Fatal(err)
	}
	marketFixtureIDs(t, db)
	s, e := db.Snapshot(t.Context())
	if e != nil {
		t.Fatal(e)
	}
	ids := map[string]string{"Unit": s.Units[0].Id, "Stock": s.Stocks[0].Id, "Currency": s.Currencies[0].Id, "SaleType": s.SaleTypes[0].Id, "Product": s.Items[0].Id, "Item": s.Items[0].Id, "Price": s.Prices[0].Id}
	input := map[string]string{"Item": `{"title":"t","code":"a","type":1,"isActive":true,"isSellable":true}`, "Price": fmt.Sprintf(`{"itemId":%q,"unitId":%q,"saleTypeId":%q,"currencyId":%q,"fee":150}`, ids["Item"], ids["Unit"], ids["SaleType"], ids["Currency"])}
	var who string
	h := catalogHTTP(catalog.Service{Store: db}, func(r *http.Request) (catalogPrincipal, bool) {
		return catalogPrincipal{Scopes: []string{who}}, who != ""
	})
	call := func(method, path, data string) *httptest.ResponseRecorder {
		r := httptest.NewRequest(method, path, strings.NewReader(data))
		r.Header.Set("Content-Type", "application/json")
		w := httptest.NewRecorder()
		h(w, r)
		return w
	}
	var track string
	if len(catalogRoutes) != 45 {
		t.Fatal("route count")
	}
	for _, route := range catalogRoutes {
		t.Run(route.Method+route.Path, func(t *testing.T) {
			kind := strings.Split(route.Path, "/")[3]
			path := strings.NewReplacer("{id}", ids[kind], "{sku}", "1", "{code}", "1", "{trackId}", track).Replace(route.Path)
			found, ok := routeFor(route.Method, path)
			if !ok || found != route {
				t.Fatal(path, found)
			}
			data := input[kind]
			if data == "" {
				data = `{"title":"first","market":1,"code":8}`
			}
			status := 200
			switch {
			case strings.HasSuffix(path, "ValidateBatch"):
				data = `["کتاب","invalid"]`
			case strings.HasSuffix(path, "ResolveBatch") || strings.HasSuffix(path, "CheckAvailabilityBatch") || strings.HasSuffix(path, "CheckoutValidate"):
				data = fmt.Sprintf(`{"items":[{"itemId":"%s","saleTypeId":"%s","requestedQty":1,"quantity":1}]}`, ids["Item"], ids["SaleType"])
			case route.Method != "GET":
				status = 204
				if route.Method == "POST" {
					status = 201
				}

			}
			who = ""
			if route.Permission != "" {
				if got := call(route.Method, path, data).Code; got != 401 {
					t.Fatal("anonymous", got)
				}
				who = "unrelated"
				if got := call(route.Method, path, data).Code; got != 403 {
					t.Fatal("wrong permission", got)
				}
				for _, scope := range []string{"catalog.validate", "catalog.read"} {
					who = scope
					if !route.Read && call(route.Method, path, data).Code != 403 {
						t.Fatal(scope)
					}
					if route.Read && call(route.Method, path, data).Code != status {
						t.Fatal(scope)
					}
				}
				who = "catalog.write"
			}
			w := call(route.Method, path, data)
			if strings.Contains(path, "/Download/") {
				for i := 0; i < 100 && w.Code == 409; i++ {
					time.Sleep(time.Millisecond * 5)
					w = call(route.Method, path, data)
				}
				statusResponse := call("GET", "/v1/api/Product/WithoutImageExcel?TRACKID="+strings.ToUpper(track), "")
				var result catalog.Report
				if json.Unmarshal(statusResponse.Body.Bytes(), &result) != nil || result.URL == nil || *result.URL != "http://example.com/v1/api/Product/WithoutImageExcel/Download/"+track {
					t.Fatal(statusResponse.Body.String())
				}
				if !strings.Contains(w.Body.String(), "ProductsWithoutImage") {
					t.Fatal(w.Body.String())
				}
			}
			if w.Code != status {
				t.Fatalf("%s expected %d got %d %s", path, status, w.Code, w.Body.String())
			}
			if strings.HasSuffix(path, "WithoutImageExcel") {
				var v catalog.Report
				if json.Unmarshal(w.Body.Bytes(), &v) != nil || v.TrackID == "" {
					t.Fatal("missing track id")
				}
				track = v.TrackID
			}
			if status == 201 {
				var a struct{ Id string }
				if json.Unmarshal(w.Body.Bytes(), &a) != nil || a.Id == "" {
					t.Fatal("missing id")
				}
				ids[kind] = a.Id
			}

			if status == 204 {
				got := call("GET", path, "")
				if route.Method == "DELETE" && got.Code != 404 || route.Method == "PUT" && got.Code != 200 {
					t.Fatal("write did not persist")
				}
			}
		})
	}
	who = "catalog.write"
	for _, path := range []string{"Product?pageNumber=0", "Product?pageSize=101", "Product?minPrice=2&maxPrice=1", "Item/Paged?sortBy=unknown", "Price/Paged?itemId=bad"} {
		if call("GET", "/v1/api/"+path, "").Code != 400 {
			t.Fatal(path)
		}
	}
	if call("GET", "/v1/api/Product/WithoutImageExcel/Download/unknown", "").Code != 404 {
		t.Fatal("missing download")
	}
}

func TestCatalogMediaAndBinding(t *testing.T) {
	db, e := sqlite.Open(filepath.Join(t.TempDir(), "shop.db"))
	if e != nil {
		t.Fatal(e)
	}
	defer db.Close()
	if e = db.Save(t.Context(), catalog.Product{Name: "کتاب", Items: []catalog.Item{{Stock: 10, Price: 150}, {Stock: 11, Price: 180, Color: "red"}}}); e != nil {
		t.Fatal(e)
	}
	source := new(recordImages)
	h := catalogHTTP(catalog.Service{Store: db, Media: catalog.NewMedia(source)}, func(*http.Request) (catalogPrincipal, bool) { return catalogPrincipal{Role: "SuperAdmin"}, true })
	call := func(path, data string, status int) string {
		method := "GET"
		if data != "" {
			method = "POST"
		}
		r := httptest.NewRequest(method, "/v1/api/"+path, strings.NewReader(data))
		r.Header.Set("Content-Type", "application/json")
		w := httptest.NewRecorder()
		h(w, r)
		if w.Code != status {
			t.Fatalf("%s %d %s", path, w.Code, w.Body.String())
		}
		return w.Body.String()
	}
	call("products/1/verify", "", 200)
	if source.calls.Load() != 0 {
		t.Fatal("verify fetched images")
	}
	body := call("Product?PAGESIZE=1&IncludeInactive=False", "", 200)
	if source.calls.Load() != 1 || !strings.Contains(body, "cover.webp?media-v=2") {
		t.Fatal(body)
	}
	var list struct{ Items []catalog.ProductDTO }
	if json.Unmarshal([]byte(body), &list) != nil || len(list.Items) != 1 {
		t.Fatal(body)
	}
	v := list.Items[0]
	if call("Product/ByCode/"+v.Code, "", 200) != call("Product/"+v.Id, "", 200) {
		t.Fatal("detail mismatch")
	}
	call("Product?IncludeInactive=1", "", 400)
	call("Product/ByCode/1?applyCurrentFiscalYear=bad", "", 400)
	call("Item/"+v.Id+"?sortBy=bad", "", 200)
	if got := call("Item/ValidateBatch", `[null,""]`, 200); strings.TrimSpace(got) != `[{"itemId":null,"exists":false,"title":null},{"itemId":"","exists":false,"title":null}]` {
		t.Fatal(got)
	}
}

type recordImages struct{ calls atomic.Int32 }

func (s *recordImages) List(context.Context, string) ([]string, error) {
	s.calls.Add(1)
	return []string{"cover.webp"}, nil
}

func TestReferenceHTTPFailures(t *testing.T) {
	raw, e := os.ReadFile("testdata/errors.json")
	if e != nil {
		t.Fatal(e)
	}
	var cases []struct {
		Scope  *string
		Path   string
		Status int
		Body   map[string]any
	}
	if e = json.Unmarshal(raw, &cases); e != nil || len(cases) != 11 {
		t.Fatal(e, len(cases))
	}
	db, e := sqlite.Open(filepath.Join(t.TempDir(), "empty.db"))
	if e != nil {
		t.Fatal(e)
	}
	defer db.Close()
	for _, v := range cases {
		t.Run(v.Path, func(t *testing.T) {
			h := catalogHTTP(catalog.Service{Store: db}, func(*http.Request) (catalogPrincipal, bool) {
				if v.Scope == nil {
					return catalogPrincipal{}, false
				}
				return catalogPrincipal{Scopes: []string{*v.Scope}}, true
			})
			w := httptest.NewRecorder()
			h(w, httptest.NewRequest("GET", "/v1/api/"+v.Path, nil))
			var body map[string]any
			if w.Body.Len() > 0 {
				if e := json.Unmarshal(w.Body.Bytes(), &body); e != nil {
					t.Fatal(e)
				}
				delete(body, "traceId")
			}
			if w.Code != v.Status || !reflect.DeepEqual(body, v.Body) {
				t.Fatalf("%d %v want %d %v", w.Code, body, v.Status, v.Body)
			}
		})
	}
}

func TestNativeListingGuards(t *testing.T) {
	d := customerDB(t)
	ctx := t.Context()
	snap, err := d.Snapshot(ctx)
	if err != nil {
		t.Fatal(err)
	}
	item := catalog.ItemWrite{ItemDTO: catalog.ItemDTO{Code: "local-42", Title: "چراغ", Type: 1, IsActive: true, IsSellable: true}}
	id, err := d.WriteItem(ctx, "", &item)
	if err != nil {
		t.Fatal(err)
	}
	if _, err = d.WriteItem(ctx, "", &item); err != catalog.InUse {
		t.Fatal("duplicate SKU", err)
	}
	price := catalog.PriceWrite{ItemId: id, SaleTypeId: snap.SaleTypes[0].Id, UnitId: snap.Units[0].Id, CurrencyId: snap.Currencies[0].Id, PriceDTO: catalog.PriceDTO{Fee: catalog.Num(450)}}
	pid, err := d.WritePrice(ctx, "", &price)
	if err != nil {
		t.Fatal(err)
	}
	if _, err = d.WritePrice(ctx, pid, nil); err != catalog.InUse {
		t.Fatal("active primary price", err)
	}
	if _, err = d.WriteItem(ctx, id, nil); err != catalog.InUse {
		t.Fatal("priced item", err)
	}
	price.CurrencyId = "missing"
	price.Fee = catalog.Num(990)
	if _, err = d.WritePrice(ctx, pid, &price); err != catalog.Invalid {
		t.Fatal(err)
	}
	snap, err = d.Snapshot(ctx)
	if err != nil || len(snap.Items) != 1 || snap.Items[0].NativePrice != 450 {
		t.Fatal("failed update leaked", err)
	}
	item.IsSellable = false
	if _, err = d.WriteItem(ctx, id, &item); err != nil {
		t.Fatal(err)
	}
	if _, err = d.WritePrice(ctx, pid, nil); err != nil {
		t.Fatal(err)
	}
	if _, err = d.WriteItem(ctx, id, nil); err != nil {
		t.Fatal(err)
	}
	var left int
	if err = d.QueryRow("SELECT count(*) FROM catalog_products").Scan(&left); err != nil || left != 0 {
		t.Fatal(left, err)
	}
}
