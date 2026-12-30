package main

import (
	"carvanak/internal/identity"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/web"
	"crypto/rand"
	"crypto/rsa"
	"crypto/x509"
	"encoding/json"
	"encoding/pem"
	"flag"
	"io"
	"net"
	"net/http"
	"net/http/httptest"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
	"time"

	jose "github.com/go-jose/go-jose/v4"
	"github.com/golang-jwt/jwt/v5"
)

func mustOK(t *testing.T, err error) {
	t.Helper()
	if err != nil {
		t.Fatal(err)
	}
}
func fixtureKeys(t *testing.T, issuer string) (trust, *rsa.PrivateKey, string) {
	t.Helper()
	dir := t.TempDir()
	key, err := rsa.GenerateKey(rand.Reader, 2048)
	mustOK(t, err)
	j := jose.JSONWebKey{Key: &key.PublicKey, KeyID: "first", Algorithm: "RS256", Use: "sig"}
	data, err := json.Marshal(jose.JSONWebKeySet{Keys: []jose.JSONWebKey{j}})
	mustOK(t, err)
	path := filepath.Join(dir, "public.json")
	mustOK(t, os.WriteFile(path, data, 0600))
	private := filepath.Join(dir, "private.pem")
	mustOK(t, os.WriteFile(private, pem.EncodeToMemory(&pem.Block{Type: "RSA PRIVATE KEY", Bytes: x509.MarshalPKCS1PrivateKey(key)}), 0600))
	return trust{issuer, path}, key, private
}
func signedTest(t *testing.T, key *rsa.PrivateKey, claims jwt.Claims, typ string) string {
	t.Helper()
	token := jwt.NewWithClaims(jwt.SigningMethodRS256, claims)
	token.Header["kid"] = "first"
	token.Header["typ"] = typ
	raw, err := token.SignedString(key)
	mustOK(t, err)
	return raw
}
func TestServiceBoundary(t *testing.T) {
	tr, key, _ := fixtureKeys(t, "https://panel.example")
	now := time.Now()
	claims := accessClaims{RegisteredClaims: jwt.RegisteredClaims{Subject: "owner", Issuer: tr.Issuer, Audience: jwt.ClaimStrings{"users"}, IssuedAt: jwt.NewNumericDate(now), ExpiresAt: jwt.NewNumericDate(now.Add(time.Minute)), ID: "test"}, Client: "panel", Tenant: "shop", Scope: "users.list-members"}
	check := func(c accessClaims, typ string, valid bool) {
		t.Helper()
		_, e := tr.verify(signedTest(t, key, c, typ), "users", "shop", "panel")
		if valid != (e == nil) {
			t.Fatalf("unexpected verification result %v", e)
		}
	}
	check(claims, "at+jwt", true)
	check(claims, "JWT", false)
	for _, change := range []func(*accessClaims){
		func(c *accessClaims) { c.Tenant = "other" }, func(c *accessClaims) { c.Audience = jwt.ClaimStrings{"iam"} }, func(c *accessClaims) { c.Issuer = "other" }, func(c *accessClaims) { c.ExpiresAt = jwt.NewNumericDate(now.Add(-time.Hour)) }, func(c *accessClaims) { c.IssuedAt = nil }, func(c *accessClaims) { c.Client = "other" }, func(c *accessClaims) { c.NotBefore = jwt.NewNumericDate(now.Add(time.Hour)) },
	} {
		other := claims
		change(&other)
		check(other, "at+jwt", false)
	}
	rotated, next, _ := fixtureKeys(t, tr.Issuer)
	data, e := os.ReadFile(rotated.JWKS)
	mustOK(t, e)
	mustOK(t, os.WriteFile(tr.JWKS, data, 0600))
	check(claims, "at+jwt", false)
	key = next
	check(claims, "at+jwt", true)
}
func hybridDB(t *testing.T) sqlite.DB {
	t.Helper()
	db, e := sqlite.Open(filepath.Join(t.TempDir(), "shop.db"))
	mustOK(t, e)
	t.Cleanup(func() { db.Close() })
	mustOK(t, (identity.Service{Store: db}).Setup(t.Context(), identity.Shop{Name: "Test", Lang: "fa", Unit: "IRT"}, "owner@example.test", "owner-password"))
	return db
}
func TestHybridUsers(t *testing.T) {
	_, _, e := web.ConfigureInstallation("users", "", false)
	mustOK(t, e)
	defer web.ConfigureInstallation("all", "", false)
	db := hybridDB(t)
	panel := http.NewServeMux()
	iam := httptest.NewTLSServer(panel)
	defer iam.Close()
	client := iam.Client()
	client.CheckRedirect = trustedClient().CheckRedirect
	provider := http.NewServeMux()
	auth := httptest.NewTLSServer(provider)
	defer auth.Close()
	serviceMux := http.NewServeMux()
	svc := httptest.NewTLSServer(serviceMux)
	defer svc.Close()
	issuer, _, path := fixtureKeys(t, iam.URL)
	machine, k, _ := fixtureKeys(t, auth.URL)
	c := remoteConfig{Tenant: "test-shop", Panel: issuer, Machine: machine, SigningKey: path, Kid: "first", ClientID: "users", ClientSubject: "svc-users", UsersURL: svc.URL, IAMURL: iam.URL, TokenURL: auth.URL + "/token"}
	provider.HandleFunc("POST /token", func(w http.ResponseWriter, r *http.Request) {
		id, secret, ok := r.BasicAuth()
		if !ok || id != "users" || secret != "secret" || r.FormValue("grant_type") != "client_credentials" || r.FormValue("resource") != iam.URL || r.FormValue("scope") != iamScope {
			w.WriteHeader(401)
			return
		}
		now := time.Now()
		claims := accessClaims{RegisteredClaims: jwt.RegisteredClaims{Subject: "svc-users", Issuer: auth.URL, Audience: jwt.ClaimStrings{iam.URL}, ID: "technical", IssuedAt: jwt.NewNumericDate(now), ExpiresAt: jwt.NewNumericDate(now.Add(time.Minute))}, Client: "users", Tenant: "test-shop", Scope: iamScope}
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]any{"access_token": signedTest(t, k, claims, "at+jwt"), "token_type": "Bearer", "expires_in": 60})
	})
	keys, _ := web.RegistrationKeys()
	if len(keys) != 10 {
		t.Fatal(keys)
	}
	adapters := map[string]http.Handler{}
	for _, key := range keys {
		adapters[key] = moduleHandlers[key](db)
	}
	mustOK(t, c.connect(panel, db, adapters, client))
	web.MountContributions(panel, db, adapters)
	serviceConfig := c
	serviceConfig.SigningKey = ""
	h, e := serviceConfig.service(client, "secret")
	mustOK(t, e)
	serviceMux.Handle("/", h)
	login := identity.Service{Store: db}
	session, e := login.Login(t.Context(), "owner@example.test", "owner-password")
	mustOK(t, e)
	const route = "/admin/api/modules/users/members"
	call := func(target, method, path, body string, status int) string {
		t.Helper()
		req, e := http.NewRequest(method, target+path, strings.NewReader(body))
		mustOK(t, e)
		req.AddCookie(&http.Cookie{Name: "carvanak", Value: session})
		req.Header.Set("X-Carvanak", "1")
		res, e := client.Do(req)
		mustOK(t, e)
		defer res.Body.Close()
		data, _ := io.ReadAll(res.Body)
		if res.StatusCode != status {
			t.Fatalf("%s %s got %d %s", method, path, res.StatusCode, data)
		}
		return string(data)
	}
	call(svc.URL, "GET", route, "", 401)
	call(iam.URL, "GET", iamPrefix+route, "", 401)
	if !strings.Contains(call(iam.URL, "GET", route+"?size=10", "", 200), "owner@example.test") {
		t.Fatal("missing owner")
	}
	call(iam.URL, "PATCH", route+"/owner", `{"name":"Sample Owner","phone":"09123456789"}`, 204)
	if !strings.Contains(call(iam.URL, "GET", route+"/owner", "", 200), "Sample Owner") {
		t.Fatal("missing update")
	}
	call(iam.URL, "GET", route+"?size=11", "", 400)
	call(iam.URL, "GET", route+"/missing", "", 404)
	svc.Close()
	call(iam.URL, "GET", route, "", 503)
	restartService(t, svc, serviceConfig)
	if !strings.Contains(call(iam.URL, "GET", route+"/owner", "", 200), "Sample Owner") {
		t.Fatal("state did not survive service restart")
	}
	call(iam.URL, "GET", route+"/owner", "", 200)

}

