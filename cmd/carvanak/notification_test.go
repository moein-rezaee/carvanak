package main

import (
	"carvanak/internal/platform/sqlite"
	"github.com/SherClockHolmes/webpush-go"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"testing"
)

func TestNotificationConfiguration(t *testing.T) {
	db, e := sqlite.Open(filepath.Join(t.TempDir(), "db"))
	if e != nil {
		t.Fatal(e)
	}
	defer db.Close()
	env := map[string]string{}
	get := func(key string) string { return env[strings.TrimPrefix(key, "CARVANAK_NOTIFICATION_")] }
	if _, e = notifications(http.NotFoundHandler(), db, nil, get, nil); e != nil {
		t.Fatal(e)
	}
	env["FARAPAYAMAK_USERNAME"] = "fixture"
	env["FARAPAYAMAK_PASSWORD"] = "fixture"
	if _, e = notifications(http.NotFoundHandler(), db, nil, get, nil); e == nil {
		t.Fatal("unprotected paid SMS")
	}
	env["INTERNAL_KEY"] = strings.Repeat("x", 32)
	env["SMS_PROVIDER"] = "Kavenegar"
	env["KAVENEGAR_API_KEY"] = "fixture"
	env["KAVENEGAR_SENDER"] = "fixture"
	env["TEMPLATES"] = `{"Otp":{"id":"42"}}`
	priv, pub, e := webpush.GenerateVAPIDKeys()
	if e != nil {
		t.Fatal(e)
	}
	env["VAPID_PUBLIC"] = pub
	env["VAPID_PRIVATE"] = priv
	env["VAPID_SUBSCRIBER"] = "test@example.com"
	h, e := notifications(http.NotFoundHandler(), db, nil, get, nil)
	if e != nil {
		t.Fatal(e)
	}
	for key, status := range map[string]int{"": 403, "wrong": 403, env["INTERNAL_KEY"]: 502} {
		r := httptest.NewRequest("POST", "/v1/api/Notifications/Send", strings.NewReader(`{"phoneNumber":"09120000000","templateKey":"otp","parameters":["123"]}`))
		r.Header.Set("Content-Type", "application/json")
		r.Header.Set("X-Carvanak-Notification-Key", key)
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != status || status == 502 && !strings.Contains(w.Body.String(), "Message is required") {
			t.Fatal(w.Code, w.Body.String())
		}
	}
	env["VAPID_PUBLIC"] = "wrong"
	if _, e = notifications(http.NotFoundHandler(), db, nil, get, nil); e == nil {
		t.Fatal("mismatched VAPID keys")
	}
}
