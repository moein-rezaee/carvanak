package web

import (
	"carvanak/internal/catalog"
	"carvanak/internal/customer"
	"carvanak/internal/discount"
	"carvanak/internal/invoice"
	"carvanak/internal/payment"
	"carvanak/internal/platform/bridge"
	"carvanak/internal/platform/purchase"
	ref "carvanak/internal/referral"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"github.com/golang-jwt/jwt/v5"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func TestReferralAPI(t *testing.T) {
	ctx := t.Context()
	d, b, form, orders := discountFixture(t)
	billing := invoice.Service{Store: d, Orders: bridge.Orders{Service: orders}, Customers: orders.Customers, Products: d}
	s := ref.Service{Store: d, Purchases: purchase.Invoices{Service: billing}}
	if e := d.CustomerTransaction(ctx, func(r customer.Repository) error {
		return r.Save("Customer", customer.Row{"id": "partner", "subjectId": partnerSubject, "profileOrigin": "self", "normalized": customer.Phone("09121111111")})
	}); e != nil {
		t.Fatal(e)
	}
	if e := d.PutSession(ctx, sha256.Sum256([]byte("owner")), time.Now().Unix()+60); e != nil {
		t.Fatal(e)
	}
	h := WithReferrals(http.NotFoundHandler(), s, d, b.Profiles, func(r *http.Request) (CustomerIdentity, bool) {
		phone := r.Header.Get("Authorization")
		subject := "partner"
		if phone == testPhone {
			subject = "a"
		}
		return CustomerIdentity{Subject: subject, VerifiedPhone: phone}, phone != ""
	}, nil)
	seen := map[string]bool{}
	call := func(who, path, body string, want int) map[string]any {
		t.Helper()
		op, _, _ := strings.Cut(path, "?")
		m := referralRoutes[op]
		if m == "" {
			t.Fatal(op)
		}
		req := httptest.NewRequest(m, "/v1/api/"+path, strings.NewReader(body))
		req.Header.Set("Content-Type", "application/json")
		if who == "admin" {
			req.AddCookie(&http.Cookie{Name: "carvanak", Value: "owner"})
			req.Header.Set("X-Carvanak", "1")
		} else {
			req.Header.Set("Authorization", who)
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, req)
		if w.Code != want {
			t.Fatalf("%s %d %s", path, w.Code, w.Body.String())
		}
		if want == 200 {
			seen[op] = true
		}
		var result map[string]any
		if w.Body.Len() > 0 {
			if e := json.Unmarshal(w.Body.Bytes(), &result); e != nil {
				t.Fatal(e)
			}
		}
		return result
	}
	const partner = "09121111111"
	typ := `{"key":"Partner","commissionPercent":10}`
	call("", "referrer-types/search", "", 401)
	call(testPhone, "referrer-types/create", typ, 403)
	tID := call("admin", "referrer-types/create", typ, 200)["id"].(string)
	call("admin", "referrer-types/create", typ, 409)
	call(partner, "referrer-types/search?pageSize=1", "", 200)
	reg := fmt.Sprintf(`{"typeId":"%s"}`, tID)
	mine := call(partner, "my-referrers/register", reg, 200)
	call(partner, "my-referrers/register", reg, 409)
	code := mine["code"].(string)
	member := mine["id"].(string)
	if call(partner, "my-referrers/find", "", 200)["id"] != member {
		t.Fatal(mine)
	}
	call(testPhone, "my-referrers/find?id="+member, "", 404)
	call("admin", "referrers/find?id="+member, "", 200)
	call("admin", "referrers/search", "", 200)
	call(testPhone, "referrers/search", "", 403)
	change := fmt.Sprintf(`{"id":"%s"}`, member)
	call("admin", "referrers/suspend", change, 200)
	call(testPhone, "referrers/resolve?code="+code, "", 400)
	call("admin", "referrers/activate", change, 200)
	call(testPhone, "referrers/resolve?code="+strings.ToLower(code), "", 200)
	buyer := call(testPhone, "my-referrers/register", reg, 200)
	cart := basketHandler(b, "owner", "basket.self")
	callBasket(t, cart, "POST", selfPath+"/Items", fmt.Sprintf(form, "2"), 200)
	if e := d.SaveCoupon(ctx, discount.Coupon{Code: "SALE", Kind: "fixed", Value: catalog.Num(50000)}, false); e != nil {
		t.Fatal(e)
	}
	callBasket(t, cart, "POST", selfPath+"/ApplyCoupon", `{"couponCode":"SALE"}`, 200)
	checkout := func(key string, status int) map[string]any {
		body := strings.TrimSuffix(validCheckout, "}") + fmt.Sprintf(`,"referralCode":" %s "}`, key)
		return callBasket(t, cart, "POST", selfPath+"/Checkout", body, status)
	}
	checkout("NO-SUCH-CODE", 400)
	checkout(buyer["code"].(string), 400)
	result := checkout(strings.ToLower(code), 200)
	id := result["orderId"].(string)
	doc, e := billing.FromOrder(ctx, id, false)
	if e != nil {
		t.Fatal(e)
	}
	record := fmt.Sprintf(`{"purchaseId":"%s","code":"%s"}`, doc.ID, code)
	call("admin", "attributions/record", record, 400)
	if x := call("admin", "attributions/summary", "", 200); x["count"] != 0.0 {
		t.Fatal(x)
	}
	receipt := invoice.Receipt{InvoiceID: doc.ID, Date: "2026-01-01", Drafts: []invoice.Draft{{Date: "2026-01-01", Number: "1", BankAccountID: "bank", Amount: catalog.Num(250000)}}}
	if _, e = d.Exec("CREATE TRIGGER reject_receipt BEFORE INSERT ON invoice_receipts BEGIN SELECT RAISE(ABORT,'rollback'); END"); e != nil {
		t.Fatal(e)
	}
	if _, e = billing.Receipt(ctx, receipt, true); e == nil {
		t.Fatal("expected receipt failure")
	}
	if x := call("admin", "attributions/summary", "", 200); x["count"] != 0.0 {
		t.Fatal(x)
	}
	if _, e = d.Exec("DROP TRIGGER reject_receipt"); e != nil {
		t.Fatal(e)
	}
	for range 2 {
		if _, e = billing.Receipt(ctx, receipt, true); e != nil {
			t.Fatal(e)
		}
	}
	if x := call(partner, "my-attributions/summary", "", 200); x["accrued"] != 25000.0 || x["count"] != 1.0 {
		t.Fatal(x)
	}
	if x := call(testPhone, "my-attributions/search?referrerId="+member, "", 200); x["totalCount"] != 0.0 {
		t.Fatal(x)
	}
	x := call(partner, "my-attributions/search", "", 200)["items"].([]any)[0].(map[string]any)
	if x["customerId"] != nil || x["orderId"] != nil {
		t.Fatal(x)
	}
	update := fmt.Sprintf(`{"id":"%s","key":"partner","commissionPercent":20}`, tID)
	call("admin", "referrer-types/update", update, 200)
	prev := call("admin", "attributions/record", record, 200)
	if prev["commission"] != 25000.0 || prev["id"] != x["id"] {
		t.Fatal(prev)
	}
	cancel := fmt.Sprintf(`{"id":"%s"}`, prev["id"])
	for range 2 {
		call("admin", "attributions/cancel", cancel, 200)
	}
	again := call("admin", "attributions/record", record, 200)
	if again["id"] == prev["id"] || again["commission"] != 50000.0 {
		t.Fatal(again)
	}
	settle := fmt.Sprintf(`{"id":"%s","settlementRef":"receipt-1"}`, again["id"])
	for range 2 {
		call("admin", "attributions/settle", settle, 200)
	}
	call("admin", "attributions/settle", strings.Replace(settle, "receipt-1", "receipt-2", 1), 409)
	call("admin", "attributions/cancel", fmt.Sprintf(`{"id":"%s"}`, again["id"]), 409)
	call("admin", "attributions/search", "", 200)
	if x := call("admin", "attributions/summary", "", 200); x["settled"] != 50000.0 || x["cancelled"] != 25000.0 || x["accrued"] != 0.0 {
		t.Fatal(x)
	}
	if len(seen) != 17 {
		t.Fatal(seen)
	}
}
func TestReferralBank(t *testing.T) {
	ctx := t.Context()
	d, b, form, orders := discountFixture(t)
	billing := invoice.Service{Store: d, Orders: bridge.Orders{Service: orders}}
	typ := ref.Type{ID: "t", Key: "test", Percent: catalog.Num(10), Active: true}
	if e := d.SaveReferralType(ctx, typ, false); e != nil {
		t.Fatal(e)
	}
	m, e := d.RegisterMember(ctx, "owner-2", "t")
	if page, err := d.Members(ctx, ref.Filter{Owner: "OWNER-2", Page: 1, Size: 10}); err != nil || len(page.Items) != 0 {
		t.Fatal("case-sensitive owner", page, err)
	}
	if e != nil {
		t.Fatal(e)
	}
	bank := &recordingBank{}
	s := &payment.Service{Store: d, Orders: bridge.Orders{Service: orders}, Documents: d, Billing: billing, Default: payment.Sep, Gateways: map[payment.Provider]payment.Gateway{payment.Sep: bank}}
	b.Payments = bridge.Payments{Service: s}
	h := basketHandler(b, "owner", "basket.self")
	callBasket(t, h, "POST", selfPath+"/Items", fmt.Sprintf(form, "1"), 200)
	online := strings.Replace(validCheckout, `"paymentMethod":2`, `"paymentMethod":1,"referralCode":"`+m.Code+`"`, 1)
	callBasket(t, h, "POST", selfPath+"/Checkout", online, 200)
	p, e := d.PaymentByToken(ctx, payment.Sep, "token-1")
	if e != nil || p == nil {
		t.Fatal(e)
	}
	for range 2 {
		if _, e = s.Verify(ctx, p.ID, "owner", "ref", 0); e != nil {
			t.Fatal(e)
		}
	}
	totals, e := d.ReferralSummary(ctx, ref.Filter{})
	if e != nil || totals.Count != 1 || totals.Accrued.String() != "15000" || bank.checks.Load() != 1 {
		t.Fatal(totals, e)
	}
}
func TestReferralJWT(t *testing.T) {
	d, b, _, _ := discountFixture(t)
	secret := strings.Repeat("x", 64)
	auth, e := NewBasketJWT("fixture", "referral", secret)
	if e != nil {
		t.Fatal(e)
	}
	h := WithReferrals(http.NotFoundHandler(), ref.Service{Store: d}, d, b.Profiles, nil, auth)
	for _, x := range []struct {
		path, scope string
		want        int
	}{{"referrers/search", "referral.write", 403}, {"referrers/search", "referral.read", 200}, {"referrer-types/create", "referral.read", 403}, {"referrer-types/create", "referral.write", 200}, {"my-attributions/summary", "referral.self", 200}, {"my-attributions/search", "referral.read", 403}} {
		token, e := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{"sub": "test", "phone": testPhone, "scope": x.scope, "iss": "fixture", "aud": "referral", "exp": 2051222400}).SignedString([]byte(secret))
		if e != nil {
			t.Fatal(e)
		}
		req := httptest.NewRequest(referralRoutes[x.path], "/api/"+x.path, strings.NewReader(`{"key":"test","commissionPercent":10}`))
		req.Header.Set("Authorization", "Bearer "+token)
		req.Header.Set("Content-Type", "application/json")
		w := httptest.NewRecorder()
		h.ServeHTTP(w, req)
		if w.Code != x.want {
			t.Fatal(x, w.Code, w.Body.String())
		}
	}
}