// Exercise the actual CLI entry point in a child with no shop or private signing key.
func TestUsersChild(t *testing.T) {
	if os.Getenv("CARVANAK_TEST_CHILD") != "yes" {
		return
	}
	flag.CommandLine = flag.NewFlagSet("users", flag.ExitOnError)
	os.Args = []string{"users", "-service", "users", "-addr", os.Getenv("TEST_ADDR"), "-auth-config", "auth.json", "-data", "forbidden"}
	main()
}
func restartService(t *testing.T, svc *httptest.Server, c remoteConfig) {
	t.Helper()
	dir := t.TempDir()
	write := func(name string, b []byte) { mustOK(t, os.WriteFile(filepath.Join(dir, name), b, 0600)) }
	cert := svc.TLS.Certificates[0]
	write("cert.pem", pem.EncodeToMemory(&pem.Block{Type: "CERTIFICATE", Bytes: cert.Certificate[0]}))
	raw, e := x509.MarshalPKCS8PrivateKey(cert.PrivateKey)
	mustOK(t, e)
	write("key.pem", pem.EncodeToMemory(&pem.Block{Type: "PRIVATE KEY", Bytes: raw}))
	c.SecretEnv = "TEST_SECRET"
	config, e := json.Marshal(runtimeConfig{Certificate: "cert.pem", TLSKey: "key.pem", TrustBundle: "cert.pem", Remote: &c})
	mustOK(t, e)
	write("auth.json", config)
	exe, e := os.Executable()
	mustOK(t, e)
	addr := strings.TrimPrefix(svc.URL, "https://")
	cmd := exec.CommandContext(t.Context(), exe, "-test.run=^TestUsersChild$")
	cmd.Dir = dir
	cmd.Env = []string{"CARVANAK_TEST_CHILD=yes", "TEST_SECRET=secret", "TEST_ADDR=" + addr, "TMPDIR=" + dir}
	cmd.Stderr = os.Stderr
	mustOK(t, cmd.Start())
	t.Cleanup(func() { cmd.Process.Kill(); cmd.Wait() })
	for i := 0; i < 150; i++ {
		conn, e := net.DialTimeout("tcp", addr, 50*time.Millisecond)
		if e == nil {
			conn.Close()
			if _, e = os.Stat(filepath.Join(dir, "forbidden")); !os.IsNotExist(e) {
				t.Fatal("service opened data directory")
			}
			return
		}
		time.Sleep(30 * time.Millisecond)
	}
	t.Fatal("users process did not start")
}

