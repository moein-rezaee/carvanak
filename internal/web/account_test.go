package web

import (
	"carvanak/internal/customer"
	"carvanak/internal/notification"
	"carvanak/internal/payment"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/referral"
	"crypto/sha256"
	"encoding/json"
	"github.com/google/uuid"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func TestAccountIsolation(t *testing.T) {
	s, _ := checkoutFixture(t)
	d := s.Shop.(sqlite.DB)
	marketFixtureIDs(t, d)
	ctx := t.Context()
	h := s.Handler()
	for k, p := range map[string]string{"a": testPhone, "b": "09121112233"} {
		if e := d.SaveCustomerSession(ctx, sha256.Sum256([]byte(k)), p, time.Now().Add(time.Hour).Unix()); e != nil {
			t.Fatal(e)
		}
	}
	call := func(k, verb, path, body string, want int) string {
		t.Helper()
		r := httptest.NewRequest(verb, "/checkout/api/"+path, strings.NewReader(body))
		r.AddCookie(&http.Cookie{Name: customerCookie, Value: k})
		r.Header.Set("X-Carvanak", "1")
		r.Header.Set("Content-Type", "application/json")
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != want {
			t.Fatalf("%s %s got %d expected %d %s", verb, path, w.Code, want, w.Body.String())
		}
		return w.Body.String()
	}
	call("expired", "GET", "inbox", "", 401)
	call("a", "POST", "profile", `{"firstName":" "}`, 400)
	for _, k := range []string{"a", "b"} {
		call(k, "POST", "profile", `{"firstName":"سارا"}`, 204)
	}
	call("a", "POST", "profile", `{"firstName":"سارا"}`, 409)
	call("a", "PUT", "profile", `{"firstName":"لیلا","email":"bad"}`, 400)
	call("a", "PUT", "profile", `{"firstName":"لیلا","birthDate":"2050-06-08"}`, 400)
	call("a", "PUT", "profile", `{"firstName":"لیلا","nationalId":"1234567890","email":"test@example.org","birthDate":"1995-08-03"}`, 204)
	call("a", "PUT", "profile", `{"firstName":"لیلا"}`, 204)
	profile := call("a", "GET", "Me/Customer", "", 200)
	for _, field := range []string{"test@example.org", "1995-08-03", "1234567890"} {
		if !strings.Contains(profile, field) {
			t.Fatal("missing", field)
		}
	}
	call("a", "POST", "Me/Addresses", `{"latitude":91,"longitude":42}`, 400)
	if !strings.Contains(call("a", "GET", "Me/Customer", "", 200), "لیلا") || strings.Contains(call("b", "GET", "Me/Customer", "", 200), "لیلا") {
		t.Fatal("profile")
	}
	actor, err := d.ShopperSession(ctx, sha256.Sum256([]byte("a")), time.Now().Unix())
	if err != nil {
		t.Fatal(err)
	}
	owner, _, err := s.Customers.BasketProfile(ctx, actor.Subject)
	if err != nil || owner == "" {
		t.Fatal(owner, err)
	}
	address := uuid.NewString()
	if err = d.CustomerTransaction(ctx, func(repo customer.Repository) error {
		return repo.Save("Address", customer.Row{"customerId": owner, "id": address, "title": "Home"})
	}); err != nil {
		t.Fatal(err)
	}
	primary := "Me/Addresses/" + address + "/primary"
	call("b", "PUT", primary, "{}", 404)
	call("a", "PUT", primary, "{}", 204)
	call("a", "PUT", primary, "{}", 204)
	var box struct {
		Items []struct {
			ID   string
			Read bool
		}
	}
	if e := json.Unmarshal([]byte(call("a", "GET", "inbox", "", 200)), &box); e != nil || len(box.Items) != 1 {
		t.Fatal(box, e)
	}
	call("a", "PUT", "inbox/channels", `{"sms":false,"push":false}`, 204)
	if !strings.Contains(call("b", "GET", "inbox", "", 200), `"sms":true`) || !strings.Contains(call("a", "GET", "inbox", "", 200), `"sms":false`) {
		t.Fatal("preferences")
	}
	if err := d.SetChannels(ctx, testPhone, notification.Channels{}); err != nil {
		t.Fatal(err)
	}
	alerts := notification.Service{Store: d, SMS: notifyFixture{}, Templates: map[string]notification.Template{"otp": {ID: "1"}, "promo": {ID: "2"}}}
	if alerts.SendSMS(ctx, notification.Message{PhoneNumber: testPhone, TemplateKey: "promo"}).Success || !alerts.SendSMS(ctx, notification.Message{PhoneNumber: testPhone, TemplateKey: "otp"}).Success {
		t.Fatal("login code must survive channel opt-out")
	}
	if e := alerts.TicketReply(ctx, actor.Subject, 2); e != nil || !strings.Contains(call("a", "GET", "inbox", "", 200), `"kind":"ticket"`) {
		t.Fatal("ticket without push", e)
	}
	path := "inbox/" + box.Items[0].ID
	call("b", "PUT", path, "{}", 404)
	call("a", "PUT", path, "{}", 204)
	call("a", "PUT", "inbox", `{"enabled":false}`, 204)
	if e := d.Notify(ctx, actor.Subject, "order", "muted"); e != nil {
		t.Fatal(e)
	}
	data := call("a", "GET", "inbox", "", 200)
	if strings.Contains(data, "muted") || !strings.Contains(data, `"read":true`) {
		t.Fatal(data)
	}
	typ := referral.Type{ID: uuid.NewString(), Key: "test", Name: "دوستان", Active: true}
	if e := d.SaveReferralType(ctx, typ, false); e != nil {
		t.Fatal(e)
	}
	call("a", "GET", "referrer-types/search", "", 200)
	call("a", "POST", "my-referrers/register", `{"typeId":"`+typ.ID+`"}`, 200)
	call("a", "GET", "my-referrers/find", "", 200)
	call("b", "GET", "my-referrers/find", "", 404)
	call("a", "GET", "my-attributions/summary", "", 200)
	call("a", "GET", "my-attributions/search", "", 200)
	body := `{"confirmed":true,"amount":12000,"topUpIntentId":"` + uuid.NewString() + `"}`
	call("a", "POST", "wallet", strings.Replace(body, "true", "false", 1), 400)
	var v payment.Started
	if e := json.Unmarshal([]byte(call("a", "POST", "wallet", body, 200)), &v); e != nil {
		t.Fatal(e)
	}
	call("a", "POST", "wallet", body, 409)
	result, e := s.Payments.Verify(ctx, v.ID, actor.Subject, "ref", payment.Sep)
	if e != nil {
		t.Fatal(e)
	}
	if e = s.Payments.Recover(ctx); e != nil {
		t.Fatal(e)
	}
	saved, e := d.FindPayment(ctx, v.ID)
	if e != nil || saved == nil || saved.Receipt == nil {
		t.Fatal(saved, e)
	}
	result.Invoice = saved.Invoice
	if result.Invoice == nil {
		t.Fatal(result, e)
	}
	call("a", "GET", "Me/Invoices/"+*result.Invoice, "", 200)
	call("b", "GET", "Me/Invoices/"+*result.Invoice, "", 404)
	if !strings.Contains(call("a", "GET", "wallet", "", 200), v.ID.String()) || strings.Contains(call("b", "GET", "wallet", "", 200), v.ID.String()) {
		t.Fatal("wallet ownership")
	}
	call("b", "GET", "Me/Payments/"+v.ID.String(), "", 404)
	if strings.Contains(call("b", "GET", "Me/Invoices", "", 200), *result.Invoice) {
		t.Fatal("foreign invoice")
	}
}
