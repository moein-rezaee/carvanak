package web

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"reflect"
	"strings"
	"testing"
	"time"

	"carvanak/internal/catalog"
	"carvanak/internal/customer"
	"carvanak/internal/identity"
	"github.com/golang-jwt/jwt/v5"
	"github.com/google/uuid"
)

func marketToken(t *testing.T, name string, now int64) string {
	t.Helper()
	key := strings.Repeat("x", 64)
	c := jwt.MapClaims{"sub": "a", "scope": "basket.self", "phone": testPhone, "iss": "market-test", "aud": "basket-test", "exp": now + 3600}
	switch name {
	case "malformed":
		return "bad"
	case "wrong-key":
		key = strings.Repeat("y", 64)
	case "issuer":
		c["iss"] = "other"
	case "audience":
		c["aud"] = "other"
	case "no-exp":
		delete(c, "exp")
	case "expired":
		c["exp"] = now - 300
	case "future":
		c["nbf"] = now + 300
	case "combined":
		c["scope"] = "basket.self basket.write"
	case "case":
		c["scope"] = "Basket.Self"
	case "db", "conflict":
		c["sub"] = name
	case "grace":
		c["exp"] = now - 15
	case "array":
		c["scope"] = []string{"other", "basket.self"}
		c["aud"] = []string{"other", "basket-test"}
	case "admin":
		c["scope"] = ""
		c["role"] = "SuperAdmin"
	case "read", "page":
		c["scope"] = "basket.write"
	}
	v, err := jwt.NewWithClaims(jwt.SigningMethodHS256, c).SignedString([]byte(key))
	if err != nil {
		t.Fatal(err)
	}
	return v
}

