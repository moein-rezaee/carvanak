package web

import (
	"carvanak/internal/catalog"
	"carvanak/internal/customer"
	"carvanak/internal/identity"
	"carvanak/internal/platform/sqlite"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"testing"
)

func TestNativeTaxonomy(t *testing.T) {
	d, e := sqlite.Open(filepath.Join(t.TempDir(), "shop.db"))
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	server := New(identity.Service{Store: d}, catalog.Service{Store: d}, "test-key", false, customer.Service{Store: d}, nil)
	var cookie *http.Cookie
	call := func(method, url, payload string, status int) *httptest.ResponseRecorder {
		t.Helper()
		r := httptest.NewRequest(method, url, strings.NewReader(payload))
		if cookie != nil {
			r.AddCookie(cookie)
		}
		if payload != "" {
			r.Header.Set("X-Carvanak", "1")
			r.Header.Set("Content-Type", "application/json")
		}
		w := httptest.NewRecorder()
		server.ServeHTTP(w, r)
		if w.Code != status {
			t.Fatalf("%s %s got %d expected %d: %.300s", method, url, w.Code, status, w.Body.String())
		}
		return w
	}
	const base = "/api/v1/catalog/"
	const terms = base + "terms"
	const group = base + "groups/1"
	call("GET", group, "", 401)
	call("POST", terms, "{}", 401)
	cookie = call("POST", "/setup", `{"Code":"test-key","Name":"فروشگاه","Lang":"fa","Unit":"IRT","Email":"test@example.org","Password":"long-passphrase","Kind":"physical"}`, 204).Result().Cookies()[0]
	call("POST", "/api/v1/products", `{"Name":"پیراهن","Items":[{"Size":"M","Price":100,"Stock":2},{"Size":"L","Price":200,"Stock":3}]}`, 201)
	call("POST", terms, "", 415)
	call("POST", terms, `{"kind":"category","name":"سفر","icon":"../x"}`, 400)
	call("POST", terms, `{"kind":"category","name":"سفر"}`, 201)
	call("POST", terms, `{"kind":"category","name":"لباس","parent":1,"image":"outdoor","icon":"camp"}`, 201)
	call("POST", terms, `{"kind":"brand","name":"آذر"}`, 201)
	call("POST", terms, `{"kind":"attribute","name":"ضد آب","type":"boolean"}`, 201)
	call("PUT", terms+"/1", `{"kind":"category","name":"سفر","parent":2,"revision":1}`, 400)
	call("PUT", terms+"/3", `{"kind":"brand","name":"پارس","revision":1}`, 200)
	call("PUT", terms+"/3", `{"kind":"brand","name":"پارس","revision":1}`, 409)
	call("GET", base+"groups", "", 200)
	call("GET", base+"groups/123", "", 404)
	call("PUT", group, `{"categories":[2],"primary":2,"brand":3,"values":{"4":"true"}}`, 204)
	call("PUT", group, `{"categories":[],"values":{}}`, 409)
	call("DELETE", terms+"/3", `{"revision":2}`, 409)
	cookie = nil
	call("PUT", group, `{}`, 401)
	call("GET", base+"taxonomy", "", 200)
	const query = "?categoryId=1&brandId=3&attr.4=true"
	var products []catalog.Product
	if e = json.Unmarshal(call("GET", "/api/v1/products"+query, "", 200).Body.Bytes(), &products); e != nil || len(products) != 1 || len(products[0].Items) != 2 {
		t.Fatal(products, e)
	}
	if result := call("GET", "/api/v1/products?attr.4=false", "", 200).Body.String(); strings.TrimSpace(result) != "[]" {
		t.Fatal(result)
	}
	call("GET", "/api/v1/products?brandId=1", "", 400)
	call("GET", "/api/v1/products?attr.4=x", "", 400)
	html := call("GET", "/"+query, "", 200).Body.String()
	if !strings.Contains(html, "سفر / لباس") || !strings.Contains(html, "پیراهن") {
		t.Fatal(html)
	}
	for _, i := range products[0].Items {
		call("GET", base+"classification?sku="+i.Code, "", 200)
		html = call("GET", "/?sku="+i.Code, "", 200).Body.String()
		if !strings.Contains(html, "پارس") || !strings.Contains(html, "ضد آب") || !strings.Contains(html, "/media/taxonomy/outdoor.webp") || !strings.Contains(html, "/media/icons/camp.webp") {
			t.Fatal(html)
		}
	}
}
