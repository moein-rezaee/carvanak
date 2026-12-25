package web

import (
	"carvanak/internal/invoice"
	"carvanak/internal/licensing"
	"carvanak/internal/platform/bridge"
	"carvanak/internal/platform/licensekeys"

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

func TestLicensingAPI(t *testing.T) {
	d, b, form, orders := discountFixture(t)
	ctx := t.Context()
	billing := invoice.Service{Store: d, Orders: bridge.Orders{Service: orders}, Customers: orders.Customers, Products: d}
	cart := basketHandler(b, "owner", "basket.self")
	callBasket(t, cart, "POST", selfPath+"/Items", fmt.Sprintf(form, "2"), 200)
	order := callBasket(t, cart, "POST", selfPath+"/Checkout", validCheckout, 200)["orderId"].(string)
	doc, e := billing.FromOrder(ctx, order, false)
	if e != nil {
		t.Fatal(e)
	}
	if e = d.PutSession(ctx, sha256.Sum256([]byte("owner")), time.Now().Unix()+60); e != nil {
		t.Fatal(e)
	}
	dir := t.TempDir()
	s := licensing.Service{Store: d, Secrets: licensekeys.Local{Dir: dir}, Purchases: billing}
	h := WithLicensing(http.NotFoundHandler(), s, d, nil)
	seen := map[string]bool{}
	call := func(who, path string, body any, want int) map[string]any {
		t.Helper()
		op, _, _ := strings.Cut(path, "?")
		data, e := json.Marshal(body)
		if e != nil {
			t.Fatal(e)
		}
		r := httptest.NewRequest(licenseRoutes[op], "/api/"+path, strings.NewReader(string(data)))
		r.Header.Set("Content-Type", "application/json")
		if who == "owner" || who == "csrf" {
			r.AddCookie(&http.Cookie{Name: "carvanak", Value: "owner"})
			if who == "owner" {
				r.Header.Set("X-Carvanak", "1")
			}
		} else {
			r.Header.Set("Authorization", who)
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != want {
			t.Fatalf("%s got %d %s want %d", path, w.Code, w.Body.String(), want)
		}
		if want < 300 {
			seen[op] = true
		}
		var v map[string]any
		if want == 200 {
			if e := json.Unmarshal(w.Body.Bytes(), &v); e != nil {
				t.Fatal(e)
			}
		}
		if strings.Contains(w.Body.String(), "PRIVATE KEY") || op != "licenses/issue" && strings.Contains(w.Body.String(), "activationKey") {
			t.Fatal("secret leaked")
		}
		return v
	}
	for op := range licenseRoutes {
		if op != "licenses/verify" && op != "licenses/activate" && op != "signing-keys/find" {
			call("", op, nil, 401)
		}
	}
	type M = map[string]any
	issue := M{"tenantId": "local", "customerId": doc.Customer, "customerName": "علی + A & B 🛒", "productId": doc.Items[0].ItemID, "invoiceId": doc.ID, "features": " Sale,VIEW,sale ", "maxCompanies": 2, "expiresAtUtc": "2099-01-02T01:02:03.4567890Z"}
	call("csrf", "licenses/issue", issue, 403)
	call("owner", "licenses/issue", issue, 400)
	if _, e = billing.Receipt(ctx, invoice.Receipt{InvoiceID: doc.ID, Date: "2026-01-01", Drafts: []invoice.Draft{{Date: "2026-01-01", Number: "1", BankAccountID: "bank", Amount: *doc.Net}}}, true); e != nil {
		t.Fatal(e)
	}
	issue["productId"] = "other"
	call("owner", "licenses/issue", issue, 400)
	issue["productId"] = doc.Items[0].ItemID
	call("owner", "signing-keys/rotate", M{"tenantId": "../bad"}, 400)
	issue["maxDevices"] = -1
	call("owner", "licenses/issue", issue, 400)
	delete(issue, "maxDevices")
	issued := call("owner", "licenses/issue", issue, 200)
	id := issued["licenseId"].(string)
	code := issued["activationKey"].(string)
	if len(code) != 24 || issued["keyPrefix"] != code[:4] {
		t.Fatal("key format")
	}
	ref := M{"id": id}
	find := call("owner", "licenses/find?id="+id, nil, 200)
	if find["features"] != "sale,view" || find["machineHash"] != nil {
		t.Fatal(find)
	}
	call("owner", "licenses/export?id="+id, nil, 400)
	if call("owner", "licenses/search?status=Active&customerId="+doc.Customer, nil, 200)["totalCount"] != 1.0 {
		t.Fatal("search")
	}
	activate := func(key, hash string, status int) M {
		return call("", "licenses/activate", M{"activationKey": key, "machineHash": hash}, status)
	}
	activate("bad", "m", 400)
	activate(strings.Repeat("X", 20), "m", 400)
	signed := activate(strings.ReplaceAll(strings.ToLower(code), "-", ""), "m", 200)
	activate(code, "m", 200)
	activate(code, "other", 400)
	key := call("", "signing-keys/find?tenantId=local&keyId="+signed["keyId"].(string), nil, 200)
	pub := key["publicKeyPem"].(string)
	data, _ := json.Marshal(signed)
	var offline licensing.Document
	if e = json.Unmarshal(data, &offline); e != nil {
		t.Fatal(e)
	}
	wrong := "other"
	if offline.Check(pub, time.Now(), &wrong).Failure != "MachineMismatch" {
		t.Fatal("machine")
	}
	verify := func(raw string, want string) {
		t.Helper()
		v := call("", "licenses/verify", M{"documentJson": raw}, 200)
		if v["failure"] != want || v["isValid"] != (want == "") {
			t.Fatal(want, v)
		}
	}
	verify(string(data), "")
	verify(strings.Replace(string(data), "sale", "fake", 1), "BadSignature")
	verify(strings.Replace(string(data), signed["keyId"].(string), "missing", 1), "UnknownKey")
	verify(`{"formatVersion":1}`, "UnsupportedFormat")
	call("", "licenses/verify", M{"documentJson": "bad"}, 400)
	call("owner", "signing-keys/rotate", M{"tenantId": "local"}, 200)
	verify(string(data), "")
	if len(call("owner", "signing-keys/search", nil, 200)["items"].([]any)) != 2 {
		t.Fatal("rotation")
	}
	if call("owner", "licenses/export?id="+id, nil, 200)["keyId"] == signed["keyId"] {
		t.Fatal("old signer")
	}
	call("owner", "licenses/amend", M{"id": id, "features": "new", "maxDevices": 0}, 204)
	call("owner", "licenses/renew", M{"id": id, "expiresAtUtc": "2000-01-01T00:00:00Z"}, 400)
	call("owner", "licenses/renew", ref, 204)
	reason := M{"id": id, "reason": "test"}
	call("owner", "licenses/suspend", reason, 204)
	verify(string(data), "Suspended")
	activate(code, "m", 400)
	call("owner", "licenses/resume", ref, 204)
	call("owner", "licenses/unbind", ref, 204)
	activate(code, "other", 200)
	call("owner", "licenses/revoke", reason, 204)
	verify(string(data), "Revoked")
	call("owner", "licenses/resume", ref, 400)
	events := call("owner", "license-events/search?licenseId="+id, nil, 200)
	if events["totalCount"] != 13.0 || len(seen) != 16 {
		t.Fatal(events["totalCount"], len(seen))
	}
	if call("owner", "license-events/search?tenantId=unknown", nil, 200)["totalCount"] != 2.0 {
		t.Fatal("missing audit")
	}
	secret := strings.Repeat("z", 32)
	auth, e := NewBasketJWT("issuer", "license", secret)
	if e != nil {
		t.Fatal(e)
	}
	h = WithLicensing(http.NotFoundHandler(), s, d, auth)
	token := func(role string) string {
		raw, e := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{"sub": "user", "tenant": "other", "role": role, "iss": "issuer", "aud": "license", "exp": time.Now().Unix() + 60}).SignedString([]byte(secret))
		if e != nil {
			t.Fatal(e)
		}
		return "Bearer " + raw
	}
	call("owner", "licenses/find?id="+id, nil, 401)
	call(token("tenant-admin"), "licenses/find?id="+id, nil, 403)
	call(token("admin"), "licenses/search?tenantId=local", nil, 403)
	call(token("operator"), "licenses/find?id="+id, nil, 200)
}
