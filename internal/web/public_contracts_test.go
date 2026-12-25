package web

import (
	"bytes"
	"carvanak/internal/licensing"
	"carvanak/internal/platform/licensekeys"
	"carvanak/internal/referral"
	"carvanak/internal/ticketing"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"reflect"
	"testing"
)

func TestPublicContracts(t *testing.T) {
	raw, err := os.ReadFile("testdata/public_contracts.json")
	if err != nil {
		t.Fatal(err)
	}
	var cases []struct {
		Method, Route, Challenge string
		Status                   int
		Input                    json.RawMessage
		Body                     map[string]any
	}
	if err = json.Unmarshal(raw, &cases); err != nil || len(cases) != 59 {
		t.Fatal(err, len(cases))
	}
	db := customerDB(t)
	h := WithLicensing(http.NotFoundHandler(), licensing.Service{Store: db, Secrets: licensekeys.Local{Dir: t.TempDir()}}, db, nil)
	h = WithTickets(h, ticketing.Service{Store: db}, db, nil, nil, nil)
	h = WithReferrals(h, referral.Service{Store: db}, db, nil, nil, nil)
	for _, c := range cases {
		t.Run(c.Route, func(t *testing.T) {
			r := httptest.NewRequest(c.Method, "/api/"+c.Route, nil)
			if c.Method != "GET" {
				r = httptest.NewRequest(c.Method, "/api/"+c.Route, bytes.NewReader(c.Input))
				r.Header.Set("Content-Type", "application/json")
			}
			w := httptest.NewRecorder()
			h.ServeHTTP(w, r)
			var got map[string]any
			if w.Body.Len() > 0 {
				if err := json.Unmarshal(w.Body.Bytes(), &got); err != nil {
					t.Fatal(err)
				}
				if got["traceId"] == nil {
					t.Fatal("missing traceId")
				}
				delete(got, "traceId")
			}
			if w.Code != c.Status || w.Header().Get("WWW-Authenticate") != c.Challenge || !reflect.DeepEqual(got, c.Body) {
				t.Errorf("got %d %v %v, want %d %s %v", w.Code, w.Header(), got, c.Status, c.Challenge, c.Body)
			}
		})
	}
}
