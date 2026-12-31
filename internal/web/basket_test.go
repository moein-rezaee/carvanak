package web

import (
	"carvanak/internal/basket"
	"carvanak/internal/catalog"
	"carvanak/internal/customer"
	"carvanak/internal/identity"
	"carvanak/internal/platform/sqlite"
	"context"
	"crypto/sha256"
	"encoding/json"
	"errors"
	"fmt"
	"github.com/google/uuid"
	"net/http"
	"net/http/httptest"
	"os"
	"reflect"
	"strings"
	"testing"
	"time"
)

const selfPath = "Me/Basket"
const validCheckout = `{"deliveryMethod":1,"paymentMethod":2,"returnUrl":"https://shop.example/return","callbackUrl":"https://shop.example/callback"}`
const testPhone = "09120000000"

func basketFixture(t *testing.T) (sqlite.DB, basket.Service, string, string) {
	t.Helper()
	d := customerDB(t)
	ctx := t.Context()
	if e := d.Save(ctx, catalog.Product{Name: "آزمون", Items: []catalog.Item{{Stock: 10, Price: 150000}}}); e != nil {
		t.Fatal(e)
	}
	marketFixtureIDs(t, d)
	data, e := d.Snapshot(ctx)
	if e != nil {
		t.Fatal(e)
	}
	addr := uuid.NewString()
	cid := uuid.NewString()
	e = d.CustomerTransaction(ctx, func(r customer.Repository) error {
		if e := r.Save("Customer", customer.Row{"id": cid, "subjectId": fixtureSubject, "profileOrigin": "self", "normalized": customer.Phone(testPhone)}); e != nil {
			return e
		}
		return r.Save("Address", customer.Row{"id": addr, "customerId": cid, "isMain": true})
	})
	if e != nil {
		t.Fatal(e)
	}
	return d, basket.Service{Store: d, Products: d, Profiles: fixtureDirectory(d)}, fmt.Sprintf(`{"itemId":"%s","saleTypeId":"%s","quantity":%%s}`, data.Items[0].Id, data.SaleTypes[0].Id), addr
}
func basketHandler(s basket.Service, user, scope string) http.HandlerFunc {
	return basketHTTP(s, func(*http.Request) (CustomerIdentity, bool) {
		return CustomerIdentity{Subject: user, VerifiedPhone: testPhone, Scopes: []string{scope}}, scope != ""
	}, nil, http.NotFound, nil)
}
func callBasket(t *testing.T, h http.HandlerFunc, m, path, b string, want int) map[string]any {
	t.Helper()
	status, v := requestCustomer(h, m, path, b)
	if status != want {
		t.Fatalf("%s %s got %d want %d: %v", m, path, status, want, v)
	}
	out, _ := v.(map[string]any)
	return out
}
func TestBasketHTTP(t *testing.T) {
	_, s, form, addr := basketFixture(t)
	h := basketHandler(s, "a", "basket.self")
	admin := basketHandler(s, "op", "basket.write")
	callBasket(t, basketHandler(s, "", ""), "GET", selfPath, "", 401)
	callBasket(t, admin, "GET", selfPath, "", 403)
	callBasket(t, h, "GET", "Basket/Paged", "", 403)
	callBasket(t, admin, "GET", "Basket/Paged?pageSize=101", "", 200)
	c := callBasket(t, h, "GET", selfPath, "", 200)
	id := c["id"].(string)
	if c["paymentMethod"] != 2.0 || c["deliveryMethod"] != 1.0 || c["currency"] != "IRR" {
		t.Fatal(c)
	}
	callBasket(t, h, "POST", selfPath+"/Checkout", validCheckout, 400)
	post := func(op, body string, w int) map[string]any { return callBasket(t, h, "POST", selfPath+"/"+op, body, w) }
	post("Items", fmt.Sprintf(form, "-1"), 200)
	post("Items", fmt.Sprintf(form, "1"), 200)
	c = post("Items", fmt.Sprintf(form, "2.5"), 200)
	if c["totalPrice"] != 375000.0 || len(c["items"].([]any)) != 1 {
		t.Fatal(c)
	}
	line := c["items"].([]any)[0].(map[string]any)["id"].(string)
	path := selfPath + "/Items/" + line
	callBasket(t, h, "PUT", path, `{"quantity":11}`, 400)
	callBasket(t, h, "PUT", path, `{"quantity":2}`, 200)
	post("SetAddress", `{"addressId":"`+uuid.NewString()+`"}`, 200)
	post("SetAddress", `{"addressId":"`+addr+`"}`, 200)
	post("SetDeliveryMethod", `{"deliveryMethod":2}`, 200)
	post("SetPaymentMethod", `{"paymentMethod":1}`, 200)
	post("ApplyCoupon", `{"couponCode":"TEST"}`, 501)
	post("Merge", `{"guestBasketItems":[{"quantity":-1}]}`, 200)
	merge := `{"guestBasketItems":[` + fmt.Sprintf(form, "4") + "," + fmt.Sprintf(form, "3") + "]}"
	for range 2 {
		if post("Merge", merge, 200)["totalPrice"] != 600000.0 {
			t.Fatal("merge not idempotent")
		}
	}
	if post("Checkout", validCheckout, 503)["errorCode"] != "OrderServiceUnavailable" {
		t.Fatal("expected unavailable order port")
	}
	if callBasket(t, admin, "GET", "Basket/"+id, "", 200)["totalPrice"] != 600000.0 {
		t.Fatal("wrong total")
	}
	if callBasket(t, admin, "GET", "Basket/Paged", "", 200)["totalCount"] != 1.0 {
		t.Fatal("wrong count")
	}
	other := basketHandler(s, "b", "basket.self")
	callBasket(t, other, "GET", selfPath, "", 200)
	callBasket(t, other, "PUT", path, `{"quantity":1}`, 404)
	for range 2 {
		callBasket(t, h, "DELETE", path, "", 200)
	}
	post("Items", fmt.Sprintf(form, "1"), 200)
	if post("Items", fmt.Sprintf(form, "0"), 200)["totalPrice"] != 0.0 {
		t.Fatal("zero must remove")
	}
	c = callBasket(t, h, "DELETE", selfPath, "", 200)
	if c["addressId"] != nil || c["paymentMethod"] != 2.0 {
		t.Fatal(c)
	}
}

