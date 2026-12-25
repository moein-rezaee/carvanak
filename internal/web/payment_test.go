package web

import (
	"carvanak/internal/platform/bridge"
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"reflect"
	"strings"
	"sync/atomic"
	"testing"

	"carvanak/internal/customer"
	"carvanak/internal/invoice"
	"carvanak/internal/order"
	"carvanak/internal/payment"
	"github.com/google/uuid"
)

type recordingBank struct {
	starts, checks atomic.Int32
	failure        error
}

func (g *recordingBank) Start(context.Context, payment.Payment, string) (string, string, error) {
	n := g.starts.Add(1)
	return fmt.Sprintf("token-%d", n), "https://bank.example/pay", nil
}
func (g *recordingBank) Verify(context.Context, payment.Payment, string) (string, error) {
	g.checks.Add(1)
	return "track-1", g.failure
}

const callbackKey = "synthetic-callback-secret-test-only"

func testPaymentAPI(s *payment.Service) PaymentAPI {
	return PaymentAPI{Service: s, IranSecret: callbackKey, ReceiptURL: "https://shop.example.test/receipt"}
}
func TestIndependentPaymentHTTP(t *testing.T) {
	d, orders := orderFixture(t)
	s := &payment.Service{Store: d, Documents: d, Orders: bridge.Orders{Service: orders}, WalletEnabled: true, Gateways: map[payment.Provider]payment.Gateway{payment.Sep: &recordingBank{}, payment.IranTarakonesh: &recordingBank{}}}
	raw, e := os.ReadFile("testdata/payment.json")
	if e != nil {
		t.Fatal(e)
	}
	var cases []struct {
		Path, Method, Media, Body, Scope, User, Phone, Location string
		Secret                                                  bool
		Status                                                  int
		Result                                                  map[string]any
	}
	if e = json.Unmarshal(raw, &cases); e != nil || len(cases) != 45 {
		t.Fatal(e, len(cases))
	}
	ids := map[string]string{}
	replace := func(v string) string {
		for k, id := range ids {
			v = strings.ReplaceAll(v, k, id)
			v = strings.ReplaceAll(v, strings.ReplaceAll(k, "-", ""), strings.ReplaceAll(id, "-", ""))
		}
		return v
	}
	for i, c := range cases {
		h := testPaymentAPI(s).Wrap(http.NotFoundHandler(), d, func(*http.Request) (CustomerIdentity, bool) {
			return CustomerIdentity{Subject: c.User, VerifiedPhone: c.Phone, Scopes: []string{c.Scope}}, c.User != ""
		})
		r := httptest.NewRequest(c.Method, replace(c.Path), strings.NewReader(replace(c.Body)))
		r.Header.Set("Content-Type", c.Media)
		if c.Secret {
			r.Header.Set("Authorization", "Bearer "+callbackKey)
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != c.Status || w.Header().Get("Location") != replace(c.Location) {
			t.Fatalf("step %d %s got %d %s want %d", i+1, c.Path, w.Code, w.Body.String(), c.Status)
		}
		got := map[string]any{}
		if w.Body.Len() > 0 {
			if e = json.Unmarshal(w.Body.Bytes(), &got); e != nil {
				t.Fatal(e)
			}
		}
		delete(got, "traceId")
		if id, ok := c.Result["paymentId"].(string); ok {
			ids[id] = got["paymentId"].(string)
			if _, e = uuid.Parse(ids[id]); e != nil {
				t.Fatal(e)
			}
		}
		if c.Result["receiptId"] == "r" {
			if _, e = uuid.Parse(got["receiptId"].(string)); e != nil {
				t.Fatal(e)
			}
			c.Result["receiptId"] = got["receiptId"]
		}
		ref, _ := json.Marshal(c.Result)
		var want map[string]any
		if e = json.Unmarshal([]byte(replace(string(ref))), &want); e != nil {
			t.Fatal(e)
		}
		normalizeMarketBasket(t, want)
		normalizeMarketBasket(t, got)
		if !reflect.DeepEqual(got, want) {
			t.Fatalf("step %d got %v want %v", i+1, got, want)
		}
	}
}
func TestPaymentCheckoutBothProviders(t *testing.T) {
	for _, provider := range []payment.Provider{payment.Sep, payment.IranTarakonesh} {
		t.Run(fmt.Sprint(provider), func(t *testing.T) {
			d, b, form, _ := basketFixture(t)
			ctx := t.Context()
			orders := order.Service{Store: d, Products: d, Customers: customer.Service{Store: d}}
			g := &recordingBank{}
			billing := invoice.Service{Store: d, Orders: bridge.Orders{Service: orders}, Customers: orders.Customers, Products: d}
			s := &payment.Service{Billing: billing, Store: d, Documents: d, Orders: bridge.Orders{Service: orders}, Default: provider, Gateways: map[payment.Provider]payment.Gateway{provider: g}}
			b.Orders = bridge.Orders{Service: orders}
			b.Payments = bridge.Payments{Service: s}
			h := basketHandler(b, "owner", "basket.self")
			callBasket(t, h, "POST", selfPath+"/Items", fmt.Sprintf(form, "2"), 200)
			out := callBasket(t, h, "POST", selfPath+"/Checkout", strings.Replace(validCheckout, `"paymentMethod":2`, `"paymentMethod":1`, 1), 200)
			id := out["orderId"].(string)
			p, e := d.PaymentByToken(ctx, provider, "token-1")
			if e != nil || p == nil || *p.Order != id || p.User != "owner" || p.Amount.String() != "300000" || out["redirectUrl"] != "https://bank.example/pay" {
				t.Fatal(p, e, out)
			}
			if _, e = s.Verify(ctx, p.ID, "intruder", "token-1", 0); e == nil {
				t.Fatal("other user verified")
			}
			api := testPaymentAPI(s).Wrap(http.NotFoundHandler(), d, nil)
			cb := func(path, body, media, auth string, want int) {
				r := httptest.NewRequest("POST", path, strings.NewReader(body))
				r.Header.Set("Content-Type", media)
				r.Header.Set("Authorization", auth)
				w := httptest.NewRecorder()
				api.ServeHTTP(w, r)
				if w.Code != want {
					t.Fatal(w.Code, w.Body.String())
				}
			}
			if provider == payment.IranTarakonesh {
				if _, e = s.Verify(ctx, p.ID, "owner", "token-1", 0); e == nil {
					t.Fatal("untrusted verify")
				}
				cb("/Callback/IranTarakonesh", `{"refNum":"token-1","status":200}`, "application/json", "Bearer invalid", 401)
				cb("/Callback/IranTarakonesh", `{"refNum":"token-1","status":200,"amount":1}`, "application/json", "Bearer "+callbackKey, 400)
				if g.checks.Load() != 0 {
					t.Fatal("invalid confirmation")
				}
				for range 2 {
					cb("/Callback/IranTarakonesh", `{"refNum":"token-1","status":200,"amount":300000}`, "application/json", "Bearer "+callbackKey, 200)
				}
			} else {
				for range 2 {
					cb("/v1/api/Payment/Callback/Sep", "ResNum="+p.ID.String()+"&State=OK&RefNum=ref-1", "application/x-www-form-urlencoded", "", 303)
				}
			}
			if e = s.Recover(ctx); e != nil {
				t.Fatal(e)
			}
			after, e := d.FindPayment(ctx, p.ID)
			if e != nil || !after.Done || after.Status != payment.Succeeded || after.Invoice == nil || after.Receipt == nil {
				t.Fatal(e, after)
			}
			o, e := d.FindOrder(ctx, id)
			if e != nil || o.Status != 3 || !o.Closed {
				t.Fatal(o, e)
			}
			doc, err := d.FindInvoice(ctx, *after.Invoice)
			if err != nil || doc == nil || !doc.Paid || doc.Order == nil || *doc.Order != id || doc.Net.String() != "300000" || len(doc.Items) != 1 {
				t.Fatal(doc, err)
			}
			again, err := billing.FromOrder(ctx, id, false)
			if err != nil || again.ID != doc.ID {
				t.Fatal(again, err)
			}
			var count int
			if e = d.QueryRow("SELECT count(*) FROM payment_documents").Scan(&count); e != nil || count != 1 || g.checks.Load() != 1 || g.starts.Load() != 1 {
				t.Fatal(e, count, g.checks.Load())
			}
			if _, e = s.Start(ctx, "owner", testPhone, payment.Start{OrderID: &id, Amount: p.Amount, Provider: provider}, false); e == nil {
				t.Fatal("closed order was payable")
			}
		})
	}
}

type retryBank struct{ recordingBank }

func (g *retryBank) Start(ctx context.Context, p payment.Payment, phone string) (string, string, error) {
	if g.starts.Add(1) == 1 {
		return "", "", fmt.Errorf("rejected")
	}
	return "ok", "https://bank.example/pay", nil
}
func TestOnlineCheckoutRetry(t *testing.T) {
	d, b, form, _ := basketFixture(t)
	orders := order.Service{Store: d, Products: d, Customers: customer.Service{Store: d}}
	g := &retryBank{}
	s := &payment.Service{Store: d, Documents: d, Orders: bridge.Orders{Service: orders}, Default: payment.Sep, Gateways: map[payment.Provider]payment.Gateway{payment.Sep: g}}
	b.Orders = bridge.Orders{Service: orders}
	b.Payments = bridge.Payments{Service: s}
	h := basketHandler(b, "owner", "basket.self")
	callBasket(t, h, "POST", selfPath+"/Items", fmt.Sprintf(form, "2"), 200)
	body := strings.Replace(validCheckout, `"paymentMethod":2`, `"paymentMethod":1`, 1)
	callBasket(t, h, "POST", selfPath+"/Checkout", body, 502)
	c, e := d.CurrentBasket(t.Context(), "owner")
	if e != nil {
		t.Fatal(e)
	}
	id, e := orders.CommittedCheckout(t.Context(), c.ID)
	if e != nil || id == uuid.Nil {
		t.Fatal(id, e)
	}
	out := callBasket(t, h, "POST", selfPath+"/Checkout", body, 200)
	if out["orderId"] != id.String() || g.starts.Load() != 2 {
		t.Fatal(out)
	}
	p, e := d.PaymentByToken(t.Context(), payment.Sep, "ok")
	if e != nil || p == nil {
		t.Fatal(e)
	}
	g.failure = payment.ErrUncertain
	for range 2 {
		if _, e = s.Verify(t.Context(), p.ID, "owner", "ref", 0); e == nil {
			t.Fatal("unconfirmed payment")
		}
	}
	if g.checks.Load() != 1 {
		t.Fatal("replayed bank verification")
	}
}
