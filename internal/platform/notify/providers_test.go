package notify

import (
	"carvanak/internal/notification"
	"crypto/ecdh"
	"crypto/rand"
	"encoding/base64"
	"encoding/json"
	"github.com/SherClockHolmes/webpush-go"
	"io"
	"net/http"
	"strings"
	"testing"
)

type transport func(*http.Request) (*http.Response, error)

func (f transport) RoundTrip(r *http.Request) (*http.Response, error) { return f(r) }
func TestSMSAdapter(t *testing.T) {
	s := Farapayamak{Username: "synthetic", Password: "fixture", Client: &http.Client{Transport: transport(func(r *http.Request) (*http.Response, error) {
		var q map[string]any
		if e := json.NewDecoder(r.Body).Decode(&q); e != nil || q["bodyId"] != float64(42) || q["text"] != "1;2;3;4" || q["to"] != "09120000000" || r.URL.Host != "rest.payamak-panel.com" {
			t.Fatal(e, q)
		}
		return &http.Response{StatusCode: 200, Body: io.NopCloser(strings.NewReader(`{"RetStatus":1,"Value":"1234567"}`))}, nil
	})}}
	out := s.Send(t.Context(), "09120000000", "42", []string{"1", "2", "3", "4"})
	if !out.Success || *out.MessageID != "1234567" {
		t.Fatal(out)
	}
	for _, v := range []string{"18", `{"RetStatus":1,"Value":"18"}`} {
		if r := parseSMS(v); r.Success || r.ErrorCode == nil || *r.ErrorCode != "18" {
			t.Fatal(r)
		}
	}
	for _, v := range []string{"1#12345", "12345"} {
		if r := parseSMS(v); !r.Success || *r.MessageID != "12345" {
			t.Fatal(r)
		}
	}
}
func TestWebPushAdapter(t *testing.T) {
	priv, pub, e := webpush.GenerateVAPIDKeys()
	if e != nil {
		t.Fatal(e)
	}
	device, e := ecdh.P256().GenerateKey(rand.Reader)
	if e != nil {
		t.Fatal(e)
	}
	sent := 0
	p := WebPush{Public: pub, Private: priv, Subscriber: "test@example.com", Client: &http.Client{Transport: transport(func(r *http.Request) (*http.Response, error) {
		sent++
		body, e := io.ReadAll(r.Body)
		if e != nil || len(body) == 0 || strings.Contains(string(body), "synthetic payload") || r.Header.Get("TTL") != "86400" || r.Header.Get("Authorization") == "" {
			t.Fatal("invalid encrypted request")
		}
		return &http.Response{StatusCode: 201, Body: http.NoBody}, nil
	})}}
	enc := base64.RawURLEncoding.EncodeToString
	sub := notification.Subscription{Endpoint: "https://fcm.googleapis.com/test", Auth: enc(make([]byte, 16)), P256dh: enc(device.PublicKey().Bytes())}
	payload := notification.Payload{Title: "synthetic payload", Category: "order", Data: map[string]any{"url": "/x"}}
	if ok, e := p.Deliver(t.Context(), sub, payload); !ok || e != nil || sent != 1 {
		t.Fatal(ok, e, sent)
	}
	for _, ep := range []string{"https://localhost/a", "https://fcm.googleapis.com.example.org", "http://fcm.googleapis.com", "https://fcm.googleapis.com@localhost/a"} {
		sub.Endpoint = ep
		if ok, _ := p.Deliver(t.Context(), sub, payload); ok || sent != 1 {
			t.Fatal(ep)
		}
	}
}