type checkoutProbe struct {
	count  int
	fail   bool
	during func()
}

func (p *checkoutProbe) CreateOrder(_ context.Context, r basket.OrderRequest) (uuid.UUID, error) {
	p.count++
	if p.during != nil {
		p.during()
	}
	if r.CustomerID == "" || r.CurrencyID == "" || len(r.StockIDs) != 1 || r.Basket.Address == nil {
		return uuid.Nil, errors.New("bad order")
	}
	return uuid.New(), nil
}
func (p *checkoutProbe) StartPayment(_ context.Context, _ uuid.UUID, _ basket.Amount, _, _, _, _ string) (string, error) {
	if p.fail {
		return "", errors.New("gateway unavailable")
	}
	return "https://pay.example/go", nil
}
func TestBasketCheckout(t *testing.T) {
	d, s, form, _ := basketFixture(t)
	ctx := t.Context()
	probe := &checkoutProbe{}
	s.Orders = probe
	s.Payments = probe
	h := basketHandler(s, "a", "basket.self")
	probe.during = func() {
		// A second process has its own HTTP lock and must respect the persisted checkout lock.
		h := basketHandler(s, "a", "basket.self")
		callBasket(t, h, "POST", selfPath+"/Checkout", validCheckout, 409)
		callBasket(t, h, "DELETE", selfPath, "", 409)
	}
	online := `{"deliveryMethod":2,"paymentMethod":1,"returnUrl":"https://shop.example/return","callbackUrl":"https://shop.example/callback"}`
	for i, body := range []string{validCheckout, online} {
		c := callBasket(t, h, "POST", selfPath+"/Items", fmt.Sprintf(form, "2"), 200)
		if i == 1 {
			probe.fail = true
			callBasket(t, h, "POST", selfPath+"/Checkout", body, 502)
			probe.fail = false
		}
		out := callBasket(t, h, "POST", selfPath+"/Checkout", body, 200)
		if out["basketId"] != c["id"] || out["orderId"] == nil || (out["redirectUrl"] != nil) != (i == 1) {
			t.Fatal(out)
		}
		old, e := d.BasketByID(ctx, c["id"].(string))
		if e != nil || old.Status != basket.CheckedOut {
			t.Fatal(e)
		}
		fresh := callBasket(t, h, "GET", selfPath, "", 200)
		if fresh["id"] == c["id"] || fresh["totalPrice"] != 0.0 {
			t.Fatal(fresh)
		}
	}
	if probe.count != 3 {
		t.Fatal(probe.count)
	}
}
func TestBasketVersionAndRecovery(t *testing.T) {
	d, s, _, _ := basketFixture(t)
	ctx := t.Context()
	h := basketHandler(s, "a", "basket.self")
	callBasket(t, h, "GET", selfPath, "", 200)
	c, e := d.CurrentBasket(ctx, "a")
	if e != nil {
		t.Fatal(e)
	}
	stale := *c
	c.Status = basket.Locked
	c.Updated = time.Now().Add(-6 * time.Minute)
	if e = d.SaveBasket(ctx, c, nil); e != nil {
		t.Fatal(e)
	}
	if !errors.Is(d.SaveBasket(ctx, &stale, nil), basket.Conflict) {
		t.Fatal("stale write accepted")
	}
	if callBasket(t, h, "DELETE", selfPath, "", 200)["status"] != 1.0 {
		t.Fatal("lock recovery failed")
	}
}
func TestBasketConcurrentMerge(t *testing.T) {
	_, s, form, _ := basketFixture(t)
	h := basketHandler(s, "a", "basket.self")
	done := make(chan int, 6)
	for i := 1; i <= 6; i++ {
		go func() {
			status, _ := requestCustomer(h, "POST", selfPath+"/Merge", `{"guestBasketItems":[`+fmt.Sprintf(form, fmt.Sprint(i))+"]}")
			done <- status
		}()
	}
	for range 6 {
		if status := <-done; status != 200 {
			t.Errorf("merge: %d", status)
		}
	}
	c := callBasket(t, h, "GET", selfPath, "", 200)
	if c["totalPrice"] != 900000.0 || len(c["items"].([]any)) != 1 {
		t.Fatal(c)
	}
}
func TestBasketFreshStock(t *testing.T) {
	d, s, form, _ := basketFixture(t)
	p := &checkoutProbe{}
	s.Orders = p
	h := basketHandler(s, "u", "basket.self")
	callBasket(t, h, "POST", selfPath+"/Items", fmt.Sprintf(form, "4"), 200)
	if _, e := d.Exec("UPDATE catalog_items SET stock=0"); e != nil {
		t.Fatal(e)
	}
	out := callBasket(t, h, "POST", selfPath+"/Checkout", validCheckout, 400)
	if out["errorCode"] != "CheckoutValidationFailed" || p.count != 0 {
		t.Fatal(out)
	}
	if callBasket(t, h, "GET", selfPath, "", 200)["totalPrice"] != 0.0 {
		t.Fatal("unavailable item retained")
	}
}
func TestBasketCheckoutGuards(t *testing.T) {
	_, s, form, addr := basketFixture(t)
	h := basketHandler(s, "a", "basket.self")
	post := func(op, body string, w int) map[string]any { return callBasket(t, h, "POST", selfPath+"/"+op, body, w) }
	post("Items", fmt.Sprintf(form, "1"), 200)
	post("SetAddress", `{"addressId":"`+uuid.NewString()+`"}`, 200)
	out := post("Checkout", `{"deliveryMethod":2,"paymentMethod":2,"returnUrl":"https://shop.example/return","callbackUrl":"https://shop.example/callback"}`, 400)
	if out["errorCode"] != "InvalidPaymentDeliveryCombination" {
		t.Fatal(out)
	}
	post("Checkout", validCheckout, 503)
	c := callBasket(t, h, "GET", selfPath, "", 200)
	if c["addressId"] != addr {
		t.Fatal("stale address not repaired")
	}
	post("Merge", `{"guestBasketItems":[`+fmt.Sprintf(form, "12")+"]}", 200)
	if post("Checkout", validCheckout, 400)["errorCode"] != "CheckoutValidationFailed" {
		t.Fatal("missing adjustment")
	}
	c = callBasket(t, h, "GET", selfPath, "", 200)
	if c["totalPrice"] != 1500000.0 {
		t.Fatal("failed to clamp", c)
	}
	path := selfPath + "/Items/" + c["items"].([]any)[0].(map[string]any)["id"].(string)
	callBasket(t, h, "PUT", path, "null", 400)
}
func TestBasketProductionRouter(t *testing.T) {
	d, s, _, _ := basketFixture(t)
	ctx := t.Context()
	if e := d.SaveCustomerSession(ctx, sha256.Sum256([]byte("test-session")), testPhone, time.Now().Unix()+60); e != nil {
		t.Fatal(e)
	}
	h := New(identity.Service{Store: d}, catalog.Service{Store: d}, "", false, fixtureDirectory(d), LocalCustomer(d), s)
	for _, tc := range []struct {
		path string
		want int
	}{{selfPath, 200}, {"Basket/Paged", 403}} {
		r := httptest.NewRequest("GET", "/v1/api/"+tc.path, nil)
		r.Header.Set("Authorization", "Bearer test-session")
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if tc.path == selfPath {
			var body struct {
				User string `json:"userId"`
			}
			if err := json.Unmarshal(w.Body.Bytes(), &body); err != nil || uuid.Validate(body.User) != nil {
				t.Fatal(body, err)
			}
			if original, err := d.ShopperSession(ctx, sha256.Sum256([]byte("test-session")), time.Now().Unix()); err != nil || original.Subject != body.User {
				t.Fatal(original, err)
			}
		}
		if w.Code != tc.want {
			t.Fatal(tc.path, w.Code, w.Body.String())
		}
	}
}

