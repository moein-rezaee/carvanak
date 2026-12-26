package web

import (
	"carvanak/internal/catalog"
	"carvanak/internal/content"
	"carvanak/internal/customer"
	"carvanak/internal/identity"
	"carvanak/internal/navigation"
	"carvanak/internal/platform/sqlite"
	"crypto/sha256"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

func TestPublishingFlow(t *testing.T) {
	path := filepath.Join(t.TempDir(), "shop.db")
	d, e := sqlite.Open(path)
	if e != nil {
		t.Fatal(e)
	}
	defer func() { d.Close() }()
	ctx := t.Context()
	if _, e = d.Exec("INSERT INTO options_shop VALUES(1,'آزمایش','fa','IRR','physical')"); e != nil {
		t.Fatal(e)
	}
	if e = d.PutSession(ctx, sha256.Sum256([]byte("owner")), time.Now().Unix()+3600); e != nil {
		t.Fatal(e)
	}
	if e = d.Save(ctx, catalog.Product{Name: "کفش", Items: []catalog.Item{{Stock: 10, Price: 1000}}}); e != nil {
		t.Fatal(e)
	}
	groups, e := d.ProductGroups(ctx, "", 0)
	if e != nil || len(groups) != 1 {
		t.Fatal(e)
	}
	build := func() http.Handler {
		return NewShop(&Publishing{Content: content.Service{Store: d}, Navigation: navigation.Service{Store: d}}, identity.Service{Store: d}, catalog.Service{Store: d}, "", false, customer.Service{Store: d}, nil, nil)
	}
	h := build()
	const c = "/api/v1/content"
	const m = "/api/v1/navigation"
	call := func(method, path string, data any, status int) string {
		t.Helper()
		b, _ := json.Marshal(data)
		r := httptest.NewRequest(method, path, strings.NewReader(string(b)))
		if status != 401 && strings.HasPrefix(path, "/api/") {
			r.AddCookie(&http.Cookie{Name: "carvanak", Value: "owner"})
		}
		if status != 415 {
			r.Header.Set("X-Carvanak", "1")
		}
		r.Header.Set("Content-Type", "application/json")
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != status {
			t.Fatalf("%s %s got %d want %d %.230s", method, path, w.Code, status, w.Body.String())
		}
		return w.Body.String()
	}
	for _, base := range []string{c, m} {
		call("GET", base, nil, 401)
		call("POST", base, nil, 415)
		call("DELETE", base+"/1", nil, 401)
	}
	type M = map[string]any
	create := func(base string, data M) M {
		t.Helper()
		var x M
		if e := json.Unmarshal([]byte(call("POST", base, data, 201)), &x); e != nil {
			t.Fatal(e)
		}
		return x
	}
	root := create(c, M{"kind": "category", "title": "سفر", "published": true})
	sub := create(c, M{"kind": "category", "title": "پوشاک", "parent": root["id"], "published": true})
	rootPath := c + "/" + root["id"].(string)
	root["parent"] = sub["id"]
	call("PUT", rootPath, root, 400)
	root["parent"] = ""
	call("DELETE", rootPath, M{"revision": 1}, 409)
	article := create(c, M{"kind": "article", "title": "راهنما", "body": "<b>سلام</b>", "author": "آوا", "parent": sub["id"], "tags": []string{"تست"}, "products": []string{groups[0].PublicID}})
	pathA := c + "/" + article["id"].(string)
	call("GET", "/blog/راهنما", nil, 404)
	article["published"] = true
	article["start"] = "2099-01-01T00:00:00Z"
	call("PUT", pathA, article, 200)
	call("PUT", pathA, article, 409)
	call("GET", "/blog/راهنما", nil, 404)
	article["revision"] = 2
	article["start"] = nil
	call("PUT", pathA, article, 200)
	call("POST", c, M{"kind": "article", "title": "راهنما"}, 409)
	call("POST", c, M{"kind": "banner", "image": "m_missing", "title": "نامعتبر", "published": true}, 400)
	call("POST", m, M{"kind": "link", "location": "header", "target": "javascript:void(0)", "title": "x"}, 400)
	menu := create(m, M{"kind": "topic", "location": "header", "title": "مجلهٔ سفر", "published": true, "target": root["id"], "auto": true})
	nested := create(m, M{"kind": "article", "location": "header", "title": "بخوانید", "published": true, "target": article["id"], "parent": menu["id"]})
	menu["parent"] = nested["id"]
	call("PUT", m+"/"+menu["id"].(string), menu, 400)
	call("DELETE", pathA, M{"revision": 3}, 409)
	call("DELETE", m+"/"+menu["id"].(string), M{"revision": 1}, 409)
	create(c, M{"kind": "collection", "title": "منتخب", "published": true, "maxPrice": 1000})
	create(c, M{"kind": "collection", "title": "ارزان", "published": true, "maxPrice": 999})
	d.Close()
	d, e = sqlite.Open(path)
	if e != nil {
		t.Fatal(e)
	}
	h = build()
	for path, parts := range map[string][]string{"/": {"مجلهٔ سفر", "پوشاک", "بخوانید"}, "/blog/راهنما": {"&lt;b&gt;سلام&lt;/b&gt;", "کفش", "application/ld+json", "آوا", "</html>"}, "/topics/سفر": {"راهنما"}, "/collections/منتخب": {"کفش"}} {
		html := call("GET", path, nil, 200)
		for _, part := range parts {
			if !strings.Contains(html, part) {
				t.Fatalf("%s missing %s %.300s", path, part, html)
			}
		}
	}
	if strings.Contains(call("GET", "/collections/ارزان", nil, 200), "کفش") {
		t.Fatal("price ceiling")
	}
	root["published"] = false
	call("PUT", rootPath, root, 200)
	if strings.Contains(call("GET", "/sitemap.xml", nil, 200), "/blog/") {
		t.Fatal("unpublished sitemap entry")
	}
	call("GET", "/blog/راهنما", nil, 404)
	if strings.Contains(call("GET", "/", nil, 200), "بخوانید") {
		t.Fatal("hidden parent")
	}
	for _, v := range []M{nested, menu} {
		call("DELETE", m+"/"+v["id"].(string), M{"revision": 1}, 204)
	}
	call("DELETE", pathA, M{"revision": 3}, 204)
}
