package main

import (
	"carvanak/internal/identity"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/web"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

// Use one server throughout. Only the signed guests change between writes.
func TestLiveIAMPackages(t *testing.T) {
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
	read := func(name string) []byte {
		t.Helper()
		b, err := os.ReadFile(filepath.Join(dir, name))
		check(err)
		return b
	}
	_, _, err := web.ConfigureInstallation("identity", "", false)
	check(err)
	db, err := sqlite.Open(filepath.Join(t.TempDir(), "shop.db"))
	check(err)
	owner, err := (identity.Service{Store: db}).SetupAndLogin(ctx, identity.Shop{Name: "test", Lang: "fa", Unit: "IRT"}, "owner@example.org", "owner-password")
	check(err)
	_, err = db.ManagePlugins(ctx, true)
	check(err)
	e, err := web.LocalPlugins(db)
	check(err)
	defer e.Close()
	check(web.TrustPublisher(e, read("users.pub")))
	mux := http.NewServeMux()
	keys, _ := web.RegistrationKeys()
	adapters := map[string]http.Handler{}
	for _, k := range keys {
		adapters[k] = moduleHandlers[k](db)
	}
	web.MountContributions(mux, db, adapters)
	{
		web.MountDormant(mux, db, func(k string) http.Handler { return moduleHandlers[k](db) })
	}
	web.MountPlugins(mux, e, db)
	server := httptest.NewServer(web.WithPlugins(web.TeamAccess(mux, db, db), e))
	defer server.Close()
	call := func(method, path, body string, status int) string {
		t.Helper()
		r, err := http.NewRequestWithContext(ctx, method, server.URL+"/admin/api/modules/"+path, strings.NewReader(body))
		check(err)
		r.AddCookie(&http.Cookie{Name: "carvanak", Value: owner})
		r.Header.Set("X-Carvanak", "1")
		r.Header.Set("Content-Type", "application/json")
		res, err := server.Client().Do(r)
		check(err)
		defer res.Body.Close()
		b, err := io.ReadAll(res.Body)
		check(err)
		if res.StatusCode != status {
			t.Fatalf("%s %s got %d: %.200s", method, path, res.StatusCode, b)
		}
		return string(b)
	}
	var rev int64
	for _, id := range []string{"users", "accessmanager"} {
		raw := read(id + ".zip")
		state, err := e.InstallZIP(ctx, true, rev, raw)
		check(err)
		path := "users/members"
		if id == "accessmanager" {
			path = "accessmanager/roles"
			call("POST", path, `{"name":"Bad","scopes":["unknown.scope"]}`, 400)
		}
		for _, prefix := range []string{"", "v2 "} {
			if prefix != "" {
				state, err = e.UpdateZIP(ctx, true, id, state.Revision, read(id+"-next.zip"))
				check(err)
			}
			if id == "users" {
				if prefix == "" {
					call("PATCH", path+"/owner", `{"name":"Moein Test","phone":"09121234567","jobTitle":"Operations"}`, 204)
					call("PATCH", path+"/owner", `{"name":"Bad","phone":"09121234567","jobTitle":"bad\nvalue"}`, 400)
				} else {
					call("PATCH", path+"/owner", `{"name":"Moein Test","phone":"09121234567"}`, 204)
				}
				if got := call("GET", path+"/owner", "", 200); !strings.Contains(got, `"jobTitle":"Operations"`) {
					t.Fatal("missing job title", got)
				}
			} else {
				call("POST", path, `{"name":"Operator","scopes":["plugin.users.read"]}`, 204)
			}
			want := prefix + map[string]string{"users": "Moein Test", "accessmanager": "Operator"}[id]
			if got := call("GET", path, "", 200); !strings.Contains(got, want) {
				t.Fatalf("missing %s in %.350s", want, got)
			}
		}
		before := call("GET", path, "", 200)
		state, err = e.UpdateZIP(ctx, true, id, state.Revision, raw)
		check(err)
		if got := call("GET", path, "", 200); got != before {
			t.Fatal("data changed during rollback", id)
		}
		rev = state.Revision
	}
}