// Compare Market handler DTOs with HTTP responses. Only volatile IDs,
// timestamps and the encoding of JSON nested in productSnapshot are normalized.
func TestBasketMarketReference(t *testing.T) {
	_, s, form, _ := basketFixture(t)
	h := basketHandler(s, "a", "basket.self")
	admin := basketHandler(s, "op", "basket.write")
	raw, e := os.ReadFile("testdata/basket.json")
	if e != nil {
		t.Fatal(e)
	}
	var ref []map[string]any
	if e = json.Unmarshal(raw, &ref); e != nil {
		t.Fatal(e)
	}
	var normalize func(any)
	normalize = func(v any) {
		switch x := v.(type) {
		case map[string]any:
			for k, y := range x {
				switch k {
				case "id", "addressId":
					if y != nil {
						if _, e := uuid.Parse(y.(string)); e != nil {
							t.Fatal(e)
						}
						x[k] = "uuid"
					}
				case "createdAt", "updatedAt":
					if _, e := time.Parse(time.RFC3339Nano, y.(string)); e != nil {
						t.Fatal(e)
					}
					x[k] = "time"
				case "productSnapshot":
					var obj any
					if e := json.Unmarshal([]byte(y.(string)), &obj); e != nil {
						t.Fatal(e)
					}
					x[k] = obj
				default:
					normalize(y)
				}
			}
		case []any:
			for _, y := range x {
				normalize(y)
			}
		}
	}
	n := 0
	check := func(handler http.HandlerFunc, method, path, body string) map[string]any {
		t.Helper()
		want := ref[n]
		n++
		status := 200
		if want["errorCode"] != nil {
			status = int(want["status"].(float64))
		}
		got := callBasket(t, handler, method, path, body, status)
		if status >= 400 {
			for _, k := range []string{"title", "instance", "traceId", "type"} {
				delete(got, k)
			}
		}
		v, _ := json.Marshal(got)
		var cp map[string]any
		json.Unmarshal(v, &cp)
		normalize(cp)
		normalize(want)
		if !reflect.DeepEqual(cp, want) {
			t.Fatalf("step %d %s got %v want %v", n, path, cp, want)
		}
		return got
	}
	c := check(h, "GET", selfPath, "")
	id := c["id"].(string)
	post := func(op, body string) map[string]any { return check(h, "POST", selfPath+"/"+op, body) }
	c = post("Items", fmt.Sprintf(form, "1"))
	line := selfPath + "/Items/" + c["items"].([]any)[0].(map[string]any)["id"].(string)
	post("Items", fmt.Sprintf(form, "2.5"))
	check(h, "PUT", line, `{"quantity":2}`)
	post("SetAddress", `{"addressId":"`+uuid.NewString()+`"}`)
	post("SetPaymentMethod", `{"paymentMethod":1}`)
	post("SetDeliveryMethod", `{"deliveryMethod":2}`)
	for range 2 {
		post("Merge", `{"guestBasketItems":[`+fmt.Sprintf(form, "4")+","+fmt.Sprintf(form, "3")+"]}")
	}
	check(admin, "GET", "Basket/"+id, "")
	check(admin, "GET", "Basket/Paged", "")
	for range 2 {
		check(h, "DELETE", line, "")
	}
	check(h, "DELETE", selfPath, "")
	post("ApplyCoupon", `{"couponCode":"TEST"}`)
	post("Checkout", validCheckout)
	if n != len(ref) {
		t.Fatal(n)
	}
}

