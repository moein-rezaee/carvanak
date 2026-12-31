package web

import (
	"carvanak/internal/basket"
	"carvanak/internal/catalog"
	"carvanak/internal/customer"
	"carvanak/internal/order"
	"carvanak/internal/platform/bridge"
	"carvanak/internal/platform/sqlite"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"reflect"
	"strings"
	"testing"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"github.com/google/uuid"
)

func orderFixture(t *testing.T) (sqlite.DB, order.Service) {
	d := customerDB(t)
	if e := d.Save(t.Context(), catalog.Product{Name: "آزمون", Items: []catalog.Item{{Stock: 10, Price: 150000}}}); e != nil {
		t.Fatal(e)
	}
	marketFixtureIDs(t, d)
	if e := d.CustomerTransaction(t.Context(), func(r customer.Repository) error {
		return r.Save("Customer", customer.Row{"id": "customer", "subjectId": fixtureSubject, "profileOrigin": "self", "normalized": customer.Phone(testPhone)})
	}); e != nil {
		t.Fatal(e)
	}
	return d, order.Service{Store: d, Products: d, Customers: fixtureDirectory(d)}
}
func TestOrderMarketHTTP(t *testing.T) {
	d, s := orderFixture(t)
	secret := strings.Repeat("x", 64)
	auth, e := NewBasketJWT("market-test", "basket-test", secret)
	if e != nil {
		t.Fatal(e)
	}
	h := WithOrders(http.NotFoundHandler(), s, d, nil, auth)
	raw, e := os.ReadFile("testdata/order.json")
	if e != nil {
		t.Fatal(e)
	}
	var cases []struct {
		Case, Path, Method, Media string
		Scope                     any
		Headers                   map[string]string
		Body                      string
		Result                    json.RawMessage
		Status                    int
	}
	if e = json.Unmarshal(raw, &cases); e != nil || len(cases) != 117 {
		t.Fatal(e, len(cases))
	}
	ids := map[string]string{}
	replace := func(v string) string {
		for a, b := range ids {
			v = strings.ReplaceAll(v, a, b)
		}
		return v
	}
	for _, c := range cases {
		phone := testPhone
		if c.Case == "emptyMe" || c.Case == "noCustomer" || c.Case == "nocontact" {
			phone = ""
		}
		subject := "a"
		if phone == "" {
			subject = "unlinked"
		}
		claims := jwt.MapClaims{"sub": subject, "iss": "market-test", "aud": "basket-test", "scope": c.Scope, "phone": phone, "exp": time.Now().Unix() + 3600}
		if c.Case == "uriRole" {
			claims["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] = "SuperAdmin"
		}
		if c.Case == "roleArray" {
			claims["role"] = []string{"Guest", "SuperAdmin"}
		}
		if c.Case == "admin" {
			claims["role"] = "SuperAdmin"
		}
		if c.Case == "no-exp" {
			delete(claims, "exp")
		}
		key := secret
		if c.Case == "wrong-key" {
			key = strings.Repeat("y", 64)
		}
		token, err := jwt.NewWithClaims(jwt.SigningMethodHS256, claims).SignedString([]byte(key))
		if err != nil {
			t.Fatal(err)
		}
		if c.Case == "malformed" {
			token = "bad"
		}
		r := httptest.NewRequest(c.Method, "http://127.0.0.1:48942/v1/api/"+replace(c.Path), strings.NewReader(replace(c.Body)))
		if !strings.HasPrefix(c.Case, "anon") && c.Case != "preflight" {
			r.Header.Set("Authorization", "Bearer "+token)
		}
		r.Header.Set("Content-Type", c.Media)
		r.Header.Set("Origin", "https://example.org")
		if c.Case == "preflight" {
			r.Header.Set("Access-Control-Request-Method", "POST")
			r.Header.Set("Access-Control-Request-Headers", "authorization, content-type")
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if c.Status == 501 {
			// Empty batch and missing order now reach the actual operation.
			want := map[string]int{"batch": 400, "delete": 404}[c.Case]
			if w.Code != want {
				t.Fatal(c.Case, w.Code, w.Body.String())
			}
			continue
		}
		if w.Code != c.Status {
			t.Fatalf("%s got %d want %d %s", c.Case, w.Code, c.Status, w.Body.String())
		}
		headers := map[string]string{}
		for k := range w.Header() {
			key := strings.ToLower(k)
			if strings.HasPrefix(key, "access-control-") || key == "allow" || key == "www-authenticate" || key == "content-type" || key == "location" {
				headers[key], _, _ = strings.Cut(w.Header().Get(k), ";")
			}
		}
		if w.Code == 201 {
			var a, b struct{ ID string }
			if json.Unmarshal(c.Result, &a) != nil || json.Unmarshal(w.Body.Bytes(), &b) != nil {
				t.Fatal(c.Case)
			}
			if ids[a.ID] == "" {
				ids[a.ID] = b.ID
			}
			c.Headers["location"] = replace(c.Headers["location"])
		}
		if !reflect.DeepEqual(headers, c.Headers) {
			t.Errorf("%s headers %v want %v", c.Case, headers, c.Headers)
		}
		if w.Code == 401 || w.Code == 204 || w.Code == 403 || w.Code == 405 {
			if w.Body.Len() != 0 {
				t.Fatal(c.Case)
			}
			continue
		}
		var got, want map[string]any
		if err = json.Unmarshal(w.Body.Bytes(), &got); err != nil {
			t.Fatal(err)
		}
		if err = json.Unmarshal(c.Result, &want); err != nil {
			t.Fatal(err)
		}
		delete(got, "traceId")
		var compare func(any, any)
		compare = func(x, y any) {
			switch v := x.(type) {
			case map[string]any:
				actual, ok := y.(map[string]any)
				if !ok {
					return
				}
				for k, ref := range v {
					switch k {
					case "id":
						key := ref.(string)
						id := actual[k].(string)
						if _, err := uuid.Parse(id); err != nil {
							t.Fatal(err)
						}
						if ids[key] == "" {
							ids[key] = id
						}
						v[k] = ids[key]
					case "date", "expirationDate":
						if _, err := time.Parse(time.RFC3339Nano, actual[k].(string)); err != nil {
							t.Fatal(err)
						}
						v[k] = actual[k]
					default:
						compare(ref, actual[k])
					}
				}
			case []any:
				a, ok := y.([]any)
				if ok && len(a) == len(v) {
					for i := range v {
						compare(v[i], a[i])
					}
				}
			}
		}
		compare(want, got)
		if !reflect.DeepEqual(got, want) {
			t.Fatalf("%s got %v want %v", c.Case, got, want)
		}
	}
}
func TestOrderBasketIntegration(t *testing.T) {
	d, b, form, addr := basketFixture(t)
	s := order.Service{Store: d, Products: d, Customers: b.Profiles.(order.Customers)}
	b.Orders = bridge.Orders{Service: s}
	h := basketHandler(b, "a", "basket.self")
	cart := callBasket(t, h, "POST", selfPath+"/Items", fmt.Sprintf(form, "2"), 200)
	out := callBasket(t, h, "POST", selfPath+"/Checkout", validCheckout, 200)
	o, e := d.FindOrder(t.Context(), out["orderId"].(string))
	if e != nil || o == nil || o.Net.String() != "300000" || *o.AddressID != addr || len(o.Items) != 1 || o.Status != 2 {
		t.Fatal(o, e)
	}
	var stock, events int
	if e = d.QueryRow("SELECT stock,(SELECT count(*) FROM order_events) FROM catalog_items").Scan(&stock, &events); e != nil || stock != 8 || events != 1 {
		t.Fatal(e, stock, events)
	}
	if cart["id"] == callBasket(t, h, "GET", selfPath, "", 200)["id"] {
		t.Fatal("old basket still active")
	}
	other := WithOrders(http.NotFoundHandler(), s, d, func(*http.Request) (CustomerIdentity, bool) {
		return CustomerIdentity{Subject: "a", VerifiedPhone: testPhone, Scopes: []string{"order.self"}}, true
	}, nil)
	r := httptest.NewRequest("GET", "/v1/api/Me/Orders/"+o.ID, nil)
	w := httptest.NewRecorder()
	other.ServeHTTP(w, r)
	if w.Code != 200 {
		t.Fatal(w.Code)
	}
	o2, e := s.Create(t.Context(), order.Request{CustomerID: "other", Items: []order.Line{{ItemID: "1"}}}, "")
	if e != nil {
		t.Fatal(e)
	}
	r = httptest.NewRequest("GET", "/v1/api/Me/Orders/"+o2, nil)
	w = httptest.NewRecorder()
	other.ServeHTTP(w, r)
	if w.Code != 404 {
		t.Fatal(w.Code)
	}
	if e = s.Close(t.Context(), []string{o.ID, uuid.NewString()}, true); e == nil {
		t.Fatal("missing order")
	}
	o, e = d.FindOrder(t.Context(), o.ID)
	if e != nil || o.Closed {
		t.Fatal("batch not rolled back")
	}
}
func TestOrderReserveAndRetry(t *testing.T) {
	d, s := orderFixture(t)
	ctx := t.Context()
	item := uuid.MustParse("10000000-0000-4000-8000-000000000001")
	q := basket.OrderRequest{CustomerID: "customer", Basket: basket.Cart{ID: uuid.New(), Items: []basket.Line{{Input: basket.Input{ItemID: item, Quantity: catalog.Num(6)}}}}}
	type result struct {
		id uuid.UUID
		e  error
	}
	results := make(chan result, 8)
	for range 8 {
		go func() { id, e := (bridge.Orders{Service: s}).CreateOrder(ctx, q); results <- result{id, e} }()
	}
	var first uuid.UUID
	for range 8 {
		v := <-results
		if v.e != nil || first != uuid.Nil && v.id != first {
			t.Fatal(v)
		}
		first = v.id
	}
	q.Basket.ID = uuid.New()
	if _, e := (bridge.Orders{Service: s}).CreateOrder(ctx, q); e == nil {
		t.Fatal("oversold")
	}
	var count, stock int
	if e := d.QueryRow("SELECT stock,(SELECT count(*) FROM order_orders) FROM catalog_items").Scan(&stock, &count); e != nil || count != 1 || stock != 4 {
		t.Fatal(count, stock, e)
	}
}

func TestCheckoutOrderFailureRollsBack(t *testing.T) {
	d, b, form, _ := basketFixture(t)
	b.Orders = bridge.Orders{Service: order.Service{Store: d, Products: d, Customers: fixtureDirectory(d)}}
	h := basketHandler(b, "a", "basket.self")
	cart := callBasket(t, h, "POST", selfPath+"/Items", fmt.Sprintf(form, "3"), 200)
	if _, e := d.Exec("CREATE TRIGGER fail_event BEFORE INSERT ON order_events BEGIN SELECT RAISE(ABORT,'test failure'); END"); e != nil {
		t.Fatal(e)
	}
	callBasket(t, h, "POST", selfPath+"/Checkout", validCheckout, 502)
	var count, stock, claims int
	if e := d.QueryRow("SELECT stock,(SELECT count(*) FROM order_orders),(SELECT count(*) FROM order_claims) FROM catalog_items").Scan(&stock, &count, &claims); e != nil || stock != 10 || count != 0 || claims != 0 {
		t.Fatal(e, stock, count, claims)
	}
	after := callBasket(t, h, "GET", selfPath, "", 200)
	if after["id"] != cart["id"] || after["status"] != float64(basket.Active) {
		t.Fatal(after)
	}
	if _, e := d.Exec("DROP TRIGGER fail_event"); e != nil {
		t.Fatal(e)
	}
	callBasket(t, h, "POST", selfPath+"/Checkout", validCheckout, 200)
}

func TestOrderAnonymousAndCustomerLookup(t *testing.T) {
	d, s := orderFixture(t)
	h := WithOrders(http.NotFoundHandler(), s, d, nil, nil)
	for _, path := range []string{"Order", "Order/Paged", "Me/Orders", "Order/WalletTopUps", "Order/test/Close"} {
		method := "POST"
		if path == "Order/Paged" || path == "Me/Orders" {
			method = "GET"
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, httptest.NewRequest(method, "/v1/api/"+path, nil))
		if w.Code != 401 || w.Header().Get("WWW-Authenticate") != "Bearer" {
			t.Fatal(path, w.Code)
		}
	}
	q := order.Request{CustomerPhone: "09123334444", CustomerEmail: "guest@example.org", BillingAddress: "test", Items: []order.Line{{ItemID: "1"}}}
	id, e := s.Create(t.Context(), q, "")
	if e != nil {
		t.Fatal(e)
	}
	o, e := d.FindOrder(t.Context(), id)
	if e != nil || o.CustomerID == "" {
		t.Fatal(e, o)
	}
	q.CustomerPhone = testPhone
	seen := map[string]bool{o.CustomerID: true, "customer": true, "": true}
	for _, fields := range [][]string{nil, {"Phone", "Email"}} {
		q.CustomerLookupFields = fields
		id, e = s.Create(t.Context(), q, "")
		if e != nil {
			t.Fatal(e)
		}
		got, e := d.FindOrder(t.Context(), id)
		if e != nil || got == nil || seen[got.CustomerID] {
			t.Fatal(e, got)
		}
		seen[got.CustomerID] = true
	}
}

func TestBatchOrdersRollbackAndArchive(t *testing.T) {
	d, s := orderFixture(t)
	ctx := t.Context()
	h := WithOrders(http.NotFoundHandler(), s, d, func(*http.Request) (CustomerIdentity, bool) {
		return CustomerIdentity{Scopes: []string{"order.write"}}, true
	}, nil)
	call := func(method, path, data string, want int) string {
		t.Helper()
		r := httptest.NewRequest(method, "/v1/api/Order/"+path, strings.NewReader(data))
		r.Header.Set("Content-Type", "application/json")
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != want {
			t.Fatalf("%s got %d want %d %s", path, w.Code, want, w.Body.String())
		}
		return w.Body.String()
	}
	payload := `{"orders":[{"customerId":"customer","items":[{"productCode":"1","quantity":1}]},{"customerId":"customer","items":[{"productCode":"1","quantity":2}]}]}`
	if _, err := d.Exec("CREATE TRIGGER reject_second BEFORE INSERT ON order_events WHEN (SELECT count(*) FROM order_events)=1 BEGIN SELECT RAISE(ABORT,'rollback test'); END"); err != nil {
		t.Fatal(err)
	}
	call("POST", "Batch", payload, 500)
	var count int
	if err := d.QueryRow("SELECT (SELECT count(*) FROM order_events)+(SELECT count(*) FROM order_orders)").Scan(&count); err != nil || count != 0 {
		t.Fatal(count, err)
	}
	if _, err := d.Exec("DROP TRIGGER reject_second"); err != nil {
		t.Fatal(err)
	}
	var result struct{ IDs []string }
	if err := json.Unmarshal([]byte(call("POST", "Batch", payload, 201)), &result); err != nil || len(result.IDs) != 2 || result.IDs[0] == result.IDs[1] {
		t.Fatal(result, err)
	}
	id := result.IDs[0]
	call("DELETE", id, "", 409)
	call("POST", id+"/Close", "", 204)
	call("DELETE", id, "", 204)
	call("GET", id, "", 404)
	call("POST", id+"/Unclose", "", 404)
	page := call("GET", "Paged", "", 200)
	if strings.Contains(page, id) || !strings.Contains(page, result.IDs[1]) {
		t.Fatal(page)
	}
	if o, e := d.FindOrder(ctx, id); e != nil || o == nil || !o.Archived || !o.Closed {
		t.Fatal(o, e)
	}
}
