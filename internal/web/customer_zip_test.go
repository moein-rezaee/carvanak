package web

import (
	"bytes"

	"carvanak/internal/identity"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/shared/plugins"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strconv"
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
	_, _, err := ConfigureInstallation("identity", "", false)
	check(err)
	raw, err := os.ReadFile(filepath.Join(dir, "customer-api.zip"))
	check(err)
	pub, err := os.ReadFile(filepath.Join(dir, "customer.pub"))
	check(err)
	db, err := sqlite.OpenEnabled(filepath.Join(t.TempDir(), "shop.db"), Enabled)
	check(err)
	defer db.Close()
	var count int
	check(db.QueryRow("SELECT count(*) FROM sqlite_schema WHERE type='table' AND name GLOB 'customer_*'").Scan(&count))
	if count != 0 || Enabled("customer") {
		t.Fatal("preinstalled customer")
	}
	owner, err := (identity.Service{Store: db}).SetupAndLogin(ctx, identity.Shop{Name: "test", Lang: "fa", Unit: "IRT"}, "owner@example.org", "owner-password")
	check(err)
	_, err = db.ManagePlugins(ctx, true)
	check(err)
	e, err := LocalPlugins(db)
	check(err)
	defer e.Close()
	check(TrustPublisher(e, pub))
	mux := http.NewServeMux()
	MountPlugins(mux, e, db)
	api := WithCustomerAPI(mux, ManagedCustomers{Store: db}, db, db, identity.LocalPolicy{}, LocalCustomer(db))
	server := httptest.NewServer(WithPlugins(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		for _, p := range currentRegistry(r).pages(r) {
			if p.Module == "customer" {
				if p.GroupFa != "مدیریت مشتریان" || p.Icon != "user-round" {
					t.Error("missing signed menu metadata")
				}
				w.Header().Set("Test-Panel", p.Export)
			}
		}
		w.Header().Set("Test-Grants", strconv.Itoa(len(activePermissions(r))))
		api.ServeHTTP(w, r)
	}), e))
	defer server.Close()
	send := func(r *http.Request, status int) ([]byte, http.Header) {
		t.Helper()
		r.AddCookie(&http.Cookie{Name: "carvanak", Value: owner})
		r.Header.Set("X-Carvanak", "1")
		resp, err := server.Client().Do(r)
		check(err)
		defer resp.Body.Close()
		b, err := io.ReadAll(resp.Body)
		check(err)
		if resp.StatusCode != status {
			t.Fatalf("%s: got %d expected %d: %.160s", r.URL.Path, resp.StatusCode, status, b)
		}
		return b, resp.Header
	}
	install := func(revision int64) plugins.Listing {
		t.Helper()
		req, err := http.NewRequestWithContext(ctx, "POST", server.URL+"/api/v1/plugins/zip", bytes.NewReader(raw))
		check(err)
		req.Header.Set("Content-Type", "application/zip")
		req.Header.Set("X-Plugin-Revision", strconv.FormatInt(revision, 10))
		data, _ := send(req, 200)
		var state plugins.Listing
		check(json.Unmarshal(data, &state))
		return state
	}
	call := func(method, path, body string, status int, grants int) string {
		t.Helper()
		r, err := http.NewRequestWithContext(ctx, method, server.URL+"/v1/api/"+path, strings.NewReader(body))
		check(err)
		r.Header.Set("Content-Type", "application/json")
		data, headers := send(r, status)
		if headers.Get("Test-Grants") != strconv.Itoa(grants) {
			t.Fatalf("%s: expected %d grants", path, grants)
		}
		return string(data)
	}
	call("GET", "CustomerCategory", "", 404, 0)
	if _, err = e.Change(ctx, true, plugins.Command{ID: "customer", Version: "1.0.0", Action: "install"}); !errors.Is(err, plugins.ErrUnknown) {
		t.Fatalf("unsigned activation: %v", err)
	}
	bad := append([]byte(nil), raw...)
	bad[len(bad)/2] ^= 1
	if _, err = e.InstallZIP(ctx, true, 0, bad); err == nil {
		t.Fatal("modified archive accepted")
	}
	state := install(0)
	call("GET", "CustomerCategory", "", 200, 38)
	create := func(body string) string {
		var result struct{ ID string }
		check(json.Unmarshal([]byte(call("POST", "RealCustomer", body, 201, 38)), &result))
		if result.ID == "" {
			t.Fatal("missing directory id")
		}
		return result.ID
	}
	id := create(`{"firstName":"سارا","phoneNumber":"09121234567","email":"a@example.org","nationalId":"1234567890"}`)
	other := create(`{"firstName":"سارا","phoneNumber":"+989121234567","email":"a@example.org"}`)
	if id == other {
		t.Fatal("merged by contact")
	}
	call("POST", "RealCustomer", `{"firstName":"مینا","nationalId":"1234567890"}`, 400, 38)
	profiles := ManagedCustomers{Store: db, Engine: e}
	noProfile := func(phone string) {
		found, ids, err := profiles.BasketProfile(ctx, phone)
		check(err)
		if found != "" || len(ids) != 0 {
			t.Fatal("contact granted access")
		}
	}
	noProfile("09121234567")
	exists, err := profiles.CustomerExists(ctx, id)
	check(err)
	if !exists {
		t.Fatal("missing customer")
	}
	subject, err := profiles.TicketSubject(ctx, id)
	check(err)
	if subject != "" {
		t.Fatal("directory has no ticket principal")
	}
	names, err := profiles.DisplayNames(ctx, []string{"09121234567"})
	check(err)
	if len(names) != 0 {
		t.Fatal("contact leaked display name")
	}
	found, err := profiles.ResolveOrderCustomer(ctx, map[string]string{"phoneNumber": "09121234567"}, nil)
	check(err)
	if found == "" || found == id || found == other {
		t.Fatal("guest order linked by phone")
	}
	for _, number := range []string{"02166600000", "02166600001"} {
		call("POST", "Phone", `{"customerId":"`+id+`","number":"`+number+`","isPrimary":true}`, 201, 38)
	}
	noProfile("02166600000")
	noProfile("02166600001")
	filtered := call("GET", "Customer/Paged?phone=02166600000&exact=true&includePhone=true", "", 200, 38)
	if !strings.Contains(filtered, `"phoneNumber":"02166600001"`) || !strings.Contains(filtered, "سارا") || strings.Count(filtered, `"isPrimary":true`) != 1 || strings.Count(filtered, `"isPrimary":false`) != 1 {
		t.Fatalf("guest contact filter: %.600s", filtered)
	}
	if !strings.Contains(call("GET", "Customer/Paged?search=02166600000&customerType=1", "", 200, 38), "سارا") || strings.Contains(call("GET", "Customer/Paged?search=02166600000&customerType=2", "", 200, 38), "سارا") {
		t.Fatal("cross-field search and type filter")
	}
	before := call("GET", "Customer/Paged", "", 200, 38)
	if !strings.Contains(before, "سارا") {
		t.Fatal("missing fixture")
	}
	if os.Getenv("CARVANAK_REQUIRE_HOT_SWAP") != "" {
		panel, err := os.ReadFile(filepath.Join(dir, "customer.zip"))
		check(err)
		verifyPanel := func(export string) {
			t.Helper()
			req, err := http.NewRequestWithContext(ctx, "GET", server.URL+"/v1/api/Customer/Paged", nil)
			check(err)
			data, h := send(req, 200)
			if string(data) != before || h.Get("Test-Panel") != export || h.Get("Test-Grants") != "38" {
				t.Fatal("panel/API mismatch", h.Get("Test-Panel"), export)
			}
		}
		verifyPanel("")
		state, err = e.UpdateZIP(ctx, true, "customer", state.Revision, panel)
		check(err)
		verifyPanel("CarvanakCustomers")
		release, err := e.Release(ctx, state.Installed["customer"])
		check(err)
		if !release.PanelVisibleTo([]string{"plugin.customer.customer-getpaged"}) || release.PanelVisibleTo([]string{"plugin.customer.realcustomer-create"}) || release.PanelVisibleTo(nil) {
			t.Fatal("panel must require customer list permission")
		}
		asset := server.URL + "/api/v1/plugins/assets/customer/" + state.Installed["customer"].Digest + "/page.js"
		req, err := http.NewRequestWithContext(ctx, "GET", asset, nil)
		check(err)
		js, _ := send(req, 200)
		if !bytes.Contains(js, []byte("CarvanakCustomers")) {
			t.Fatal("missing export")
		}
		state, err = e.UpdateZIP(ctx, true, "customer", state.Revision, raw)
		check(err)
		verifyPanel("")
		send(req, 404)
	}
	// Both guests are built before this test process starts. No handler,
	// service or server instance changes during upgrade and rollback.
	if second, readErr := os.ReadFile(filepath.Join(dir, "customer-next.zip")); readErr == nil {
		state, err = e.UpdateZIP(ctx, true, "customer", state.Revision, second)
		check(err)
		if !strings.Contains(call("GET", "Customer/Paged", "", 200, 38), "guestRevision") {
			t.Fatal("new guest did not execute")
		}
		state, err = e.UpdateZIP(ctx, true, "customer", state.Revision, raw)
		check(err)
		if call("GET", "Customer/Paged", "", 200, 38) != before {
			t.Fatal("original guest or data not restored")
		}
	} else if os.Getenv("CARVANAK_REQUIRE_HOT_SWAP") != "" {
		t.Fatal(readErr)
	}
	for _, action := range []string{"disable", "enable", "disable", "uninstall"} {
		state, err = e.Change(ctx, true, plugins.Command{ID: "customer", Version: "1.0.0", Action: action, Revision: state.Revision})
		check(err)
		if action == "enable" {
			call("GET", "Customer/Paged", "", 200, 38)
		} else {
			if _, err := profiles.CustomerExists(ctx, id); !errors.Is(err, plugins.ErrForbidden) {
				t.Fatal("inactive profile", err)
			}
			call("GET", "Customer/Paged", "", 404, 0)
			call("GET", "CustomerCategory", "", 404, 0)
		}
	}
	install(state.Revision)
	reopened, err := LocalPlugins(db)
	check(err)
	defer reopened.Close()
	check(TrustPublisher(reopened, pub))
	restored := WithPlugins(CustomerAPI(ManagedCustomers{Store: db}, db, db, identity.LocalPolicy{}, LocalCustomer(db)), reopened)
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
	if os.Getenv("CARVANAK_REQUIRE_HOT_SWAP") != "" {
		newer, err := os.ReadFile(filepath.Join(dir, "customer-schema.zip"))
		check(err)
		state, err = e.List(ctx, true)
		check(err)
		state, err = e.UpdateZIP(ctx, true, "customer", state.Revision, newer)
		check(err)
		check(db.QueryRow("SELECT count(*) FROM sqlite_schema WHERE name='idx_customer_customers_firstName'").Scan(&count))
		if count != 1 {
			t.Fatal("new index missing")
		}
		if _, err = e.UpdateZIP(ctx, true, "customer", state.Revision, raw); !errors.Is(err, plugins.ErrConflict) {
			t.Fatal("destructive downgrade", err)
		}
		if !strings.Contains(call("GET", "Customer/Paged", "", 200, 38), "سارا") {
			t.Fatal("data lost during schema upgrade")
		}
	}
}
