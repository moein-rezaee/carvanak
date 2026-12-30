package web

import (
	"carvanak/internal/catalog"
	"carvanak/internal/customer"
	"carvanak/internal/identity"
	"carvanak/internal/platform/sqlite"
	"context"
	"crypto/rand"
	"crypto/sha256"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

// This fixture exercises the seam, not an OIDC implementation.
type redirectFixture struct {
	proof   ExternalSubject
	pending bool
}

func (f *redirectFixture) Begin(w http.ResponseWriter, r *http.Request) {
	f.pending = true
	http.Redirect(w, r, "https://login.example.test/authorize", 303)
}
func (f *redirectFixture) Verify(r *http.Request) (ExternalSubject, error) {
	if !f.pending {
		return ExternalSubject{}, identity.Invalid
	}
	f.pending = false
	return f.proof, nil
}

type linkedFixture struct {
	db     sqlite.DB
	linked ExternalSubject
	calls  int
}

func (f *linkedFixture) OpenPanelSession(ctx context.Context, s ExternalSubject) (string, error) {
	f.calls++
	if s != f.linked {
		return "", identity.Invalid
	}
	// A test-only explicit link to the fixture account, never an upstream email claim.
	id, credential, err := f.db.StaffCredential(ctx, "linked@example.test")
	if err != nil {
		return "", err
	}
	token := rand.Text()
	return token, f.db.StartStaff(ctx, id, credential.Hash, sha256.Sum256([]byte(token)), time.Now().Add(time.Hour).Unix())
}

func TestPanelExternalLogin(t *testing.T) {
	old := registered
	defer func() { registered = old }()
	if _, _, err := ConfigureInstallation("identity", "", false); err != nil {
		t.Fatal(err)
	}
	db, err := sqlite.Open(filepath.Join(t.TempDir(), "auth.db"))
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	ctx := t.Context()
	const issuer = "https://login.example.test"
	provider := &redirectFixture{}
	link := &linkedFixture{db: db, linked: ExternalSubject{issuer, "stable-id"}}
	if _, err := ExternalPanelAuth(db, issuer, provider, nil); err == nil {
		t.Fatal("missing session policy accepted")
	}
	auth, err := ExternalPanelAuth(db, issuer, provider, link)
	if err != nil {
		t.Fatal(err)
	}
	mux := http.NewServeMux()
	mux.Handle("/", auth.NewShop(nil, catalog.Service{}, "", true, customer.Service{}, nil, nil))
	h := PanelErrors(auth.TeamAccess(mux, db), db)
	call := func(method, path string, cookie *http.Cookie, status int) *httptest.ResponseRecorder {
		t.Helper()
		r := httptest.NewRequest(method, path, strings.NewReader(`{"email":"owner@example.test","password":"owner-password"}`))
		r.Header.Set("X-Carvanak", "1")
		r.Header.Set("Content-Type", "application/json")
		if cookie != nil {
			r.AddCookie(cookie)
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != status {
			t.Fatalf("%s %s: %d want %d", method, path, w.Code, status)
		}
		if status >= 400 && len(w.Result().Cookies()) != 0 {
			t.Fatal("session on failure")
		}
		return w
	}
	call("GET", "/admin", nil, 503)
	if err = (identity.Service{Store: db}).Setup(ctx, identity.Shop{Name: "Test", Lang: "fa", Unit: "IRT"}, "owner@example.test", "owner-password"); err != nil {
		t.Fatal(err)
	}
	for _, path := range []string{"/setup", "/login", "/admin/signup"} {
		call("POST", path, nil, 404)
	}
	call("GET", "/admin/signup", nil, 404)
	const callback = "/admin/auth/callback"
	call("GET", callback, nil, 401)
	for _, proof := range []ExternalSubject{{"https://other.example.test", "stable-id"}, {issuer, ""}} {
		provider.proof = proof
		call("GET", "/admin", nil, 303)
		call("GET", callback, nil, 401)
	}
	if link.calls != 0 {
		t.Fatal("invalid provider proof reached account mapping")
	}
	provider.proof = ExternalSubject{issuer, "unknown"}
	call("GET", "/admin", nil, 303)
	call("GET", callback, nil, 403)
	if err = identity.CreateAccount(ctx, db, "Test", "Member", "09121234567", "linked@example.test", "member-password", "member-password"); err != nil {
		t.Fatal(err)
	}
	provider.proof = link.linked
	call("GET", "/admin", nil, 303)
	call("GET", callback, nil, 403)
	directory, err := db.TeamDirectory(ctx)
	if err != nil || len(directory.Members) != 1 {
		t.Fatal("missing test account", err)
	}
	member := directory.Members[0]
	member.Active = true
	if err = identity.ManageMember(ctx, db, member, ""); err != nil {
		t.Fatal(err)
	}
	call("GET", "/admin", nil, 303)
	res := call("GET", callback+"?next=https://other.example.test", nil, 303)
	cookies := res.Result().Cookies()
	if len(cookies) != 1 || !cookies[0].HttpOnly || !cookies[0].Secure || cookies[0].SameSite != http.SameSiteStrictMode || res.Header().Get("Location") != "/admin" {
		t.Fatal("invalid callback response")
	}
	call("GET", callback, nil, 401)
	call("GET", "/admin", cookies[0], 200)
	call("GET", "/admin/api/me", cookies[0], 200)
	call("GET", "/admin/api/team", cookies[0], 401)
	call("POST", "/logout", cookies[0], 204)
	call("GET", "/admin", cookies[0], 303)
}

type emptyPasswordProvider struct{}

func (emptyPasswordProvider) Login(context.Context, string, string) (string, error) { return "", nil }

func TestPasswordProviderIndependentOfSetup(t *testing.T) {
	db, err := sqlite.Open(filepath.Join(t.TempDir(), "auth.db"))
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	base := LocalPanelAuth(db, identity.Service{Store: db})
	auth, err := base.WithPasswordLogin(emptyPasswordProvider{})
	if err != nil {
		t.Fatal(err)
	}
	if _, err := base.WithPasswordLogin(nil); err == nil {
		t.Fatal("accepted missing provider")
	}
	call := func(a PanelAuth, path, body string, want int) {
		t.Helper()
		mux := http.NewServeMux()
		a.MountSessions(mux, "install", false)
		r := httptest.NewRequest("POST", path, strings.NewReader(body))
		r.Header.Set("X-Carvanak", "1")
		r.Header.Set("Content-Type", "application/json")
		w := httptest.NewRecorder()
		mux.ServeHTTP(w, r)
		if w.Code != want || (w.Header().Get("Set-Cookie") != "") != (want == 204) {
			t.Fatalf("%s: %d", path, w.Code)
		}
	}
	const credentials = `"email":"owner@example.test","password":"owner-password"}`
	call(auth, "/setup", `{"name":"shop","kind":"physical","code":"install","unit":"IRT","lang":"fa",`+credentials, 204)
	call(auth, "/login", "{"+credentials, 401)
	call(base, "/login", "{"+credentials, 204)
}
