package web

import (
	"carvanak/internal/customer"
	"carvanak/internal/identity"
	"carvanak/internal/invoice"
	"carvanak/internal/order"
	"carvanak/internal/payment"
	"carvanak/internal/platform/bridge"
	"context"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func TestCheckoutOnline(t *testing.T) {
	for _, provider := range []payment.Provider{payment.Sep, payment.IranTarakonesh} {
		t.Run(fmt.Sprint(provider), func(t *testing.T) {
			d, b, form, addr := basketFixture(t)
			customers := customer.Service{Store: d}
			orders := order.Service{Store: d, Products: d, Customers: customers}
			adapter := bridge.Orders{Service: orders}
			gateway := &recordingBank{}
			payments := &payment.Service{Store: d, Documents: d, Orders: adapter, Billing: invoice.Service{Store: d, Orders: adapter, Customers: customers, Products: d}, Default: provider, Gateways: map[payment.Provider]payment.Gateway{provider: gateway}}
			b.Orders = adapter
			b.Payments = bridge.Payments{Service: payments}
			h := Checkout{Shop: d, Customers: customers, Auth: identity.Shopper{Store: d}, Carts: b, Orders: orders, Payments: payments, PublicURL: "https://shop.example"}.Handler()
			ctx := context.Background()
			token, e := identity.IssueVerified(ctx, d, testPhone)
			actor, err := d.ShopperSession(ctx, sha256.Sum256([]byte(token)), time.Now().Unix())
			if err != nil {
				t.Fatal(err)
			}
			bindFixture(t, d, actor.Subject)
			if e != nil {
				t.Fatal(e)
			}
			call := func(path string, data any, status int) map[string]any {
				t.Helper()
				raw, _ := json.Marshal(data)
				method := "POST"
				if data == nil {
					method = "GET"
				}
				r := httptest.NewRequest(method, "/checkout/api/"+path, strings.NewReader(string(raw)))
				r.AddCookie(&http.Cookie{Name: customerCookie, Value: token})
				r.Header.Set("X-Carvanak", "1")
				r.Header.Set("Content-Type", "application/json")
				w := httptest.NewRecorder()
				h.ServeHTTP(w, r)
				if w.Code != status {
					t.Fatalf("%s got %d want %d %s", path, w.Code, status, w.Body)
				}
				var v map[string]any
				json.Unmarshal(w.Body.Bytes(), &v)
				return v
			}
			input := json.RawMessage(fmt.Sprintf(form, "2"))
			merge := map[string]any{"guestBasketItems": []any{input}}
			old := call("Me/Basket/Merge", merge, 200)
			cart := call("Me/Basket/Merge", merge, 200)
			if cart["totalPrice"] != 300000.0 {
				t.Fatal(cart)
			}
			body := map[string]any{"basketId": cart["id"], "updated": old["updatedAt"], "addressId": addr, "deliveryMethod": 1, "paymentMethod": 1}
			call("place", body, 409)
			body["updated"] = cart["updatedAt"]
			body["addressId"] = "0bf9db76-b742-4913-805c-e198bb62ab91"
			call("place", body, 400)
			body["addressId"] = addr
			result := call("place", body, 200)
			if result["redirectUrl"] != "https://bank.example/pay" {
				t.Fatal(result)
			}
			call("place", body, 409)
			p, e := d.PaymentByToken(ctx, provider, "token-1")
			if e != nil || p == nil {
				t.Fatal(e)
			}
			path := "Me/Payments/" + p.ID.String()
			if call(path+"?status=succeeded", nil, 200)["status"] == float64(payment.Succeeded) {
				t.Fatal("unverified")
			}
			api := testPaymentAPI(payments).Wrap(http.NotFoundHandler(), d, nil)
			for range 2 {
				r := httptest.NewRequest("POST", "/v1/api/Payment/Callback/Sep", strings.NewReader("ResNum="+p.ID.String()+"&State=OK&RefNum=ref-1"))
				r.Header.Set("Content-Type", "application/x-www-form-urlencoded")
				if provider == payment.IranTarakonesh {
					r = httptest.NewRequest("POST", "/Callback/IranTarakonesh", strings.NewReader(`{"refNum":"token-1","status":200,"amount":300000}`))
					r.Header.Set("Content-Type", "application/json")
					r.Header.Set("Authorization", "Bearer "+callbackKey)
				}
				w := httptest.NewRecorder()
				api.ServeHTTP(w, r)
				if w.Code != 200 && w.Code != 303 {
					t.Fatal(w.Code, w.Body.String())
				}
			}
			if call(path, nil, 200)["status"] != float64(payment.Succeeded) || gateway.starts.Load() != 1 {
				t.Fatal("payment")
			}
			token, e = identity.IssueVerified(ctx, d, "09123334444")
			if e != nil {
				t.Fatal(e)
			}
			call(path, nil, 404)
			call("Me/Orders/"+result["orderId"].(string), nil, 404)
		})
	}
}