func TestBasketMarketHTTP(t *testing.T) {
	_, s, _, _ := basketFixture(t)
	var cases []struct {
		Path, Body, Method, Scope, User, Media string
		Status                                 int
		Headers                                map[string]string
		Result                                 map[string]any
	}
	raw, err := os.ReadFile("testdata/basket_http.json")
	if err != nil {
		t.Fatal(err)
	}
	if err = json.Unmarshal(raw, &cases); err != nil || len(cases) != 46 {
		t.Fatal(err, len(cases))
	}
	for i, c := range cases {
		t.Run(fmt.Sprintf("%02d_%s_%s", i, c.Method, c.Path), func(t *testing.T) {
			r := httptest.NewRequest(c.Method, c.Path, strings.NewReader(c.Body))
			r.Header.Set("Content-Type", c.Media)
			r.Header.Set("Origin", "https://example.org")
			if c.Method == "OPTIONS" {
				r.Header.Set("Access-Control-Request-Method", "POST")
				r.Header.Set("Access-Control-Request-Headers", "authorization, content-type")
			}
			w := httptest.NewRecorder()
			basketHandler(s, c.User, c.Scope)(w, r)
			got := map[string]any{}
			if w.Body.Len() > 0 {
				if err := json.Unmarshal(w.Body.Bytes(), &got); err != nil {
					t.Fatal(err)
				}
				if w.Code >= 400 && got["traceId"] == nil {
					t.Error("missing traceId")
				}
				delete(got, "traceId")
				if w.Code == 200 {
					for _, k := range []string{"id", "createdAt", "updatedAt"} {
						if got[k] == nil {
							t.Error(k)
						}
						delete(got, k)
					}
				}
			}
			headers := map[string]string{}
			for k := range w.Header() {
				key := strings.ToLower(k)
				if strings.HasPrefix(key, "access-control-") || key == "allow" || key == "www-authenticate" || key == "content-type" {
					headers[key], _, _ = strings.Cut(w.Header().Get(k), ";")
				}
			}
			if w.Code != c.Status || !reflect.DeepEqual(got, c.Result) || !reflect.DeepEqual(headers, c.Headers) {
				t.Errorf("got %d %v %v want %d %v %v", w.Code, headers, got, c.Status, c.Headers, c.Result)
			}
		})
	}
}

