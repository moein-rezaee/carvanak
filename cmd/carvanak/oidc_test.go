package main

import (
	"carvanak/internal/catalog"
	"carvanak/internal/customer"
	"carvanak/internal/identity"
	"carvanak/internal/web"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"testing"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/oauth2"
)

func TestOIDCDiscoveryAndSession(t *testing.T) {
	_, _, e := web.ConfigureInstallation("identity", "", false)
	mustOK(t, e)
	defer web.ConfigureInstallation("all", "", false)
	db := hybridDB(t)
	mux := http.NewServeMux()
	provider := httptest.NewTLSServer(mux)
	defer provider.Close()
	issuer := provider.URL
	tr, k, _ := fixtureKeys(t, issuer)
	keys, e := os.ReadFile(tr.JWKS)
	mustOK(t, e)
	c := loginConfig{Issuer: issuer, ClientID: "panel", Callback: "https://shop.example/admin/auth/callback", Links: map[string]string{"known": "owner"}}
	mux.HandleFunc("GET /.well-known/openid-configuration", func(w http.ResponseWriter, r *http.Request) {
		json.NewEncoder(w).Encode(map[string]any{"issuer": issuer, "authorization_endpoint": issuer + "/auth", "token_endpoint": issuer + "/token", "jwks_uri": issuer + "/keys", "id_token_signing_alg_values_supported": []string{"RS256"}})
	})
	mux.HandleFunc("GET /keys", func(w http.ResponseWriter, r *http.Request) { w.Write(keys) })
	var challenge, nonce string
	codes := map[string]bool{}
	mux.HandleFunc("POST /token", func(w http.ResponseWriter, r *http.Request) {
		code := r.FormValue("code")
		if codes[code] || oauth2.S256ChallengeFromVerifier(r.FormValue("code_verifier")) != challenge || r.FormValue("redirect_uri") != c.Callback {
			w.WriteHeader(400)
			return
		}
		codes[code] = true
		n := nonce
		if code == "badnonce" {
			n = "wrong"
		}
		id := signedTest(t, k, jwt.MapClaims{"sub": code, "iss": issuer, "aud": "panel", "iat": time.Now().Unix(), "exp": time.Now().Unix() + 60, "nonce": n}, "JWT")
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]string{"access_token": "placeholder", "token_type": "Bearer", "id_token": id})
	})
	a, e := externalLogin(t.Context(), db, c, "secret", provider.Client())
	mustOK(t, e)
	m := http.NewServeMux()
	m.Handle("/", a.NewShop(nil, catalog.Service{}, "", true, customer.Service{}, nil, nil))
	h := isolateLogin(&c, a.TeamAccess(m, db))
	call := func(path string, cookie *http.Cookie, status int) *http.Response {
		t.Helper()
		r := httptest.NewRequest("GET", "https://shop.example"+path, nil)
		if cookie != nil {
			r.AddCookie(cookie)
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != status {
			t.Fatalf("%s: got %d expected %d", path, w.Code, status)
		}
		return w.Result()
	}
	local, e := (identity.Service{Store: db}).Login(t.Context(), "owner@example.test", "owner-password")
	mustOK(t, e)
	start := call("/admin", &http.Cookie{Name: "carvanak", Value: local}, 303)
	u, e := url.Parse(start.Header.Get("Location"))
	mustOK(t, e)
	nonce = u.Query().Get("nonce")
	challenge = u.Query().Get("code_challenge")
	if nonce == "" || challenge == "" || u.Query().Get("code_challenge_method") != "S256" {
		t.Fatal("missing nonce or PKCE")
	}
	tx := start.Cookies()[0]
	if !tx.HttpOnly || !tx.Secure {
		t.Fatal("unsafe login cookie")
	}
	callback := "/admin/auth/callback?state=" + u.Query().Get("state") + "&code="
	call(callback+"known", nil, 401)
	call("/admin/auth/callback?state=bad&code=known", tx, 401)
	call(callback+"badnonce", tx, 401)
	call(callback+"unknown", tx, 403)
	login := call(callback+"known", tx, 303)
	var session *http.Cookie
	for _, cookie := range login.Cookies() {
		if cookie.Name == "carvanak" {
			session = cookie
		}
	}
	if session == nil || !session.HttpOnly || !session.Secure {
		t.Fatal("no panel session")
	}
	call("/admin", session, 200)
	call(callback+"known", tx, 401)
}

func TestSessionProviderSwitch(t *testing.T) {
	a := &loginConfig{Issuer: "https://example.test", Links: map[string]string{"subject": "owner"}}
	b := &loginConfig{Issuer: a.Issuer, Links: map[string]string{"subject": "staff"}}
	external := loginPrefix(a) + "opaque"
	for _, tc := range []struct {
		cfg    *loginConfig
		tokens []string
		want   bool
	}{
		{nil, []string{"local"}, true}, {a, []string{"local"}, false}, {a, []string{external}, true},
		{b, []string{external}, false}, {nil, []string{external}, false}, {nil, []string{"local", external}, false},
	} {
		r := httptest.NewRequest("GET", "/admin", nil)
		r.AddCookie(&http.Cookie{Name: "other", Value: "keep"})
		for _, token := range tc.tokens {
			r.AddCookie(&http.Cookie{Name: "carvanak", Value: token})
		}
		isolateLogin(tc.cfg, http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			_, err := r.Cookie("carvanak")
			if (err == nil) != tc.want {
				t.Fatal("unexpected session after provider switch")
			}
			if _, err := r.Cookie("other"); err != nil {
				t.Fatal("removed unrelated cookie")
			}
		})).ServeHTTP(httptest.NewRecorder(), r)
	}
}
