package web

import (
	"carvanak/internal/payment"
	"context"
	"encoding/json"
	"github.com/golang-jwt/jwt/v5"
	"github.com/google/uuid"
	"net/http"
	"net/http/httptest"
	"os"
	"reflect"
	"sort"
	"strings"
	"testing"
	"time"
)

// The reference fixture accepts the order at checkout but returns no order
// during orchestration. Exercise production order ownership separately.
type fixtureOrders struct{}

func (fixtureOrders) CheckPayment(context.Context, string, string, payment.Amount) error { return nil }
func (fixtureOrders) PaymentStatus(context.Context, string, int) error                   { return context.Canceled }
func (fixtureOrders) ClosePaid(context.Context, string) error                            { return context.Canceled }

func TestPaymentJWTReference(t *testing.T) {
	t.Run("checkout", func(t *testing.T) { checkPaymentReference(t, "payment-jwt", 147) })
	t.Run("wallet", func(t *testing.T) { checkPaymentReference(t, "payment-wallet-jwt", 15) })
}
func checkPaymentReference(t *testing.T, name string, count int) {
	raw, e := os.ReadFile("testdata/" + name + ".json")
	if e != nil {
		t.Fatal(e)
	}
	var cases []struct {
		Path, Method, Media, Body, Auth, Origin string
		Claims                                  jwt.MapClaims
		Status                                  int
		Result                                  map[string]any
		Headers                                 map[string]string
	}
	if e = json.Unmarshal(raw, &cases); e != nil || len(cases) != count {
		t.Fatal(e, len(cases))
	}
	d, _ := orderFixture(t)
	api := testPaymentAPI(&payment.Service{Store: d, Documents: d, Orders: fixtureOrders{}, WalletEnabled: true, Gateways: map[payment.Provider]payment.Gateway{payment.Sep: &recordingBank{}, payment.IranTarakonesh: &recordingBank{}}})
	api.JWT, e = NewBasketJWT("fixture", "payments", strings.Repeat("x", 64))
	if e != nil {
		t.Fatal(e)
	}
	api.Origins = []string{"https://client.test"}
	h := api.Wrap(http.NotFoundHandler(), d, nil)
	ids := map[string]string{}
	replace := func(s string) string {
		for old, newID := range ids {
			s = strings.ReplaceAll(s, old, newID)
		}
		return s
	}
	for i, c := range cases {
		r := httptest.NewRequest(c.Method, replace(c.Path), strings.NewReader(replace(c.Body)))
		r.Header.Set("Content-Type", c.Media)
		if c.Origin != "" {
			r.Header.Set("Origin", c.Origin)
			if c.Method == "OPTIONS" {
				r.Header.Set("Access-Control-Request-Method", "POST")
				r.Header.Set("Access-Control-Request-Headers", "authorization, content-type")
			}
		}
		auth := c.Auth
		switch auth {
		case "secret":
			auth = "Bearer " + callbackKey
		case "valid", "wrong":
			k := "x"
			if auth == "wrong" {
				k = "y"
			}
			tok, err := jwt.NewWithClaims(jwt.SigningMethodHS256, c.Claims).SignedString([]byte(strings.Repeat(k, 64)))
			if err != nil {
				t.Fatal(err)
			}
			auth = "Bearer " + tok
		}
		if auth != "" {
			r.Header.Set("Authorization", auth)
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		headers := map[string]string{}
		for k, v := range w.Result().Header {
			key := strings.ToLower(k)
			switch key {
			case "content-type":
				headers[key] = strings.Split(v[0], ";")[0]
			case "location", "allow", "www-authenticate", "vary":
				headers[key] = v[0]
			default:
				if strings.HasPrefix(key, "access-control-") {
					headers[key] = v[0]
				}
			}
		}
		for k, v := range c.Headers {
			c.Headers[k] = replace(v)
		}
		got := map[string]any{}
		if w.Body.Len() > 0 {
			if e = json.Unmarshal(w.Body.Bytes(), &got); e != nil {
				t.Fatalf("%d: %s", i+1, w.Body.String())
			}
		}
		delete(got, "traceId")
		if old, ok := c.Result["paymentId"].(string); ok {
			id, _ := got["paymentId"].(string)
			if _, err := uuid.Parse(id); err != nil {
				t.Fatalf("%d: %v", i+1, got)
			}
			ids[old] = id
		}
		if c.Result["receiptId"] == "r" {
			id, _ := got["receiptId"].(string)
			if _, err := uuid.Parse(id); err != nil {
				t.Fatal(err)
			}
			c.Result["receiptId"] = id
		}
		data, _ := json.Marshal(c.Result)
		var want map[string]any
		if e = json.Unmarshal([]byte(replace(string(data))), &want); e != nil {
			t.Fatal(e)
		}
		// ApiFixture enumerates insertion order. The production repository
		// sorts newest first. Check that order before comparing records by ID.
		for n, page := range []map[string]any{got, want} {
			rows, _ := page["items"].([]any)
			var previous time.Time
			for _, row := range rows {
				item := row.(map[string]any)
				created, err := time.Parse(time.RFC3339Nano, item["createdAt"].(string))
				if err != nil {
					t.Fatal(err)
				}
				if n == 0 && !previous.IsZero() && created.After(previous) {
					t.Fatal("not newest first")
				}
				previous = created
				if stamp, ok := item["lastOrchestrationAttemptedAt"].(string); ok {
					if _, err = time.Parse(time.RFC3339Nano, stamp); err != nil {
						t.Fatal(err)
					}
					item["lastOrchestrationAttemptedAt"] = "time"
				}
			}
			sort.Slice(rows, func(i, j int) bool {
				return rows[i].(map[string]any)["id"].(string) < rows[j].(map[string]any)["id"].(string)
			})
		}
		normalizeMarketBasket(t, want)
		normalizeMarketBasket(t, got)
		if w.Code != c.Status || !reflect.DeepEqual(headers, c.Headers) || !reflect.DeepEqual(got, want) {
			t.Errorf("%d %s got %d %v %v want %d %v %v", i+1, c.Path, w.Code, headers, got, c.Status, c.Headers, want)
		}
	}
}
