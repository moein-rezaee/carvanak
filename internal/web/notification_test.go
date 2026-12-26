package web

import (
	"carvanak/internal/notification"
	"context"
	"encoding/json"
	"github.com/golang-jwt/jwt/v5"
	"github.com/google/uuid"
	"net/http"
	"net/http/httptest"
	"os"
	"reflect"
	"strings"
	"testing"
	"time"
)

type notifyFixture struct{}

func (notifyFixture) PublicKey() string { return "fixture" }
func (notifyFixture) Deliver(context.Context, notification.Subscription, notification.Payload) (bool, error) {
	return true, nil
}
func (notifyFixture) Send(context.Context, string, string, []string) notification.SMSResult {
	id := "123"
	return notification.SMSResult{Success: true, MessageID: &id}
}
func TestNotificationMarketHTTP(t *testing.T) {
	raw, e := os.ReadFile("testdata/notification.json")
	if e != nil {
		t.Fatal(e)
	}
	var cases []struct {
		Path, Method, Role, Body string
		Overrides                jwt.MapClaims
		Status                   int
		Result                   map[string]any
		Headers                  map[string]string
	}
	if e = json.Unmarshal(raw, &cases); e != nil || len(cases) != 82 {
		t.Fatal(e, len(cases))
	}
	db := customerDB(t)
	secret := strings.Repeat("x", 64)
	auth, e := NewBasketJWT("fixture", "notify", secret)
	if e != nil {
		t.Fatal(e)
	}
	s := notification.Service{Store: db, Push: notifyFixture{}, SMS: notifyFixture{}, Templates: map[string]notification.Template{"otp": {ID: "42"}}}
	h := WithNotifications(http.NotFoundHandler(), s, db, nil, auth, "")
	ids := map[string]string{}
	for i, c := range cases {
		r := httptest.NewRequest(c.Method, c.Path, strings.NewReader(c.Body))
		r.Header.Set("Content-Type", "application/json")
		r.Header.Set("Origin", "https://client.test")
		if c.Method == "OPTIONS" {
			r.Header.Set("Access-Control-Request-Method", "POST")
		}
		// Keep ownership constant across creation, renewal and removal.
		if i == 17 || i == 35 {
			c.Role = "SuperAdmin"
		}
		if c.Role != "" {
			claims := jwt.MapClaims{"sub": "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa", "phone_number": "09120000000", "role": c.Role, "iss": "fixture", "aud": "notify", "exp": 2051222400}
			for k, v := range c.Overrides {
				claims[k] = v
			}
			token, err := jwt.NewWithClaims(jwt.SigningMethodHS256, claims).SignedString([]byte(secret))
			if err != nil {
				t.Fatal(err)
			}
			r.Header.Set("Authorization", "Bearer "+token)
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		for k, v := range c.Headers {
			if strings.Split(w.Header().Get(k), ";")[0] != v {
				t.Errorf("%d %s %s want %s", i, k, w.Header().Get(k), v)
			}
		}
		var got map[string]any
		if w.Body.Len() > 0 {
			if err := json.Unmarshal(w.Body.Bytes(), &got); err != nil {
				t.Fatal(i, err)
			}
		}
		delete(got, "traceId")
		for _, k := range []string{"id", "subscriptionId", "updatedAt"} {
			if expected, ok := c.Result[k].(string); ok && expected != uuid.Nil.String() {
				actual, _ := got[k].(string)
				if k == "updatedAt" {
					if _, e := time.Parse(time.RFC3339Nano, actual); e != nil {
						t.Fatal(e)
					}
				} else if uuid.Validate(actual) != nil || actual == uuid.Nil.String() {
					t.Fatal(i, k, actual)
				}
				if ids[expected] == "" {
					ids[expected] = actual
				}
				c.Result[k] = ids[expected]
			}
		}
		if w.Code != c.Status || !reflect.DeepEqual(got, c.Result) {
			t.Errorf("%d %s got %d %v want %d %v", i, c.Path, w.Code, got, c.Status, c.Result)
		}
	}
}

func TestNotificationBindingOwnership(t *testing.T) {
	owner := uuid.New()
	other := uuid.New()
	for _, verified := range []bool{false, true} {
		db := customerDB(t)
		h := WithNotifications(http.NotFoundHandler(), notification.Service{Store: db}, db, func(*http.Request) (CustomerIdentity, bool) {
			return CustomerIdentity{Subject: owner.String(), VerifiedPhone: testPhone}, verified
		}, nil, "")
		r := httptest.NewRequest("POST", "/v1/api/Push/subscribe", strings.NewReader(`{"userId":"`+other.String()+`","endpoint":"https://example.test","keys":{"auth":"a","p256dh":"b"}}`))
		r.Header.Set("Content-Type", "application/json")
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		subs, e := db.ActiveSubscriptions(t.Context(), nil, "")
		if e != nil || w.Code != 200 || len(subs) != 1 {
			t.Fatal(e, w.Code, subs)
		}
		if verified {
			if subs[0].User == nil || *subs[0].User != owner || subs[0].Phone != testPhone {
				t.Fatal(subs)
			}
		} else if subs[0].User != nil || subs[0].Phone != "" {
			t.Fatal(subs)
		}
	}
}

func TestSubscriptionIsolation(t *testing.T) {
	db := customerDB(t)
	owner, other := uuid.NewString(), uuid.NewString()
	call := func(subject, op string, want int) {
		h := WithNotifications(http.NotFoundHandler(), notification.Service{Store: db}, db, func(*http.Request) (CustomerIdentity, bool) { return CustomerIdentity{Subject: subject}, subject != "" }, nil, "")
		r := httptest.NewRequest("POST", "/v1/api/Push/"+op, strings.NewReader(`{"endpoint":"https://example.test/only","keys":{"auth":"a","p256dh":"b"}}`))
		r.Header.Set("Content-Type", "application/json")
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != want {
			t.Fatalf("%s got %d want %d", op, w.Code, want)
		}
	}
	call(owner, "subscribe", 200)
	for _, who := range []string{"", other} {
		call(who, "subscribe", 404)
		call(who, "unsubscribe", 404)
	}
	call(owner, "subscribe", 200)
	call(owner, "unsubscribe", 200)
}