func TestBasketReadRepairAndExpiry(t *testing.T) {
	d, s, form, _ := basketFixture(t)
	h := basketHandler(s, "u", "basket.self")
	ctx := t.Context()
	callBasket(t, h, "POST", selfPath+"/Items", fmt.Sprintf(form, "2"), 200)
	c, err := d.CurrentBasket(ctx, "u")
	if err != nil {
		t.Fatal(err)
	}
	c.Items[0].Title = "کالا"
	c.Items[0].Snapshot = ""
	c.Items = append(c.Items, basket.Line{})
	if err = d.SaveBasket(ctx, c, nil); err != nil {
		t.Fatal(err)
	}
	callBasket(t, h, "GET", selfPath, "", 200)
	c, err = d.CurrentBasket(ctx, "u")
	if err != nil || len(c.Items) != 1 || c.Items[0].Title != "آزمون" || c.Items[0].Snapshot == "" || c.Total.String() != "300000" {
		t.Fatal(c, err)
	}
	c.Guest = true
	c.Created = time.Now().Add(-8 * 24 * time.Hour)
	if err = d.SaveBasket(ctx, c, nil); err != nil {
		t.Fatal(err)
	}
	fresh := callBasket(t, h, "GET", selfPath, "", 200)
	old, err := d.BasketByID(ctx, c.ID.String())
	if err != nil || old.Status != basket.Expired || fresh["id"] == c.ID.String() || fresh["totalPrice"] != 0.0 {
		t.Fatal(old, err, fresh)
	}
}

