package web

import (
	"carvanak/internal/customer"
	i "carvanak/internal/integration"
	"carvanak/internal/invoice"
	"carvanak/internal/payment"
	"carvanak/internal/platform/bridge"
	"carvanak/internal/platform/sqlite"
	"compress/gzip"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"github.com/google/uuid"
	"io"
	"net/http"
	"net/http/httptest"
	"reflect"
	"strings"
	"testing"
	"time"
)

func TestExternalIntegration(t *testing.T) {
	d, b, form, orders := discountFixture(t)
	ctx := t.Context()
	billing := invoice.Service{Store: d, Orders: bridge.Orders{Service: orders}, Customers: orders.Customers, Products: d}
	if e := d.PutSession(ctx, sha256.Sum256([]byte("owner")), time.Now().Unix()+60); e != nil {
		t.Fatal(e)
	}
	now := time.Now()
	h := WithIntegration(http.NotFoundHandler(), i.Service{Now: func() time.Time { return now }, Keys: d, Feed: d, Catalog: d}, d)
	type M = map[string]any
	call := func(token, method, path string, body any, tag, idem string, want int) M {
		t.Helper()
		data, _ := json.Marshal(body)
		r := httptest.NewRequest(method, "/api/v1/"+path, strings.NewReader(string(data)))
		r.Header.Set("Content-Type", "application/json")
		if token == "owner" || token == "csrf" {
			r.AddCookie(&http.Cookie{Name: "carvanak", Value: "owner"})
			if token == "owner" {
				r.Header.Set("X-Carvanak", "1")
			}
		} else if token != "" {
			r.Header.Set("Authorization", "Bearer "+token)
		}
		r.Header.Set("If-Match", tag)
		r.Header.Set("Idempotency-Key", idem)
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != want || w.Header().Get("X-Request-ID") == "" {
			t.Fatalf("%s %d expected %d %s", path, w.Code, want, w.Body.String())
		}
		if strings.Contains(w.Body.String(), "private-token") || want != 201 && strings.Contains(w.Body.String(), "cv1_") {
			t.Fatal("secret leaked")
		}
		var out M
		if want != 204 && !strings.HasPrefix(w.Body.String(), "[") {
			if e := json.Unmarshal(w.Body.Bytes(), &out); e != nil {
				t.Fatal(e)
			}
			out["tag"] = w.Header().Get("ETag")
		}
		return out
	}
	call("", "GET", "changes", nil, "", "", 401)
	call("csrf", "POST", "integration/keys", M{}, "", "", 403)
	call("owner", "POST", "integration/keys", M{"name": "bad", "scopes": []string{"*"}}, "", "", 400)
	issue := func(scopes ...string) M {
		return call("owner", "POST", "integration/keys", M{"name": "connector", "scopes": scopes}, "", "", 201)
	}
	key := issue("catalog.read", "inventory.write", "prices.write", "orders.read", "customers.read", "invoices.read", "payments.read")
	token := key["token"].(string)
	narrow := issue("catalog.read")["token"].(string)
	get := func(path string) M { return call(token, "GET", path, nil, "", "", 200) }
	if get("connection")["shopId"] != key["key"].(M)["shopId"] {
		t.Fatal("shop")
	}
	call("owner", "GET", "integration/keys", nil, "", "", 200)
	call(narrow, "GET", "resources/orders/example", nil, "", "", 403)
	call(narrow, "POST", "inventory/adjustments", M{}, "", "", 403)
	call(token, "GET", "changes?limit=101", nil, "", "", 400)
	call(token, "GET", "changes?cursor=abc", nil, "", "", 400)
	var cursor, item string
	for n := 0; n < 40; n++ {
		p := get("changes?limit=2&cursor=" + cursor)
		for _, raw := range p["items"].([]any) {
			x := raw.(M)
			if x["resource"] == "items" {
				item = x["id"].(string)
			}
		}
		cursor = p["nextCursor"].(string)
		if !p["hasMore"].(bool) {
			break
		}
	}
	if item == "" {
		t.Fatal("item not published")
	}
	call(narrow, "GET", "changes?cursor="+cursor, nil, "", "", 400)
	path := "resources/items/" + item
	tag := get(path)["tag"].(string)
	adjust := M{"itemId": item, "stockId": i.MainStock, "delta": 3, "reason": "count"}
	post := func(m M, version, k string, status int) M {
		return call(token, "POST", "inventory/adjustments", m, version, k, status)
	}
	post(adjust, "", "a", 428)
	post(adjust, tag, "", 400)
	first := post(adjust, tag, "a", 200)
	if first["stock"] != 13.0 || post(adjust, tag, "a", 200)["changeId"] != first["changeId"] {
		t.Fatal(first)
	}
	adjust["delta"] = 4
	post(adjust, tag, "a", 409)
	post(adjust, tag, "b", 412)
	tag = first["tag"].(string)
	adjust["delta"] = -14
	post(adjust, tag, "c", 400)
	if get(path)["tag"] != tag {
		t.Fatal("failed write changed version")
	}
	price := call(token, "POST", "prices/updates", M{"itemId": item, "price": 190000, "reason": "new list"}, tag, "p", 200)
	batch := M{"items": []M{{"itemId": item, "stockId": i.MainStock, "delta": 1, "reason": "count", "version": price["version"], "idempotencyKey": "batch"}, {"itemId": item, "delta": 0}}}
	for range 2 {
		rows := call(token, "POST", "inventory/adjustments/batch", batch, "", "", 200)["items"].([]any)
		if rows[0].(M)["result"].(M)["stock"] != 14.0 || rows[1].(M)["status"] != 428.0 {
			t.Fatal(rows)
		}
	}
	cursor = get("changes?cursor=" + cursor)["nextCursor"].(string)
	// The connector is offline. No delivery task or clock-based expiry runs in the shop.
	expected := map[string]bool{}
	for day := 1; day <= 7; day++ {
		now = now.Add(24 * time.Hour)
		date := now.UTC().Format("2006-01-02")
		cart := basketHandler(b, "owner", "basket.self")
		callBasket(t, cart, "POST", selfPath+"/Items", fmt.Sprintf(form, "1"), 200)
		order := callBasket(t, cart, "POST", selfPath+"/Checkout", validCheckout, 200)["orderId"].(string)
		doc, e := billing.FromOrder(ctx, order, false)
		if e != nil {
			t.Fatal(e)
		}
		if _, e = billing.Receipt(ctx, invoice.Receipt{InvoiceID: doc.ID, Date: date, Drafts: []invoice.Draft{{Date: date, Number: fmt.Sprint(day), BankAccountID: "bank", Amount: *doc.Net}}}, true); e != nil {
			t.Fatal(e)
		}
		secret := fmt.Sprintf("private-token-%d", day)
		if e = d.CreatePayment(ctx, &payment.Record{Payment: payment.Payment{ID: uuid.New(), Token: &secret, Order: &order, CallbackURL: secret, Created: now, Updated: now}, Reference: fmt.Sprint(day)}); e != nil {
			t.Fatal(e)
		}
		expected[order] = true
	}
	_, ids, e := b.Profiles.BasketProfile(ctx, fixtureSubject)
	if e != nil || len(ids) == 0 {
		t.Fatal(e)
	}
	if e = d.CustomerTransaction(ctx, func(r customer.Repository) error { return r.Delete("Address", ids[0]) }); e != nil {
		t.Fatal(e)
	}
	// Restart before reconnecting. The connector retains only its token and cursor.
	var file string
	if err := d.QueryRow("SELECT file FROM pragma_database_list WHERE name='main'").Scan(&file); err != nil {
		t.Fatal(err)
	}
	if err := d.Close(); err != nil {
		t.Fatal(err)
	}
	d, e = sqlite.Open(file)
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	h = WithIntegration(http.NotFoundHandler(), i.Service{Now: func() time.Time { return now }, Keys: d, Feed: d, Catalog: d}, d)
	unique := map[string]bool{}
	counts := map[string]int{}
	resume := cursor
	for page := 0; page < 50; page++ {
		path := "changes?limit=3&cursor=" + resume
		p := get(path)
		if page == 0 && !reflect.DeepEqual(p["items"], get(path)["items"]) {
			t.Fatal("lost response replay differs")
		}
		resume = p["nextCursor"].(string)
		if len(p["items"].([]any)) == 0 {
			break
		}
		for _, row := range p["items"].([]any) {
			x := row.(M)
			kind := x["resource"].(string)
			id := x["id"].(string)
			if unique[kind+":"+id] {
				t.Fatal("duplicate", kind, id)
			}
			unique[kind+":"+id] = true
			counts[kind]++
			if kind == "orders" {
				if !expected[id] {
					t.Fatal("unexpected order", id)
				}
				delete(expected, id)
			}
			if kind == "items" && id == item && x["data"].(M)["stock"] != 7.0 {
				t.Fatal(x)
			}
			if kind == "addresses" && (x["deleted"] != true || x["data"] != nil) {
				t.Fatal(x)
			}
			if kind == "invoices" && x["data"].(M)["isPaid"] != true {
				t.Fatal("unpaid")
			}
		}
	}
	if len(expected) != 0 {
		t.Fatal("missing orders", expected)
	}
	for _, kind := range []string{"orders", "invoices", "payments", "receipts"} {
		if counts[kind] != 7 {
			t.Fatal(counts)
		}
	}
	for _, kind := range []string{"orders", "invoices", "items", "payments", "receipts", "addresses"} {
		if counts[kind] == 0 {
			t.Fatal(kind, counts)
		}
	}
	if len(get("changes?cursor=" + resume)["items"].([]any)) != 0 {
		t.Fatal("duplicate feed")
	}
	now = now.Add(24 * 24 * time.Hour)
	call(token, "GET", "changes?cursor="+cursor, nil, "", "", 410)
	call("owner", "GET", "integration/audit", nil, "", "", 200)
	call("owner", "DELETE", "integration/keys/"+key["key"].(M)["id"].(string), nil, "", "", 204)
	call(token, "GET", "changes", nil, "", "", 401)
}

