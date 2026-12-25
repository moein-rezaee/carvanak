package web

import (
	"bytes"
	"carvanak/internal/catalog"
	"carvanak/internal/licensing"
	"carvanak/internal/platform/licensekeys"
	"carvanak/internal/referral"
	"carvanak/internal/ticketing"
	"context"
	"encoding/json"
	"github.com/golang-jwt/jwt/v5"
	"github.com/google/uuid"
	"net/http"
	"net/http/httptest"
	"os"
	"reflect"
	"regexp"
	"strings"
	"testing"
	"time"
)

func TestPublicContracts(t *testing.T) {
	checkBoundary(t, "public_contracts", 59, nil)
}
func TestAuthenticatedContracts(t *testing.T) {
	auth, err := NewBasketJWT("fixture", "shop", strings.Repeat("x", 64))
	if err != nil {
		t.Fatal(err)
	}
	checkBoundary(t, "auth_contracts", 58, auth)
	checkBoundary(t, "auth_flows", 50, auth)
}
func checkBoundary(t *testing.T, file string, count int, auth *BasketJWT) {
	raw, err := os.ReadFile("testdata/" + file + ".json")
	if err != nil {
		t.Fatal(err)
	}
	var cases []struct {
		Method, Route, Challenge, Module string
		Status                           int
		Input                            json.RawMessage
		Body                             map[string]any
	}
	if err = json.Unmarshal(raw, &cases); err != nil || len(cases) != count {
		t.Fatal(err, len(cases))
	}
	db := customerDB(t)
	h := WithLicensing(http.NotFoundHandler(), licensing.Service{Store: db, Secrets: licensekeys.Local{Dir: t.TempDir()}}, db, auth)
	h = WithTickets(h, ticketing.Service{Store: db}, db, nil, nil, auth)
	h = WithReferrals(h, referral.Service{Store: db, Purchases: contractPurchases{}}, db, nil, nil, auth)
	vars := map[string]string{}
	for _, c := range cases {
		for k, v := range vars {
			if strings.HasSuffix(k, "Id") || k == "@code" {
				c.Route = strings.ReplaceAll(c.Route, k, v)
				c.Input = bytes.ReplaceAll(c.Input, []byte(k), []byte(v))
			}
		}
		t.Run(c.Route, func(t *testing.T) {
			r := httptest.NewRequest(c.Method, "/api/"+c.Route, nil)
			if c.Method != "GET" {
				r = httptest.NewRequest(c.Method, "/api/"+c.Route, bytes.NewReader(c.Input))
				r.Header.Set("Content-Type", "application/json")
			}
			if auth != nil {
				scope := c.Module + ".read"
				if c.Method != "GET" {
					scope = c.Module + ".write"
				}
				token, err := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{"sub": "svc-test", "tenant": "local", "role": "admin", "scope": scope, "iss": "fixture", "aud": "shop", "exp": 2051222400}).SignedString([]byte(strings.Repeat("x", 64)))
				if err != nil {
					t.Fatal(err)
				}
				r.Header.Set("Authorization", "Bearer "+token)
			}
			w := httptest.NewRecorder()
			h.ServeHTTP(w, r)
			var got map[string]any
			if w.Body.Len() > 0 {
				if err := json.Unmarshal(w.Body.Bytes(), &got); err != nil {
					t.Fatal(err)
				}
				if w.Code >= 400 && got["traceId"] == nil {
					t.Fatal("missing traceId")
				}
				delete(got, "traceId")
			}
			if strings.HasPrefix(c.Route, "licenses/export?") && w.Code == 200 {
				doc, _ := json.Marshal(map[string]string{"documentJson": w.Body.String()})
				req := httptest.NewRequest("POST", "/api/licenses/verify", bytes.NewReader(doc))
				req.Header.Set("Content-Type", "application/json")
				res := httptest.NewRecorder()
				h.ServeHTTP(res, req)
				var check struct{ IsValid bool }
				if res.Code != 200 || json.Unmarshal(res.Body.Bytes(), &check) != nil || !check.IsValid {
					t.Fatal("export failed signature verification")
				}
			}
			if file == "auth_flows" {
				canonicalFlow(t, c.Module, vars, c.Body, got)
			}
			if w.Code != c.Status || w.Header().Get("WWW-Authenticate") != c.Challenge || !reflect.DeepEqual(got, c.Body) {
				t.Errorf("got %d %v %v, want %d %s %v", w.Code, w.Header(), got, c.Status, c.Challenge, c.Body)
			}
		})
	}
}

func canonicalFlow(t *testing.T, module string, vars map[string]string, want, got any) {
	t.Helper()
	switch w := want.(type) {
	case map[string]any:
		g, _ := got.(map[string]any)
		prefix := g["keyPrefix"]
		for key, val := range w {
			if _, ok := val.(string); !ok {
				canonicalFlow(t, module, vars, val, g[key])
				continue
			}
			tag := val.(string)
			actual, _ := g[key].(string)
			if strings.Contains(tag, "serial=@serial;") {
				w[key] = strings.Replace(tag, "@serial", vars["@serial"], 1)
				continue
			}
			if !strings.HasPrefix(tag, "@") {
				continue
			}
			switch tag {
			case "@timestamp":
				if _, err := time.Parse(time.RFC3339Nano, actual); err != nil {
					t.Fatal(key, err)
				}
			case "@signature":
				if actual == "" {
					t.Fatal("missing signature")
				}
			case "@pem":
				if !strings.Contains(actual, "BEGIN PUBLIC KEY") {
					t.Fatal("missing public key")
				}
			case "@activation":
				if len(actual) != 24 || actual[:4] != prefix {
					t.Fatal("invalid activation format")
				}
			case "@code":
				if !regexp.MustCompile("^[A-HJ-NP-Z2-9]{8}$").MatchString(actual) {
					t.Fatal("invalid referral code")
				}
			case "@rotatedKeyId", "@keyId", "@keyPrefix", "@serial":
				if actual == "" {
					t.Fatal("empty", key)
				}
			default:
				if uuid.Validate(actual) != nil {
					t.Fatal("invalid", key)
				}
			}
			if tag != "@timestamp" && tag != "@pem" && tag != "@activation" {
				name := tag
				if strings.HasPrefix(tag, "@id") {
					name = module + tag
				}
				if old, ok := vars[name]; ok && old != actual {
					t.Fatal("inconsistent", key)
				}
				vars[name] = actual
			}
			g[key] = tag
		}
	case []any:
		a, _ := got.([]any)
		if len(a) != len(w) {
			t.Fatal("unexpected row count", len(a), len(w))
		}
		for i := range a {
			canonicalFlow(t, module, vars, w[i], a[i])
		}
	}
}

type contractPurchases struct{}

func (contractPurchases) PaidPurchase(_ context.Context, id string) (referral.Purchase, error) {
	amounts := map[string]int64{"purchase-1": 100000, "purchase-2": 200000}
	n, ok := amounts[id]
	if !ok {
		return referral.Purchase{}, referral.Missing
	}
	return referral.Purchase{ID: id, Customer: "buyer", Amount: catalog.Num(n)}, nil
}

func TestAttributionRejectsUnverifiedPurchaseFields(t *testing.T) {
	s := referral.Service{Purchases: contractPurchases{}}
	for _, item := range []struct {
		buyer  string
		amount int64
	}{{"other", 100000}, {"buyer", 200000}} {
		if _, err := s.RecordVerified(t.Context(), "purchase-1", "code", item.buyer, catalog.Num(item.amount)); err != referral.Invalid {
			t.Fatal(err)
		}
	}
}
