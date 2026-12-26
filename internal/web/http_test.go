package web

import (
	"carvanak/internal/catalog"
	"carvanak/internal/customer"
	"carvanak/internal/identity"
	"carvanak/internal/platform/sqlite"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"testing"
)

func TestLifecycle(t *testing.T) {
	path := filepath.Join(t.TempDir(), "test.db")
	db, e := sqlite.Open(path)
	if e != nil {
		t.Fatal(e)
	}
	handler := func() http.Handler {
		return New(identity.Service{Store: db}, catalog.Service{Store: db, Media: catalog.NewMedia(new(recordImages))}, "test-key", false, customer.Service{Store: db}, nil)
	}
	server := handler()
	var cookie *http.Cookie
	call := func(path, body string, status int) *httptest.ResponseRecorder {
		t.Helper()
		method := "GET"
		if body != "" {
			method = "POST"
		}
		r := httptest.NewRequest(method, path, strings.NewReader(body))
		r.Header.Set("X-Carvanak", "1")
		r.Header.Set("Content-Type", "application/json")
		if cookie != nil {
			r.AddCookie(cookie)
		}
		w := httptest.NewRecorder()
		server.ServeHTTP(w, r)
		if w.Code != status {
			t.Fatalf("%s got %d expected %d", path, w.Code, status)
		}
		return w
	}
	call("/", "", 303)
	call("/setup", "", 200)
	call("/assets/admin.js", "", 200)
	setup := `{"Code":"test-key","Name":"فروشگاه","Lang":"fa","Unit":"IRT","Email":"test@example.org","Password":"long-passphrase","Kind":"physical"}`
	call("/setup", strings.Replace(setup, "test-key", "bad", 1), 403)
	cookie = call("/setup", setup, 204).Result().Cookies()[0]
	call("/setup", setup, 403)
	call("/api/v1/products", `{"Name":"پیراهن","Items":[{"Color":"آبی","Size":"M","Price":12500,"Stock":0},{"Color":"آبی","Size":"L","Price":15000,"Stock":3}]}`, 201)
	call("/api/v1/products", `{"Name":"bad","Items":[{"Size":"M","Price":100},{"Size":"M","Price":100}]}`, 400)
	db.Close()
	db, e = sqlite.Open(path)
	if e != nil {
		t.Fatal(e)
	}
	defer db.Close()
	server = handler()
	w := call("/", "", 200)
	for _, v := range []string{"پیراهن", "ناموجود", "1250", "1500", "/media/product/", "/cover.webp?media-v=2"} {
		if !strings.Contains(w.Body.String(), v) {
			t.Fatal(w.Body.String())
		}
	}
	if !strings.Contains(call("/admin", "", 200).Body.String(), `data-mode="admin"`) {
		t.Fatal("lost session")
	}
	call("/logout", "{}", 204)
	call("/api/v1/products", "{}", 401)
	call("/login", `{"Email":"test@example.org","Password":"long-passphrase"}`, 204)
}
func TestVariantRevision(t *testing.T) {
	db, e := sqlite.Open(filepath.Join(t.TempDir(), "editor.db"))
	if e != nil {
		t.Fatal(e)
	}
	defer db.Close()
	c := t.Context()
	if e = db.Save(c, catalog.Product{Name: "کیف", Items: []catalog.Item{{Stock: 5, Price: 1000}}}); e != nil {
		t.Fatal(e)
	}
	s, e := db.Snapshot(c)
	if e != nil {
		t.Fatal(e)
	}
	h := variants(catalog.Service{Store: db}, func(*http.Request) (catalogPrincipal, bool) { return catalogPrincipal{Role: "SuperAdmin"}, true })
	update := func(data string) int {
		r := httptest.NewRequest("PUT", "/api/v1/catalog/variants/"+s.Items[0].Id, strings.NewReader(data))
		r.SetPathValue("id", s.Items[0].Id)
		r.Header.Set("X-Carvanak", "1")
		r.Header.Set("Content-Type", "application/json")
		w := httptest.NewRecorder()
		h(w, r)
		return w.Code
	}
	body := `{"Code":"NEW-42","Revision":1,"Price":5000,"Stock":12,"IsActive":true,"IsSellable":true,"TaxRate":0.1,"primaryUnitId":"00000000-0000-4000-8000-000000000001"}`
	if update(body) != 204 || update(body) != 409 {
		t.Fatal("stale edit accepted or first update failed")
	}
	after, e := db.Snapshot(c)
	if e != nil {
		t.Fatal(e)
	}
	if after.Items[0].Revision != 2 || after.Items[0].NativePrice != 5000 || after.Product("NEW-42", true) == nil {
		t.Fatal(after)
	}
	result, e := after.Checkout([]catalog.RequestLine{{ItemId: s.Items[0].Id, RequestedQty: 2, SaleTypeId: s.SaleTypes[0].Id}})
	if e != nil || !result.IsValid || result.Items[0].TotalPrice.String() != "11000" {
		t.Fatal(e, result)
	}
}
