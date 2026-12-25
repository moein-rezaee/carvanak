package web

import (
	"carvanak/internal/basket"
	"carvanak/internal/catalog"
	"carvanak/internal/discount"
	"carvanak/internal/invoice"
	"carvanak/internal/order"
	"carvanak/internal/payment"
	"carvanak/internal/platform/bridge"
	"carvanak/internal/platform/sqlite"
	"crypto/sha256"
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func discountFixture(t *testing.T) (sqlite.DB, basket.Service, string, order.Service) {
	t.Helper()
	d, b, form, _ := basketFixture(t)
	orders := order.Service{Store: d, Products: d, Customers: b.Profiles.(order.Customers)}
	b.Coupons = discount.Service{Store: d}
	b.Orders = bridge.Orders{Service: orders}
	return d, b, form, orders
}
func TestDiscountCheckout(t *testing.T) {
	d, b, form, orders := discountFixture(t)
	ctx := t.Context()
	api := WithDiscounts(http.NotFoundHandler(), discount.Service{Store: d}, d)
	if e := d.PutSession(ctx, sha256.Sum256([]byte("owner")), time.Now().Unix()+60); e != nil {
		t.Fatal(e)
	}
	admin := func(method, path, body string, cookie, csrf bool, status int) {
		t.Helper()
		r := httptest.NewRequest(method, "/v1/api/Coupons"+path, strings.NewReader(body))
		if cookie {
			r.AddCookie(&http.Cookie{Name: "carvanak", Value: "owner"})
		}
		if csrf {
			r.Header.Set("X-Carvanak", "1")
		}
		w := httptest.NewRecorder()
		api.ServeHTTP(w, r)
		if w.Code != status {
			t.Fatalf("%s %d %s", path, w.Code, w.Body.String())
		}
	}
	raw := `{"code":" sale ","kind":"percent","value":10,"perCustomerLimit":1}`
	admin("POST", "", raw, false, true, 401)
	admin("POST", "", raw, true, false, 403)
	admin("POST", "", raw, true, true, 201)
	admin("POST", "", raw, true, true, 409)
	admin("GET", "/SALE", "", true, false, 200)
	h := basketHandler(b, "owner", "basket.self")
	post := func(op, body string, want int) map[string]any {
		return callBasket(t, h, "POST", selfPath+"/"+op, body, want)
	}
	post("Items", fmt.Sprintf(form, "1"), 200)
	post("ApplyCoupon", `{"couponCode":"unknown"}`, 400)
	const coupon = `{"couponCode":" Sale "}`
	preview := post("QuoteCoupon", coupon, 200)
	if preview["totalPrice"] != 135000.0 || preview["valid"] != true {
		t.Fatal(preview)
	}
	if view := callBasket(t, h, "GET", selfPath, "", 200); view["couponCode"] != nil || view["totalPrice"] != 150000.0 {
		t.Fatal(view)
	}
	v := post("ApplyCoupon", coupon, 200)
	if v["couponCode"] != "SALE" || v["totalPrice"] != 135000.0 || v["discountAmount"] != 15000.0 {
		t.Fatal(v)
	}
	v = post("Items", fmt.Sprintf(form, "2"), 200)
	if v["totalPrice"] != 270000.0 {
		t.Fatal(v)
	}
	v = callBasket(t, h, "DELETE", selfPath+"/ApplyCoupon", "", 200)
	if v["totalPrice"] != 300000.0 || v["couponCode"] != nil {
		t.Fatal(v)
	}
	post("ApplyCoupon", coupon, 200)
	if uses, e := d.Redemptions(ctx, "SALE"); e != nil || len(uses) != 0 {
		t.Fatal(uses, e)
	}
	if _, e := d.Exec("CREATE TRIGGER reject_order BEFORE INSERT ON order_events BEGIN SELECT RAISE(ABORT,'rollback'); END"); e != nil {
		t.Fatal(e)
	}
	post("Checkout", validCheckout, 502)
	var stock int
	if e := d.QueryRow("SELECT stock FROM catalog_items").Scan(&stock); e != nil || stock != 10 {
		t.Fatal(e, stock)
	}
	if uses, e := d.Redemptions(ctx, "SALE"); e != nil || len(uses) != 0 {
		t.Fatal(uses, e)
	}
	if _, e := d.Exec("DROP TRIGGER reject_order"); e != nil {
		t.Fatal(e)
	}
	out := post("Checkout", validCheckout, 200)
	id := out["orderId"].(string)
	o, e := d.FindOrder(ctx, id)
	if e != nil || o.Coupon != "SALE" || o.Price.String() != "300000" || o.Net.String() != "270000" || o.Discount.String() != "30000" || o.Items[0].Net.String() != "270000" {
		t.Fatal(o, e)
	}
	doc, e := (invoice.Service{Store: d, Orders: bridge.Orders{Service: orders}}).FromOrder(ctx, id, false)
	if e != nil || doc.Discount.String() != "30000" || doc.Net.String() != "270000" {
		t.Fatal(doc, e)
	}
	uses, e := d.Redemptions(ctx, "sale")
	if e != nil || len(uses) != 1 || uses[0].OrderID != id {
		t.Fatal(uses, e)
	}
	admin("GET", "/SALE/redemptions", "", true, false, 200)
	post("Items", fmt.Sprintf(form, "1"), 200)
	if x := post("ApplyCoupon", coupon, 400); x["detail"] != "customer_limit" {
		t.Fatal(x)
	}
}
func TestDiscountLastUse(t *testing.T) {
	d, b, form, _ := discountFixture(t)
	ctx := t.Context()
	one := 1
	if e := d.SaveCoupon(ctx, discount.Coupon{Code: "LAST", Kind: "fixed", Value: catalog.Num(500), MaxUses: &one}, false); e != nil {
		t.Fatal(e)
	}
	for _, user := range []string{"a", "b"} {
		h := basketHandler(b, user, "basket.self")
		callBasket(t, h, "POST", selfPath+"/Items", fmt.Sprintf(form, "1"), 200)
		callBasket(t, h, "POST", selfPath+"/ApplyCoupon", `{"couponCode":"LAST"}`, 200)
	}
	ch := make(chan error, 2)
	for _, user := range []string{"a", "b"} {
		go func() {
			_, e := b.Execute(ctx, basket.Command{User: user, Phone: testPhone, Operation: "checkout", DeliveryMethod: 1, PaymentMethod: 2})
			ch <- e
		}()
	}
	successes := 0
	for range 2 {
		e := <-ch
		if e == nil {
			successes++
		} else if e.Error() != "CouponInvalid" && e.Error() != "CouponChanged" {
			t.Fatal(e)
		}
	}
	var count int
	if e := d.QueryRow("SELECT count(*) FROM order_orders").Scan(&count); e != nil || count != 1 || successes != 1 {
		t.Fatal(count, successes, e)
	}
	if uses, e := d.Redemptions(ctx, "LAST"); e != nil || len(uses) != 1 {
		t.Fatal(uses, e)
	}
}
func TestDiscountOnline(t *testing.T) {
	d, b, form, orders := discountFixture(t)
	ctx := t.Context()
	bank := &recordingBank{}
	s := &payment.Service{Store: d, Orders: bridge.Orders{Service: orders}, Documents: d, Billing: invoice.Service{Store: d, Orders: bridge.Orders{Service: orders}}, Default: payment.Sep, Gateways: map[payment.Provider]payment.Gateway{payment.Sep: bank}}
	b.Payments = bridge.Payments{Service: s}
	c := discount.Coupon{Code: "TEST", Kind: "fixed", Value: catalog.Num(2000)}
	if e := d.SaveCoupon(ctx, c, false); e != nil {
		t.Fatal(e)
	}
	h := basketHandler(b, "owner", "basket.self")
	callBasket(t, h, "POST", selfPath+"/Items", fmt.Sprintf(form, "1"), 200)
	callBasket(t, h, "POST", selfPath+"/ApplyCoupon", `{"couponCode":"test"}`, 200)
	online := strings.Replace(validCheckout, `"paymentMethod":2`, `"paymentMethod":1`, 1)
	c.Disabled = true
	if e := d.SaveCoupon(ctx, c, true); e != nil {
		t.Fatal(e)
	}
	callBasket(t, h, "POST", selfPath+"/Checkout", online, 400)
	if bank.starts.Load() != 0 {
		t.Fatal("charged despite disabled coupon")
	}
	c.Disabled = false
	c.Value = catalog.Num(1000)
	if e := d.SaveCoupon(ctx, c, true); e != nil {
		t.Fatal(e)
	}
	callBasket(t, h, "POST", selfPath+"/Checkout", online, 409)
	if bank.starts.Load() != 0 {
		t.Fatal("charged despite amount change")
	}
	c.Value = catalog.Num(2000)
	if e := d.SaveCoupon(ctx, c, true); e != nil {
		t.Fatal(e)
	}
	callBasket(t, h, "GET", selfPath, "", 200)
	callBasket(t, h, "POST", selfPath+"/Checkout", online, 200)
	p, e := d.PaymentByToken(ctx, payment.Sep, "token-1")
	if e != nil || p == nil || p.Amount.String() != "148000" {
		t.Fatal(p, e)
	}
	if _, e = s.Verify(ctx, p.ID, "owner", "ref", 0); e != nil {
		t.Fatal(e)
	}
	saved, e := d.FindPayment(ctx, p.ID)
	if e != nil || !saved.Done || saved.Invoice == nil {
		t.Fatal(saved, e)
	}
}