func TestIntegrationDocs(t *testing.T) {
	d := customerDB(t)
	if e := d.PutSession(t.Context(), sha256.Sum256([]byte("owner")), time.Now().Unix()+60); e != nil {
		t.Fatal(e)
	}
	h := WithIntegrationDocs(http.NotFoundHandler(), d, Scalar{})
	for _, path := range []string{"/admin/docs/integration", "/admin/docs/integration/reference.js", "/api/v1/openapi.json"} {
		r := httptest.NewRequest("GET", path, nil)
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != 401 {
			t.Fatal(path, w.Code)
		}
		r.AddCookie(&http.Cookie{Name: "carvanak", Value: "owner"})
		w = httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != 200 || w.Body.Len() == 0 {
			t.Fatal(path, w.Code)
		}
		switch path {
		case "/admin/docs/integration/reference.js":
			gz, e := gzip.NewReader(w.Body)
			if e != nil {
				t.Fatal(e)
			}
			if _, e = io.Copy(io.Discard, gz); e != nil {
				t.Fatal(e)
			}
			gz.Close()
		case "/api/v1/openapi.json":
			var spec struct{ Paths map[string]map[string]any }
			if e := json.Unmarshal(w.Body.Bytes(), &spec); e != nil {
				t.Fatal(e)
			}
			n := 0
			for _, ops := range spec.Paths {
				n += len(ops)
			}
			if n != 11 {
				t.Fatal(n)
			}
		default:
			if !strings.Contains(w.Body.String(), "/api/v1/openapi.json") || !strings.Contains(w.Header().Get("Content-Security-Policy"), "connect-src 'self'") {
				t.Fatal("docs")
			}
		}
	}
}
