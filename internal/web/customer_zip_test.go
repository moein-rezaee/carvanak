package web

import (
	"carvanak/internal/customer"
	"carvanak/internal/identity"
	"carvanak/internal/shared/plugins"
	"errors"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestSignedCustomerLifecycle(t *testing.T) {
	dir := os.Getenv("CARVANAK_TEST_ZIPS")
	if dir == "" {
		t.Skip("run packaging/check-cli.sh")
	}
	ctx := t.Context()
	check := func(err error) {
		t.Helper()
		if err != nil {
			t.Fatal(err)
		}
	}
	old := registered
	t.Cleanup(func() { registered = old })
	_, _, err := ConfigureInstallation(DefaultPluginModules(), "", false)
	check(err)
	raw, err := os.ReadFile(filepath.Join(dir, "customer.zip"))
	check(err)
	pub, err := os.ReadFile(filepath.Join(dir, "customer.pub"))
	check(err)
	db := customerDB(t)
	owner, err := (identity.Service{Store: db}).SetupAndLogin(ctx, identity.Shop{Name: "test", Lang: "fa", Unit: "IRT"}, "owner@example.org", "owner-password")
	check(err)
	_, err = db.ManagePlugins(ctx, true)
	check(err)
	e, err := LocalPlugins(db)
	check(err)
	defer e.Close()
	check(TrustPublisher(e, pub))
	var count int
	handler := WithPlugins(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		count = len(activePermissions(r))
		WithCustomerAPI(http.NotFoundHandler(), customer.Service{Store: db}, db, db, identity.LocalPolicy{}, LocalCustomer(db)).ServeHTTP(w, r)
	}), e)
	call := func(method, path, body string, status int, grants int) string {
		t.Helper()
		r := httptest.NewRequest(method, "/v1/api/"+path, strings.NewReader(body))
		r.AddCookie(&http.Cookie{Name: "carvanak", Value: owner})
		r.Header.Set("X-Carvanak", "1")
		r.Header.Set("Content-Type", "application/json")
		w := httptest.NewRecorder()
		handler.ServeHTTP(w, r)
		if w.Code != status || count != grants {
			t.Fatalf("%s: %d / %d grants, expected %d / %d", path, w.Code, count, status, grants)
		}
		return w.Body.String()
	}
	call("GET", "CustomerCategory", "", 404, 0)
	if _, err = e.Change(ctx, true, plugins.Command{ID: "customer", Version: "1.0.0", Action: "install"}); !errors.Is(err, plugins.ErrInvalid) {
		t.Fatalf("unsigned activation: %v", err)
	}
	bad := append([]byte(nil), raw...)
	bad[len(bad)/2] ^= 1
	if _, err = e.InstallZIP(ctx, true, 0, bad); err == nil {
		t.Fatal("modified archive accepted")
	}
	state, err := e.InstallZIP(ctx, true, 0, raw)
	check(err)
	call("GET", "CustomerCategory", "", 200, 38)
	call("POST", "RealCustomer", `{"firstName":"سارا","phoneNumber":"09121234567"}`, 201, 38)
	before := call("GET", "Customer/Paged", "", 200, 38)
	if !strings.Contains(before, "سارا") {
		t.Fatal("missing fixture")
	}
	for _, action := range []string{"disable", "enable", "disable", "uninstall"} {
		state, err = e.Change(ctx, true, plugins.Command{ID: "customer", Version: "1.0.0", Action: action, Revision: state.Revision})
		check(err)
		if action == "enable" {
			call("GET", "Customer/Paged", "", 200, 38)
		} else {
			call("GET", "Customer/Paged", "", 404, 0)
			call("GET", "CustomerCategory", "", 404, 0)
		}
	}
	_, err = e.InstallZIP(ctx, true, state.Revision, raw)
	check(err)
	reopened, err := LocalPlugins(db)
	check(err)
	defer reopened.Close()
	check(TrustPublisher(reopened, pub))
	restored := WithPlugins(CustomerAPI(customer.Service{Store: db}, db, db, identity.LocalPolicy{}, LocalCustomer(db)), reopened)
	req := httptest.NewRequest("GET", "/v1/api/Customer/Paged", nil)
	req.AddCookie(&http.Cookie{Name: "carvanak", Value: owner})
	result := httptest.NewRecorder()
	restored.ServeHTTP(result, req)
	if result.Code != 200 || result.Body.String() != before {
		t.Fatal("reloaded engine lost customer")
	}
	if call("GET", "Customer/Paged", "", 200, 38) != before {
		t.Fatal("customer changed on reinstall")
	}
}
