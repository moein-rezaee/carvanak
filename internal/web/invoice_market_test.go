package web

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"reflect"
	"strings"
	"testing"
	"time"

	"carvanak/internal/catalog"
	"carvanak/internal/invoice"
	"github.com/golang-jwt/jwt/v5"
	"github.com/google/uuid"
)

type invoiceFixture struct{ doc invoice.Document }

func (f invoiceFixture) InvoiceSource(_ context.Context, id string) (*invoice.Document, error) {
	if id == "missing" {
		return nil, nil
	}
	d := f.doc
	d.Order = &id
	d.Items = append([]invoice.Line(nil), d.Items...)
	return &d, nil
}
func (invoiceFixture) Snapshot(context.Context) (catalog.Snapshot, error) {
	return catalog.Snapshot{Prices: []catalog.PriceDTO{{Item: &catalog.ItemDTO{Id: "product", Title: "sample"}, Fee: catalog.Num(3000)}}}, nil
}
func (invoiceFixture) BasketProfile(_ context.Context, phone string) (string, []string, error) {
	if phone == "u" || phone == "09120000000" {
		return "customer", nil, nil
	}
	return "", nil, nil
}
func (invoiceFixture) CustomerExists(_ context.Context, id string) (bool, error) {
	return id == "customer", nil
}
func TestInvoiceMarketHTTP(t *testing.T) {
	raw, e := os.ReadFile("testdata/invoice.json")
	if e != nil {
		t.Fatal(e)
	}
	var cases []struct {
		Path, Method, Media, Body, Auth, Origin string
		Claims                                  jwt.MapClaims
		Status                                  int
		Result                                  any
		Headers                                 map[string]string
	}
	if e = json.Unmarshal(raw, &cases); e != nil || len(cases) != 181 {
		t.Fatal(e, len(cases))
	}
	d := customerDB(t)
	var source invoiceFixture
	for _, c := range cases {
		if c.Path == "/v1/api/Invoice" && c.Status == 201 {
			if e = json.Unmarshal([]byte(c.Body), &source.doc); e != nil {
				t.Fatal(e)
			}
			break
		}
	}
	s := invoice.Service{Store: d, Customers: source, Products: source, Orders: source}
	a, e := NewBasketJWT("fixture", "invoices", strings.Repeat("x", 64))
	if e != nil {
		t.Fatal(e)
	}
	h := WithInvoices(http.NotFoundHandler(), s, d, nil, a)
	ids := map[string]string{}
	timestamps := map[time.Time]time.Time{}
	replace := func(s string) string {
		for old, newID := range ids {
			s = strings.ReplaceAll(s, old, newID)
		}
		return s
	}
	for i, c := range cases {
		if i == 149 {
			c.Body = strings.Replace(c.Body, `"phoneNumber": "09120000000"`, `"customerId": "customer"`, 1)
		}
		if c.Claims != nil && c.Claims["phone"] != testPhone && c.Claims["sub"] == "u" {
			c.Claims["sub"] = "unlinked"
		}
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
		var got any = map[string]any{}
		if w.Body.Len() > 0 {
			if e = json.Unmarshal(w.Body.Bytes(), &got); e != nil {
				t.Fatalf("%d: %s", i+1, w.Body.String())
			}
		}
		if obj, ok := got.(map[string]any); ok {
			delete(obj, "traceId")
		}
		var normalize func(any, any)
		normalize = func(x, y any) {
			switch want := x.(type) {
			case []any:
				rows, _ := y.([]any)
				for j := range want {
					if j < len(rows) {
						normalize(want[j], rows[j])
					}
				}
			case map[string]any:
				actual, _ := y.(map[string]any)
				for k, v := range want {
					switch k {
					case "id", "invoiceId":
						old, _ := v.(string)
						id, _ := actual[k].(string)
						if _, err := uuid.Parse(id); err != nil {
							continue
						}
						if ids[old] == "" {
							ids[old] = id
						}
						want[k] = ids[old]
					case "date", "purchasedDate":
						stamp, _ := actual[k].(string)
						actualTime, err := time.Parse(time.RFC3339Nano, stamp)
						if err != nil {
							t.Fatal(i+1, err)
						}
						refTime, err := time.Parse(time.RFC3339Nano, v.(string))
						if err != nil {
							t.Fatal(err)
						}
						refTime = refTime.UTC()
						if old, ok := timestamps[refTime]; ok && !old.Equal(actualTime) {
							t.Fatal(i+1, "inconsistent issue date")
						}
						timestamps[refTime] = actualTime
						want[k] = stamp
					default:
						normalize(v, actual[k])
					}
				}
			}
		}
		normalize(c.Result, got)
		for k, v := range c.Headers {
			c.Headers[k] = replace(v)
		}
		// Market returned 501 after persisting the invoice. The local API returns its stable ID.
		if c.Status == 501 && c.Path == "/v1/api/Invoice/BasedOnOrder" {
			doc, err := d.InvoiceForSource(t.Context(), "o")
			if err != nil || doc == nil || w.Code != 201 || !strings.Contains(w.Body.String(), doc.ID) {
				t.Fatalf("invoice response %d %s", w.Code, w.Body.String())
			}
			continue
		}
		if w.Code != c.Status || !reflect.DeepEqual(headers, c.Headers) || !reflect.DeepEqual(got, c.Result) {
			t.Errorf("%d %s got %d %v %v want %d %v %v", i+1, c.Path, w.Code, headers, got, c.Status, c.Headers, c.Result)
		}
	}
	doc, e := d.InvoiceForSource(t.Context(), "o")
	if e != nil || doc == nil {
		t.Fatal("missing invoice after creation", e)
	}
}
