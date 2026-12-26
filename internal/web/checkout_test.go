package web

import (
	"carvanak/internal/basket"
	"carvanak/internal/catalog"
	"carvanak/internal/customer"
	"carvanak/internal/identity"
	"carvanak/internal/invoice"
	"carvanak/internal/media"
	"carvanak/internal/order"
	"carvanak/internal/payment"
	"carvanak/internal/platform/bridge"
	"carvanak/internal/platform/localmedia"
	"carvanak/internal/referral"
	"carvanak/internal/ticketing"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

type smsCapture struct {
	code, file string
	fail       bool
}

func (s *smsCapture) SendLogin(_ context.Context, phone, code string) error {
	s.code = code
	if s.fail {
		return errors.New("offline")
	}
	if s.file != "" {
		return os.WriteFile(s.file, []byte(code), 0600)
	}
	return nil
}
func TestShopperCodes(t *testing.T) {
	d := customerDB(t)
	c := t.Context()
	clock := time.Now()
	sender := &smsCapture{}
	service := identity.Shopper{Store: d, Sender: sender, Now: func() time.Time { return clock }}
	send := func() string {
		challenge, e := service.Request(c, testPhone, "ip")
		if e != nil {
			t.Fatal(e)
		}
		return challenge
	}
	challenge := send()
	if _, e := service.Request(c, testPhone, "ip"); e != identity.Limited {
		t.Fatal(e)
	}
	for range 5 {
		if _, e := service.Verify(c, testPhone, challenge, "abcdef"); e != identity.Invalid {
			t.Fatal(e)
		}
	}
	if _, e := service.Verify(c, testPhone, challenge, sender.code); e != identity.Invalid {
		t.Fatal(e)
	}
	clock = clock.Add(time.Minute)
	challenge = send()
	clock = clock.Add(120 * time.Second)
	if _, e := service.Verify(c, testPhone, challenge, sender.code); e != identity.Invalid {
		t.Fatal(e)
	}
	sender.fail = true
	if _, e := service.Request(c, testPhone, "ip"); e != identity.DeliveryFailed {
		t.Fatal(e)
	}
	clock = clock.Add(time.Minute)
	sender.fail = false
	challenge = send()
	results := make(chan error, 2)
	for range 2 {
		go func() { _, e := service.Verify(c, testPhone, challenge, sender.code); results <- e }()
	}
	a, b := <-results, <-results
	if !(a == nil && b == identity.Invalid || b == nil && a == identity.Invalid) {
		t.Fatal(a, b)
	}
}
func checkoutFixture(t *testing.T) (Checkout, *smsCapture) {
	d := customerDB(t)
	ctx := t.Context()
	if _, e := d.Exec("INSERT INTO options_shop VALUES(1,'کاروانک','fa','IRT','physical')"); e != nil {
		t.Fatal(e)
	}
	if e := d.Save(ctx, catalog.Product{Name: "کوله‌پشتی", Items: []catalog.Item{{Stock: 10, Price: 150000}}}); e != nil {
		t.Fatal(e)
	}
	customers := customer.Service{Store: d}
	create := func(kind string, fields customer.Row) string {
		v, e := customers.Execute(ctx, customer.Request{Kind: kind, Action: "Create", Input: fields})
		if e != nil {
			t.Fatal(e)
		}
		return v.(customer.Row).Text("id")
	}
	country := create("Country", customer.Row{"name": "ایران"})
	province := create("Province", customer.Row{"name": "فارس", "countryId": country})
	create("City", customer.Row{"name": "شیراز", "provinceId": province, "countryId": country})
	orders := order.Service{Store: d, Products: d, Customers: customers}
	adapter := bridge.Orders{Service: orders}
	billing := invoice.Service{Store: d, Orders: adapter, Customers: customers, Products: d}
	pay := &payment.Service{TopUps: adapter, WalletEnabled: true, Store: d, Documents: d, Orders: adapter, Billing: billing, Default: payment.Sep, Gateways: map[payment.Provider]payment.Gateway{payment.Sep: &recordingBank{}}}
	carts := basket.Service{Store: d, Products: d, Profiles: customers, Orders: adapter, Payments: bridge.Payments{Service: pay}}
	sms := &smsCapture{}
	root, err := os.OpenRoot(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { root.Close() })
	return Checkout{Invoices: &billing, Referrals: &referral.Service{Store: d}, Inbox: d, Tickets: &ticketing.Service{Store: d, Orders: orders}, Library: media.New(d, localmedia.Storage{Root: root}, localmedia.WebP{}, 1<<20), Ratings: NewRatings(d, d, d), Feedback: &Feedback{Wishes: d, Reviews: d, Products: d}, Shop: d, Customers: customers, Orders: orders, Payments: pay, Carts: carts, PublicURL: "https://shop.example", Auth: identity.Shopper{Store: d, Sender: sms}}, sms
}
func TestCheckoutSession(t *testing.T) {
	s, sms := checkoutFixture(t)
	h := s.Handler()
	cookies := map[string]*http.Cookie{}
	call := func(method, path, data string, status int) map[string]any {
		t.Helper()
		r := httptest.NewRequest(method, "/checkout/api/"+path, strings.NewReader(data))
		r.Header.Set("X-Carvanak", "1")
		r.Header.Set("Content-Type", "application/json")
		for _, cookie := range cookies {
			r.AddCookie(cookie)
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != status {
			t.Fatalf("%s got %d want %d %s", path, w.Code, status, w.Body)
		}
		for _, v := range w.Result().Cookies() {
			if !v.HttpOnly || v.Path != "/checkout" {
				t.Fatal(v.Name)
			}
			cookies[v.Name] = v
		}
		var out map[string]any
		json.Unmarshal(w.Body.Bytes(), &out)
		return out
	}
	call("GET", "my-tickets/search", "", 401)
	call("GET", "tickets/search", "", 404)
	call("GET", "Me/Basket", "", 401)
	call("POST", "send", `{"phone":"۰۹۱۲۰۰۰۰۰۰۰"}`, 204)
	call("POST", "verify", fmt.Sprintf(`{"phone":"%s","code":"%s"}`, testPhone, sms.code), 204)
	call("GET", "Me/ProfileStatus", "", 200)
	call("GET", "Me/Basket", "", 200)
	token := cookies[customerCookie]
	call("POST", "logout", "{}", 204)
	cookies[customerCookie] = token
	call("GET", "Me/Basket", "", 401)
}

type checkoutTestBank struct{ recordingBank }

func (g *checkoutTestBank) Start(_ context.Context, p payment.Payment, _ string) (string, string, error) {
	return "sandbox", "https://bank.example/pay/" + p.ID.String(), nil
}
func TestShopperBrowser(t *testing.T) {
	if os.Getenv("CARVANAK_TEST_CHROME") == "" || os.Getenv("NODE_PATH") == "" {
		t.Skip("requires Playwright and Chrome")
	}
	s, sms := checkoutFixture(t)
	sms.file = filepath.Join(t.TempDir(), "sms")
	s.Payments.Gateways[payment.Sep] = &checkoutTestBank{}
	mux := http.NewServeMux()
	h := s.Handler()
	mux.Handle("/checkout", h)
	mux.Handle("/checkout/", h)
	mux.Handle("/", NewShop(nil, identity.Service{Store: s.Shop}, catalog.Service{Store: s.Carts.Products.(catalog.Store)}, "", false, s.Customers, LocalCustomer(s.Auth.Store), nil, s.Carts))
	api := PaymentAPI{Service: s.Payments, ReceiptURL: "https://shop.example/checkout"}
	server := httptest.NewServer(api.Wrap(mux, s.Shop, LocalCustomer(s.Auth.Store)))
	defer server.Close()
	cmd := exec.CommandContext(t.Context(), "node", "../../web/admin/checkout-check.cjs", server.URL, sms.file)
	if out, e := cmd.CombinedOutput(); e != nil {
		t.Fatalf("%v %s", e, out)
	} else {
		t.Log(string(out))
	}
}