func TestBasketMarketJWT(t *testing.T) {
	d, s, _, addr := basketFixture(t)
	probe := &checkoutProbe{}
	s.Orders = probe
	s.Payments = probe
	a, err := NewBasketJWT("market-test", "basket-test", strings.Repeat("x", 64))
	if err != nil {
		t.Fatal(err)
	}
	h := NewWithBasketJWT(identity.Service{Store: d}, catalog.Service{Store: d}, "", false, customer.Service{Store: d}, LocalCustomer(d), a, s)
	// Exercise the real SQLite driver: aborted insert and zero affected rows.
	_, err = d.Exec(`CREATE TRIGGER fail_insert BEFORE INSERT ON basket_baskets WHEN NEW.user_id='db' BEGIN SELECT RAISE(ABORT,'private failure'); END;
 CREATE TRIGGER race_insert BEFORE INSERT ON basket_baskets WHEN NEW.user_id='conflict' BEGIN SELECT RAISE(IGNORE); END;`)
	if err != nil {
		t.Fatal(err)
	}
	raw, err := os.ReadFile("testdata/basket_jwt.json")
	if err != nil {
		t.Fatal(err)
	}
	var rows []struct {
		Case, Method, Path, Challenge string
		Body                          json.RawMessage
		Status                        int
		Result                        map[string]any
	}
	if err = json.Unmarshal(raw, &rows); err != nil || len(rows) != 31 {
		t.Fatal(err, len(rows))
	}
	ids := map[string]string{"20000000-0000-4000-8000-000000000001": addr}
	for _, tc := range rows {
		path := tc.Path
		body := string(tc.Body)
		for from, to := range ids {
			path = strings.ReplaceAll(path, from, to)
			body = strings.ReplaceAll(body, from, to)
		}
		if body == "null" {
			body = ""
		}
		r := httptest.NewRequest(tc.Method, "/v1/api/"+path, strings.NewReader(body))
		now := time.Now().Unix()
		r.Header.Set("Authorization", "Bearer "+marketToken(t, tc.Case, now))
		r.Header.Set("Content-Type", "application/json")
		if tc.Case == "persist" {
			if _, err = d.Exec("CREATE TRIGGER stale_checkout BEFORE UPDATE ON basket_baskets BEGIN SELECT RAISE(IGNORE); END"); err != nil {
				t.Fatal(err)
			}
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if tc.Case == "persist" {
			if _, err = d.Exec("DROP TRIGGER stale_checkout"); err != nil {
				t.Fatal(err)
			}
			if probe.count != 0 {
				t.Fatal("order created despite failed persistence")
			}
		}
		challenge := tc.Challenge
		if tc.Case == "expired" || tc.Case == "future" {
			// The capture and replay clocks differ. Preserve the exact message
			// and format while anchoring the timestamp to the issued JWT.
			const layout = "01/02/2006 15:04:05"
			_, rest, found := strings.Cut(challenge, "'")
			stamp, _, closed := strings.Cut(rest, "'")
			if _, err := time.Parse(layout, stamp); !found || !closed || err != nil {
				t.Fatalf("invalid reference timestamp in %q", challenge)
			}
			offset := int64(-300)
			if tc.Case == "future" {
				offset = 300
			}
			challenge = strings.Replace(challenge, stamp, time.Unix(now+offset, 0).UTC().Format(layout), 1)
		}
		if w.Code != tc.Status || w.Header().Get("WWW-Authenticate") != challenge {
			t.Fatalf("%s: %d %v %s", tc.Case, w.Code, w.Header(), w.Body.String())
		}
		if len(tc.Result) == 0 {
			if w.Body.Len() != 0 {
				t.Fatal(tc.Case, w.Body.String())
			}
			continue
		}
		var got map[string]any
		if err = json.Unmarshal(w.Body.Bytes(), &got); err != nil {
			t.Fatal(err)
		}
		if tc.Status >= 400 {
			if got["traceId"] == nil {
				t.Fatal(tc.Case)
			}
			delete(got, "traceId")
		}
		// Associate generated IDs once. Later paths and response references must agree.
		if tc.Case == "grace" || tc.Case == "add1" {
			ids[tc.Result["id"].(string)] = got["id"].(string)
		}
		if tc.Case == "add" || tc.Case == "add1" || tc.Case == "add2" {
			line := func(m map[string]any) string { return m["items"].([]any)[0].(map[string]any)["id"].(string) }
			ids[line(tc.Result)] = line(got)
		}
		if tc.Case == "checkout1" || tc.Case == "checkout2" {
			ids[tc.Result["orderId"].(string)] = got["orderId"].(string)
		}
		ref, _ := json.Marshal(tc.Result)
		for from, to := range ids {
			if _, err := uuid.Parse(to); err != nil {
				t.Fatal(err)
			}
			ref = bytes.ReplaceAll(ref, []byte(from), []byte(to))
		}
		var want map[string]any
		if err = json.Unmarshal(ref, &want); err != nil {
			t.Fatal(err)
		}
		normalizeMarketBasket(t, want)
		normalizeMarketBasket(t, got)
		if !reflect.DeepEqual(got, want) {
			t.Fatalf("%s got %v want %v", tc.Case, got, want)
		}
	}
	if probe.count != 2 {
		t.Fatal(probe.count)
	}
}

func normalizeMarketBasket(t *testing.T, v any) {
	switch m := v.(type) {
	case map[string]any:
		for k, x := range m {
			switch k {
			case "createdAt", "updatedAt":
				if _, err := time.Parse(time.RFC3339Nano, x.(string)); err != nil {
					t.Fatal(err)
				}
				m[k] = "time"
			case "productSnapshot":
				var obj any
				if err := json.Unmarshal([]byte(x.(string)), &obj); err != nil {
					t.Fatal(err)
				}
				m[k] = obj
			default:
				normalizeMarketBasket(t, x)
			}
		}
	case []any:
		for _, x := range m {
			normalizeMarketBasket(t, x)
		}
	}
}

func TestBasketJWTConfiguration(t *testing.T) {
	if v, err := NewBasketJWT("", "", ""); err != nil || v != nil {
		t.Fatal(err)
	}
	for _, args := range [][3]string{{"issuer", "aud", "short"}, {"", "aud", strings.Repeat("x", 32)}, {"issuer", "", strings.Repeat("x", 32)}} {
		if _, err := NewBasketJWT(args[0], args[1], args[2]); err == nil {
			t.Fatal("accepted incomplete configuration")
		}
	}
}

func TestBasketJWTStrictMode(t *testing.T) {
	a, err := NewBasketJWT("market-test", "basket-test", strings.Repeat("x", 64))
	if err != nil {
		t.Fatal(err)
	}
	_, s, _, _ := basketFixture(t)
	h := basketHTTP(s, func(*http.Request) (CustomerIdentity, bool) {
		t.Fatal("unexpected session fallback")
		return CustomerIdentity{}, false
	}, nil, http.NotFound, a)
	for _, tc := range []struct {
		token  string
		status int
	}{{"", 401}, {"bad", 401}, {marketToken(t, "grace", time.Now().Unix()), 403}} {
		r := httptest.NewRequest("GET", "/v1/api/Basket/Paged", nil)
		if tc.token != "" {
			r.Header.Set("Authorization", "Bearer "+tc.token)
		}
		w := httptest.NewRecorder()
		h(w, r)
		if w.Code != tc.status {
			t.Fatal(w.Code)
		}
	}
}