func TestOperationBoundDelegation(t *testing.T) {
	tr, key, path := fixtureKeys(t, "https://panel.example")
	c := remoteConfig{Panel: tr, Tenant: "shop", UsersURL: "https://users.example", IAMURL: "https://iam.example"}
	s, e := tr.signing(path, "first", c.Tenant)
	mustOK(t, e)
	handler := c.guard("users.list-members", "owner", false, http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { w.WriteHeader(204) }))
	const dest = "https://users.example/admin/api/modules/users/members"
	_, hash, e := readPayload(httptest.NewRequest("GET", dest, nil))
	mustOK(t, e)
	check := func(raw, url string, want int) {
		t.Helper()
		r := httptest.NewRequest("GET", url, nil)
		r.Header.Set("Authorization", "Bearer "+raw)
		r.Header.Set(grantHeader, "separate-iam-grant")
		w := httptest.NewRecorder()
		handler.ServeHTTP(w, r)
		if w.Code != want {
			t.Fatalf("got %d expected %d", w.Code, want)
		}
	}
	raw, e := s.issue(c.UsersURL, "users.list-members", hash)
	mustOK(t, e)
	check(raw, dest, 204)
	check(raw, dest+"?page=2", 403)
	other, e := s.issue(c.UsersURL, "users.approve-panel-member", hash)
	mustOK(t, e)
	check(other, dest, 403)
	claims, e := tr.verify(raw, c.UsersURL, c.Tenant, "panel")
	mustOK(t, e)
	claims.Subject = "staff"
	check(signedTest(t, key, claims, "at+jwt"), dest, 403)
}

func TestLanguageRelay(t *testing.T) {
	upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("Cookie") != "" || r.Header.Get("Accept-Language") != "fa-IR" {
			t.Error("wrong language or leaked cookie")
		}
		web.ServiceProblem(w, r, 401)
	}))
	defer upstream.Close()
	r := httptest.NewRequest("GET", "/members", nil)
	r.Header.Set("Cookie", "carvanak=test")
	r.Header.Set("Accept-Language", "fa-IR")
	res, err := send(upstream.Client(), r, upstream.URL, nil, "test", "test")
	w := httptest.NewRecorder()
	relay(w, r, res, err)
	if w.Code != 401 || w.Header().Get("Content-Language") != "fa" || w.Header().Get("Vary") != "Accept-Language" {
		t.Fatal(w.Code, w.Header())
	}
}
