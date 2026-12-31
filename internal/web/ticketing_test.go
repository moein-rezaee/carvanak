package web

import (
	"carvanak/internal/ticketing"
	"context"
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

type ticketSpy struct {
	calls int
	owner string
}

func (a *ticketSpy) TicketReply(_ context.Context, id string, n int64) { a.calls++; a.owner = id }
func TestTicketAPI(t *testing.T) {
	d, b, form, orders := discountFixture(t)
	ctx := t.Context()
	cart := basketHandler(b, "owner", "basket.self")
	callBasket(t, cart, "POST", selfPath+"/Items", fmt.Sprintf(form, "2"), 200)
	order := callBasket(t, cart, "POST", selfPath+"/Checkout", validCheckout, 200)["orderId"].(string)
	if e := d.PutSession(ctx, sha256.Sum256([]byte("owner")), time.Now().Unix()+60); e != nil {
		t.Fatal(e)
	}
	alerts := new(ticketSpy)
	s := ticketing.Service{Store: d, Orders: orders, Alerts: alerts}
	h := WithTickets(http.NotFoundHandler(), s, d, b.Profiles, func(r *http.Request) (CustomerIdentity, bool) {
		return CustomerIdentity{Subject: "a", VerifiedPhone: testPhone}, r.Header.Get("Authorization") == "buyer"
	}, nil)
	seen := map[string]bool{}
	call := func(who, path, body string, want int) map[string]any {
		t.Helper()
		op, _, _ := strings.Cut(path, "?")
		r := httptest.NewRequest(ticketRoutes[op], "/api/"+path, strings.NewReader(body))
		r.Header.Set("Content-Type", "application/json")
		if who == "admin" || who == "csrf" {
			r.AddCookie(&http.Cookie{Name: "carvanak", Value: "owner"})
			if who == "admin" {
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
		if (who == "buyer" || strings.HasPrefix(path, "ticket-events")) && strings.Contains(w.Body.String(), "secret-note") {
			t.Fatal("note exposed")
		}
		return v
	}
	call("", "my-tickets/search", "", 401)
	call("buyer", "tickets/search", "", 403)
	call("csrf", "tickets/close", "{}", 403)
	create := `{"subject":"تحویل","category":"Technical","priority":"Normal","message":"سلام","attachment":"a.jpg","productSlug":"item"}`
	call("buyer", "my-tickets/create", strings.Replace(create, "سلام", " ", 1), 400)
	call("buyer", "my-tickets/create", strings.Replace(create, "Technical", "None", 1), 400)
	link := strings.TrimSuffix(create, "}") + `,"orderId":"` + order + `"}`
	call("buyer", "my-tickets/create", strings.Replace(link, order, "missing", 1), 404)
	v := call("buyer", "my-tickets/create", link, 200)
	if v["number"] != float64(1) {
		t.Fatal(v)
	}
	id := v["ticketId"].(string)
	body := `{"id":"` + id + `"}`
	msg := strings.TrimSuffix(body, "}") + `,"text":"answer"}`
	note := strings.TrimSuffix(body, "}") + `,"text":"secret-note","isInternal":true}`
	call("admin", "tickets/assign", body, 204)
	call("admin", "tickets/triage", strings.TrimSuffix(body, "}")+`,"category":"Billing","priority":"High"}`, 204)
	if call("admin", "tickets/search?query=%231&priority=High&category=Billing&assigneeId=owner", "", 200)["totalCount"] != float64(1) {
		t.Fatal("filters")
	}
	call("admin", "tickets/release", body, 204)
	if call("admin", "tickets/stats", "", 200)["unassigned"] != float64(1) {
		t.Fatal("stats")
	}
	call("admin", "tickets/reply", note, 200)
	if call("admin", "tickets/search?preview=1", "", 200)["items"].([]any)[0].(map[string]any)["lastText"] != "secret-note" {
		t.Fatal("missing staff preview")
	}
	if _, ok := call("buyer", "my-tickets/search?preview=1", "", 200)["items"].([]any)[0].(map[string]any)["lastText"]; ok {
		t.Fatal("private preview leaked")
	}
	if alerts.calls != 0 {
		t.Fatal("notified note")
	}
	call("admin", "tickets/reply", msg, 200)
	mine := call("buyer", "my-tickets/find?Id="+id, "", 200)
	ticket := mine["ticket"].(map[string]any)
	if ticket["orderId"] != order || alerts.owner != ticket["ownerId"] || alerts.calls != 1 || len(mine["messages"].([]any)) != 2 {
		t.Fatal(mine, alerts)
	}
	if len(call("admin", "tickets/find?id="+id, "", 200)["messages"].([]any)) != 3 {
		t.Fatal("missing note")
	}
	call("buyer", "my-tickets/reply", msg, 200)
	call("buyer", "my-tickets/search?status=AwaitingSupport&pageSize=500", "", 200)
	for _, group := range []string{"my-tickets/", "tickets/"} {
		who := "admin"
		if group == "my-tickets/" {
			who = "buyer"
		}
		call(who, group+"reopen", body, 400)
		call(who, group+"resolve", body, 204)
		call(who, group+"close", body, 204)
		call(who, group+"reply", msg, 400)
		call("admin", "tickets/reply", note, 200)
		call(who, group+"reopen", body, 204)
	}
	if call("admin", "ticket-events/search?ticketId="+id, "", 200)["totalCount"] != float64(15) || len(seen) != 18 {
		t.Fatal(seen)
	}
	key := strings.Repeat("x", 32)
	auth, e := NewBasketJWT("issuer", "ticket", key)
	if e != nil {
		t.Fatal(e)
	}
	h = WithTickets(http.NotFoundHandler(), s, d, b.Profiles, nil, auth)
	token := func(tenant, role, scope string) string {
		raw, e := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{"sub": "other", "name": "Ali", "tenant": tenant, "role": role, "scope": scope, "iss": "issuer", "aud": "ticket", "exp": time.Now().Unix() + 60}).SignedString([]byte(key))
		if e != nil {
			t.Fatal(e)
		}
		return "Bearer " + raw
	}
	call("admin", "tickets/search", "", 401)
	read := "ticketing.read"
	call(token("local", "customer", read), "my-tickets/find?id="+id, "", 404)
	call(token("local", "customer", read), "tickets/find?id="+id, "", 403)
	call(token("other", "admin", read), "tickets/find?id="+id, "", 403)
	call(token("other", "operator", read), "tickets/find?id="+id, "", 200)
	call(token("other", "admin", read), "tickets/search?tenantId=local", "", 403)
	call(token("other", "admin", read), "tickets/close", body, 403)
	other := token("other", "customer", read+" ticketing.write")
	if call(other, "my-tickets/create", strings.NewReplacer(`"Technical"`, "1", `"Normal"`, "2").Replace(create), 200)["number"] != float64(1) {
		t.Fatal("tenant counter")
	}
	call(other, "my-tickets/find?id="+id, "", 404)
}
