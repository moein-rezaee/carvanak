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
	group := base + "groups/1"
	call("GET", group, "", 401)
	call("POST", terms, "{}", 401)
	cookie = call("POST", "/setup", `{"Code":"test-key","Name":"فروشگاه","Lang":"fa","Unit":"IRT","Email":"test@example.org","Password":"long-passphrase","Kind":"physical"}`, 204).Result().Cookies()[0]
	call("POST", "/api/v1/products", `{"Name":"پیراهن","Items":[{"Size":"M","Price":100,"Stock":2},{"Size":"L","Price":200,"Stock":3}]}`, 201)
	call("POST", terms, "", 415)
	call("POST", terms, `{"kind":"category","name":"سفر","icon":"../x"}`, 400)
	var groups []catalog.GroupRef
	if e = json.Unmarshal(call("GET", base+"groups", "", 200).Body.Bytes(), &groups); e != nil || len(groups) != 1 || groups[0].PublicID == "" {
		t.Fatal(groups, e)
	}
	call("GET", group, "", 404)
	call("GET", base+"groups?after=1", "", 400)
	call("GET", base+"groups?after="+groups[0].PublicID, "", 200)
	group = base + "groups/" + groups[0].PublicID
	create := func(body string) string {
		var term catalog.Term
		if e := json.Unmarshal(call("POST", terms, body, 201).Body.Bytes(), &term); e != nil || term.PublicID == "" {
			t.Fatal(term, e)
		}
		return term.PublicID
	}
	call("POST", terms, `{"kind":"category","name":"لباس","parent":1}`, 400)
	a := create(`{"kind":"category","name":"سفر"}`)
	b := create(`{"kind":"category","name":"لباس","parent":"` + a + `","image":"outdoor","icon":"camp"}`)
	brand := create(`{"kind":"brand","name":"آذر"}`)
	attr := create(`{"kind":"attribute","name":"ضد آب","type":"boolean"}`)
	call("PUT", terms+"/"+a, `{"kind":"category","name":"سفر","parent":"`+b+`","revision":1}`, 400)
	call("PUT", terms+"/"+brand, `{"kind":"brand","name":"پارس","revision":1}`, 200)
	call("PUT", terms+"/"+brand, `{"kind":"brand","name":"پارس","revision":1}`, 409)
	call("GET", base+"groups", "", 200)
	call("GET", base+"groups/123", "", 404)
	call("PUT", group, `{"categories":["`+b+`"],"primary":"`+b+`","brand":"`+brand+`","values":{"`+attr+`":"true"}}`, 204)
	call("PUT", group, `{"categories":[],"values":{}}`, 409)
	call("PUT", group, `{"categories":[2],"primary":2,"values":{}}`, 400)
	if body := call("GET", group, "", 200).Body.String(); !strings.Contains(body, attr) || !strings.Contains(body, brand) || !strings.Contains(body, b) {
		t.Fatal(body)
	}
	call("DELETE", terms+"/"+brand, `{"revision":2}`, 409)
	cookie = nil
	call("PUT", group, `{}`, 401)
	call("GET", base+"taxonomy", "", 200)
	query := "?categoryId=" + a + "&brandId=" + brand + "&attr." + attr + "=true"
	var products []catalog.Product
	if e = json.Unmarshal(call("GET", "/api/v1/products"+query, "", 200).Body.Bytes(), &products); e != nil || len(products) != 1 || len(products[0].Items) != 2 {
		t.Fatal(products, e)
	}
	if products[0].BusinessID != groups[0].PublicID || products[0].Items[0].Code == "1" || products[0].Items[0].PublicID == "" {
		t.Fatal("non-public product", products)
	}
	if result := call("GET", "/api/v1/products?attr."+attr+"=false", "", 200).Body.String(); strings.TrimSpace(result) != "[]" {
		t.Fatal(result)
	}
	call("GET", "/api/v1/products?brandId=1", "", 400)
	call("GET", "/api/v1/products?attr."+attr+"=x", "", 400)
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