func TestBasketNegativeQuantityRemovesLine(t *testing.T) {
	_, s, form, _ := basketFixture(t)
	h := basketHandler(s, "u", "basket.self")
	for _, method := range []string{"POST", "PUT"} {
		path := selfPath + "/Items"
		c := callBasket(t, h, "POST", path, fmt.Sprintf(form, "2"), 200)
		if method == "PUT" {
			path += "/" + c["items"].([]any)[0].(map[string]any)["id"].(string)
		}
		out := callBasket(t, h, method, path, fmt.Sprintf(form, "-0.01"), 200)
		if len(out["items"].([]any)) != 0 || out["totalPrice"] != 0.0 {
			t.Fatal(method, out)
		}
	}
}

// Market transcripts use synthetic issuer subjects. This adapter exists only in
// tests and maps the named buyers to the seeded test directory.
type marketDirectory struct{ customer.Service }

func fixtureDirectory(d sqlite.DB) marketDirectory {
	return marketDirectory{customer.Service{Store: d}}
}
func (d marketDirectory) BasketProfile(ctx context.Context, key string) (string, []string, error) {
	switch key {
	case "a", "b", "u", "owner", "user", "test", "db", "conflict":
		key = fixtureSubject
	case "second":
		key = secondSubject
	case "partner":
		key = partnerSubject
	}
	return d.Service.BasketProfile(ctx, key)
}

const secondSubject = "c1852839-2632-4e16-8543-f656073e110c"
const partnerSubject = "e1879081-28c6-40b5-a8b8-52b4114aa01a"
const fixtureSubject = "da152943-39a4-4a04-be30-71f4c27a07ec"

func bindFixture(t *testing.T, db sqlite.DB, subject string) {
	t.Helper()
	err := db.CustomerTransaction(t.Context(), func(repo customer.Repository) error {
		rows, err := repo.Find("Customer", "normalized", customer.Phone(testPhone))
		if err != nil {
			return err
		}
		if len(rows) != 1 {
			t.Fatalf("fixture expected one record, found %d", len(rows))
		}
		rows[0]["subjectId"] = subject
		rows[0]["profileOrigin"] = "self"
		return repo.Save("Customer", rows[0])
	})
	if err != nil {
		t.Fatal(err)
	}
}
