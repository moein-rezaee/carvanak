package web

import (
	"carvanak/internal/catalog"
	"carvanak/internal/invoice"
	"carvanak/internal/order"
	"carvanak/internal/payment"
	"context"
	"encoding/json"
	"fmt"
	"github.com/golang-jwt/jwt/v5"
	"github.com/google/uuid"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func TestInvoiceRoutes(t *testing.T) {
	d, orders := orderFixture(t)
	ctx := t.Context()
	s := invoice.Service{Store: d, Orders: orders, Customers: orders.Customers, Products: d}
	scope, phone := "invoice.write", testPhone
	h := WithInvoices(http.NotFoundHandler(), s, d, func(*http.Request) (CustomerIdentity, bool) {
		return CustomerIdentity{VerifiedPhone: phone, Scopes: []string{scope}}, scope != ""
	}, nil)
	call := func(method, path, body string, status int) map[string]any {
		t.Helper()
		r := httptest.NewRequest(method, "/v1/api/"+path, strings.NewReader(body))
		r.Header.Set("Content-Type", "application/json")
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != status {
			t.Fatalf("%s got %d want %d %s", path, w.Code, status, w.Body.String())
		}
		var v map[string]any
		if strings.HasPrefix(w.Body.String(), "[") {
			var a []invoice.Document
			if err := json.Unmarshal(w.Body.Bytes(), &a); err != nil || len(a) != 2 {
				t.Fatal(err, a)
			}
			return nil
		}
		if w.Body.Len() > 0 {
			if err := json.Unmarshal(w.Body.Bytes(), &v); err != nil {
				t.Fatal(err)
			}
		}
		return v
	}
	scope = ""
	call("GET", "Invoice/Paged", "", 401)
	scope = "invoice.self"
	call("GET", "Invoice/Paged", "", 403)
	scope = "invoices.read"
	call("POST", "Invoice", "{}", 403)
	scope = "invoice.write"
	call("POST", "Invoice", "{}", 400)
	invalid := call("POST", "Invoice/Batch", `{"invoices":[{"items":[{"quantity":"bad"}]}]}`, 400)
	if invalid["errors"].(map[string]any)["$.invoices[0].items[0].quantity"] == nil {
		t.Fatal(invalid)
	}
	call("POST", "Invoice", `{"items":null}`, 400)
	call("POST", "Invoice/BasedOnOrder", `{"orderId":"missing"}`, 404)
	snap, e := d.Snapshot(ctx)
	if e != nil {
		t.Fatal(e)
	}
	item := snap.Items[0].Id
	body := fmt.Sprintf(`{"customerId":"customer","currencyId":"irr","saleTypeId":"sale","price":100000,"tax":0,"netPrice":100000,"isPaid":true,"items":[{"itemId":%q,"quantity":1,"fee":100000,"netPrice":100000}]}`, item)
	id := call("POST", "Invoice", body, 201)["id"].(string)
	got := call("GET", "Invoice/"+id, "", 200)
	if got["isPaid"] != false || got["tax"] != float64(0) || got["duty"] != nil || got["number"] != nil {
		t.Fatal(got)
	}
	call("GET", "Invoice/Paged?pageSize=101", "", 400)
	call("POST", "Invoice/Batch", `{"invoices":[`+body+`,{}]}`, 400)
	scope = "invoice.self"
	if n := call("GET", "Me/Invoices?fresh=true&isPaid=false", "", 200)["totalCount"]; n != float64(1) {
		t.Fatal(n)
	}
	call("GET", "Me/Invoices/"+id, "", 200)
	v := call("GET", "Me/Invoices/PurchaseAnalysis?timeframe=ThreeMonths", "", 200)
	if len(v["items"].([]any)) != 1 || v["items"].([]any)[0].(map[string]any)["priceChangePercent"] != float64(50) {
		t.Fatal(v)
	}
	phone = ""
	call("GET", "Me/Invoices/"+id, "", 404)
	if call("GET", "Me/Invoices?customerId=customer", "", 200)["totalCount"] != float64(0) {
		t.Fatal("leak")
	}
	phone = testPhone
	scope = "invoice.write"
	call("POST", "Invoice/Batch", `{"invoices":[`+body+`,`+body+`]}`, 201)
	oid, err := orders.Create(ctx, order.Request{CustomerID: "customer", Items: []order.Line{{ItemID: item, Quantity: catalog.Num(1)}}}, "")
	if err != nil {
		t.Fatal(err)
	}
	for range 2 {
		call("POST", "Invoice/BasedOnOrder", fmt.Sprintf(`{"orderId":%q}`, oid), 501)
	}
	if call("GET", "Invoice/Paged?orderId="+oid, "", 200)["totalCount"] != float64(1) {
		t.Fatal("duplicate")
	}
	other, err := orders.Create(ctx, order.Request{CustomerID: "customer", Items: []order.Line{{ItemID: item, Quantity: catalog.Num(1)}}}, "")
	if err != nil {
		t.Fatal(err)
	}
	q := fmt.Sprintf(`{"quotationId":%q}`, other)
	if call("POST", "Invoice/BasedOnQuotation", q, 201)["id"] != call("POST", "Invoice/BasedOnQuotation", q, 201)["id"] {
		t.Fatal("duplicate quotation")
	}
	checkInvoicePayment(t, ctx, s, id)
}
func checkInvoicePayment(t *testing.T, ctx context.Context, s invoice.Service, id string) {
	t.Helper()
	g := &recordingBank{}
	db := s.Store.(interface {
		payment.Store
		payment.Documents
	})
	ps := payment.Service{Billing: s, Store: db, Documents: db, Gateways: map[payment.Provider]payment.Gateway{payment.Sep: g}}
	q := payment.Start{InvoiceID: &id, Amount: catalog.Num(100000), Provider: payment.Sep}
	if _, e := ps.Start(ctx, "other", "", q, false); e == nil {
		t.Fatal("wrong owner")
	}
	started, e := ps.Start(ctx, "a", testPhone, q, false)
	if e != nil {
		t.Fatal(e)
	}
	if _, e = ps.Start(ctx, "b", testPhone, q, false); e == nil {
		t.Fatal("second payment")
	}
	for range 2 {
		if _, e = ps.Verify(ctx, started.ID, "a", "ref", 0); e != nil {
			t.Fatal(e)
		}
	}
	doc, e := s.Store.FindInvoice(ctx, id)
	if e != nil || !doc.Paid || g.checks.Load() != 1 {
		t.Fatal(e, doc)
	}
}

func TestReceiptAndPOS(t *testing.T) {
	d, orders := orderFixture(t)
	ctx := t.Context()
	s := invoice.Service{Store: d, Orders: orders, Customers: orders.Customers, Products: d}
	secret := strings.Repeat("x", 64)
	auth, e := NewBasketJWT("fixture", "invoices", secret)
	if e != nil {
		t.Fatal(e)
	}
	h := WithInvoices(http.NotFoundHandler(), s, d, nil, auth)
	call := func(path, body, scope string, status int) string {
		t.Helper()
		method := "POST"
		if body == "" {
			method = "GET"
		}
		r := httptest.NewRequest(method, "/v1/api/"+path, strings.NewReader(body))
		r.Header.Set("Content-Type", "application/json")
		if scope != "" {
			claims := jwt.MapClaims{"sub": "a", "iss": "fixture", "aud": "invoices", "scope": scope, "exp": time.Now().Unix() + 120}
			if scope == "pos" {
				claims["client_id"] = "pos-service"
				claims["token_type"] = "service"
				claims["scp"] = "a invoice.payment.confirm"
			}
			token, e := jwt.NewWithClaims(jwt.SigningMethodHS256, claims).SignedString([]byte(secret))
			if e != nil {
				t.Fatal(e)
			}
			r.Header.Set("Authorization", "Bearer "+token)
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != status {
			t.Fatalf("%s got %d want %d %s", path, w.Code, status, w.Body.String())
		}
		var v struct{ ID string }
		if status == 201 || status == 200 {
			if json.Unmarshal(w.Body.Bytes(), &v) != nil || v.ID == "" {
				t.Fatal(w.Body.String())
			}
		}
		return v.ID
	}
	makeInvoice := func(id string) string {
		n := catalog.Num(5000)
		v, e := d.InsertInvoices(ctx, []invoice.Document{{ID: uuid.NewString(), Quotation: &id, Customer: "customer", Net: &n}})
		if e != nil {
			t.Fatal(e)
		}
		return v[0].ID
	}
	id := makeInvoice("q1")
	r := `{"date":"2026-01-02","drafts":[{"number":"1","bankAccountId":"bank","amount":5000,"date":"2026-01-02"}],`
	body := r + `"invoiceId":"` + id + `"}`
	rid := call("Receipt/BasedOnInvoice", body, "invoice.write", 201)
	if call("Receipt/BasedOnInvoice", body, "invoice.write", 201) != rid || call("Receipt/ByQuotation/q1", "", "invoices.read", 200) != rid {
		t.Fatal("receipt mismatch")
	}
	standalone := r + `"phoneNumber":"` + testPhone + `","idempotencyKey":"same"}`
	if call("Receipt", standalone, "invoice.write", 201) != call("Receipt", standalone, "invoice.write", 201) {
		t.Fatal("duplicate standalone")
	}
	id = makeInvoice("q2")
	cb := "PosPaymentWebhook/Callback/"
	token := strings.Repeat("z", 36)
	if e = d.RegisterPOS(ctx, invoice.Pending{RequestID: "p", InvoiceID: id, Amount: catalog.Num(5000)}, token, time.Now().Add(time.Hour)); e != nil {
		t.Fatal(e)
	}
	call(cb+"unknown", "{}", "", 404)
	call(cb+token, `{"isSuccessful":true,"approvedAmount":"50"}`, "", 400)
	msg := `{"isSuccessful":true,"approvedAmount":"5,000","traceNumber":"abc"}`
	call(cb+token, msg, "", 201)
	call(cb+token, msg, "", 202)
	confirm := "PosPaymentWebhook/Confirm"
	body = `{"requestId":"c","invoiceId":"` + makeInvoice("q3") + `","amount":5000,"transactionReference":"ref"}`
	call(confirm, body, "invoice.write", 403)
	call(confirm, body, "invoice.payment.confirm", 403)
	call(confirm, body, "pos", 201)
}
