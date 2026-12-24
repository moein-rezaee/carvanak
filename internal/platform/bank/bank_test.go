package bank

import (
	"carvanak/internal/catalog"
	"carvanak/internal/payment"
	"context"
	"encoding/json"
	"errors"
	"github.com/google/uuid"
	"io"
	"net/http"
	"strings"
	"testing"
)

type transport func(*http.Request) string

func (f transport) RoundTrip(r *http.Request) (*http.Response, error) {
	return &http.Response{StatusCode: 200, Body: io.NopCloser(strings.NewReader(f(r)))}, nil
}
func TestIran(t *testing.T) {
	auth := 0
	g := IranTarakonesh{Base: "https://bank.test", ClientID: "app", Secret: "sample", Basic: "basic", Merchant: "merchant", AccessKey: "key", Client: Client()}
	g.Client.Transport = transport(func(r *http.Request) string {
		if r.URL.Path == "/Auth/token" {
			auth++
			if r.Header.Get("Authorization") != "Basic basic" || r.FormValue("client_id") != "app" || r.FormValue("client_secret") != "sample" || r.FormValue("grant_type") != "client_credentials" {
				t.Fatal("auth")
			}
			return `{"access_token":"access","expires_in":3600}`
		}
		var m map[string]any
		if r.URL.Path != "/Merchant/InvoiceHDMerchants" || r.Header.Get("Authorization") != "Bearer access" || r.Header.Get("AccessKey") != "key" || json.NewDecoder(r.Body).Decode(&m) != nil || m["mobile"] != "09120000000" || m["amount"] != float64(2000) || m["merchantCode"] != "merchant" || m["cellOp"] != "MTN" {
			t.Fatal(m)
		}
		return `{"isSuccess":true,"statusCode":200,"refNum":982345678901234567,"message":"https://bank.test/pay"}`
	})
	p := payment.Payment{Amount: catalog.Num(2000)}
	for range 2 {
		token, url, e := g.Start(t.Context(), p, "9120000000")
		if e != nil || token != "982345678901234567" || url != "https://bank.test/pay" || auth != 1 {
			t.Fatal(token, url, e)
		}
		p.Token = &token
		if _, e = g.Verify(t.Context(), p, "other"); e == nil {
			t.Fatal("wrong reference")
		}
	}
}
func TestSep(t *testing.T) {
	p := payment.Payment{ID: uuid.New(), Amount: catalog.Num(2000)}
	id := strings.ReplaceAll(p.ID.String(), "-", "")
	g := Sep{Base: "https://bank.test", Terminal: "123", Callback: "https://shop.test/return", Client: Client()}
	reply := ""
	g.Client.Transport = transport(func(r *http.Request) string {
		var m map[string]any
		if json.NewDecoder(r.Body).Decode(&m) != nil {
			t.Fatal("body")
		}
		if r.URL.Path == "/OnlinePG/OnlinePG" {
			if m["ResNum"] != id || m["TerminalId"] != "123" || m["Amount"] != float64(2000) || m["RedirectUrl"] != g.Callback {
				t.Fatal(m)
			}
			return `{"status":1,"token":"a+b"}`
		}
		if r.URL.Path != "/verifyTxnRandomSessionkey/ipg/VerifyTransaction" || m["RefNum"] != "ref" || m["TerminalNumber"] != "123" {
			t.Fatal(m)
		}
		return reply
	})
	ctx := context.Background()
	if _, url, e := g.Start(ctx, p, ""); e != nil || !strings.HasSuffix(url, "token=a%2Bb") {
		t.Fatal(url, e)
	}
	if _, e := g.Verify(ctx, p, "ref"); !errors.Is(e, payment.ErrUncertain) {
		t.Fatal(e)
	}
	reply = `{"ResultCode":0,"TransactionDetail":{"OrginalAmount":2000,"TRACENO":42,"ResNum":"` + id + `"}}`
	if v, e := g.Verify(ctx, p, "ref"); e != nil || v != "42" {
		t.Fatal(v, e)
	}
	p.ID = uuid.New()
	if _, e := g.Verify(ctx, p, "ref"); e == nil {
		t.Fatal("wrong payment")
	}
}

func TestBankDoesNotTruncateRials(t *testing.T) {
	var p payment.Payment
	if err := json.Unmarshal([]byte(`{"amount":5000.5}`), &p); err != nil {
		t.Fatal(err)
	}
	for _, g := range []payment.Gateway{&Sep{}, &IranTarakonesh{}} {
		if _, _, err := g.Start(t.Context(), p, ""); err == nil || err.Error() != "Amount must be in whole Rials." {
			t.Fatal(err)
		}
	}
}
