package web

import (
	"carvanak/internal/identity"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/shared/plugins"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

// check-cli.sh supplies the freshly signed sample, never a site or publisher key.
func TestSignedPluginPermissions(t *testing.T) {
	dir := os.Getenv("CARVANAK_TEST_ZIPS")
	if dir == "" {
		t.Skip("run sh packaging/check-cli.sh for signed ZIP integration")
	}
	before := registered
	t.Cleanup(func() { registered = before })
	if _, _, err := ConfigureInstallation(DefaultPluginModules()+",catalog", "", false); err != nil {
		t.Fatal(err)
	}
	ctx := t.Context()
	check := func(err error) {
		t.Helper()
		if err != nil {
			t.Fatal(err)
		}
	}
	file := func(name string) []byte { b, err := os.ReadFile(filepath.Join(dir, name)); check(err); return b }
	raw, pub := file("counter.zip"), file("counter.pub")
	const api = "/api/v1/extensions/counter"
	const docs = "/admin/docs/counter/openapi.json"
	const team = "/admin/api/team"
	const read = "plugin.counter.read"
	const increment = "plugin.counter.increment"
	type site struct {
		engine              *plugins.Engine
		panel, headless     http.Handler
		owner, staff, asset string
	}
	request := func(h http.Handler, token, method, path, body string, want int) string {
		t.Helper()
		r := httptest.NewRequest(method, path, strings.NewReader(body))
		r.AddCookie(&http.Cookie{Name: "carvanak", Value: token})
		r.Header.Set("Content-Type", "application/json")
		if body != "" {
			r.Header.Set("X-Carvanak", "1")
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != want {
			t.Fatalf("%s %s got %d want %d %.150s", method, path, w.Code, want, w.Body.String())
		}
		return w.Body.String()
	}
	role := identity.Role{ID: "14d30d0e-02e6-42bb-8434-4d896c5d0422", Name: "operator"}
	assign := func(s site, want int, keys ...string) {
		role.Scopes = keys
		body, err := json.Marshal(map[string]any{"role": role})
		check(err)
		request(s.panel, s.owner, "POST", team, string(body), want)
	}
	open := func(name string, keys ...string) site {
		db, err := sqlite.Open(filepath.Join(t.TempDir(), "site.db"))
		check(err)
		t.Cleanup(func() { db.Close() })
		svc := identity.Service{Store: db}
		owner, err := svc.SetupAndLogin(ctx, identity.Shop{Name: name, Lang: "fa", Unit: "IRT"}, "owner@example.org", "owner-password")
		check(err)
		_, err = db.ManagePlugins(ctx, true)
		check(err)
		e, err := LocalPlugins(db)
		check(err)
		t.Cleanup(e.Close)
		check(TrustPublisher(e, pub))
		state, err := e.InstallZIP(ctx, true, 0, raw)
		check(err)
		mux := http.NewServeMux()
		MountPlugins(mux, e, db)
		mux.HandleFunc("GET /admin", func(w http.ResponseWriter, r *http.Request) {
			renderFrame(w, identity.Shop{Lang: "fa"}, "admin", 200, currentRegistry(r).pages(r)...)
		})
		mux.Handle("/", WithIntegrationDocs(http.NotFoundHandler(), db, Scalar{}))
		head := http.NewServeMux()
		MountPlugins(head, e, db)
		s := site{engine: e, owner: owner, panel: WithPlugins(TeamAccess(mux, db, db), e), headless: WithPlugins(PluginAPIAccess(head, db, identity.LocalPolicy{}), e), asset: "/api/v1/plugins/assets/counter/" + state.Installed["counter"].Digest + "/page.js"}
		assign(s, 400, "plugin.counter.unknown")
		assign(s, 204, keys...)
		member := identity.Member{ID: "ab3765ed-5db4-4530-a55d-089185be9536", Email: "operator@example.org", Role: role.ID, Active: true}
		check(identity.ManageMember(ctx, db, member, "initial-password"))
		s.staff, err = svc.Login(ctx, member.Email, "initial-password")
		check(err)
		return s
	}
	a, b := open("first", read), open("second", read, increment)
	contains := func(body, key string, want bool) {
		t.Helper()
		if strings.Contains(body, key) != want {
			t.Fatalf("expected %q present=%v", key, want)
		}
	}
	for _, h := range []http.Handler{a.panel, a.headless} {
		request(h, b.staff, "GET", api, "", 401)
		request(h, b.owner, "GET", api, "", 401)
		request(h, a.staff, "GET", api, "", 200)
		request(h, a.staff, "POST", api, "{}", 403)
		request(h, a.staff, "GET", a.asset, "", 200)
		request(h, a.staff, "GET", "/api/v1/plugins", "", 401)
	}
	menu := func(s site, visible bool) {
		t.Helper()
		html := request(s.panel, s.staff, "GET", "/admin", "", 200)
		contains(html, `data-module="counter"`, visible)
		contains(html, `data-module="plugins"`, false)
	}
	menu(a, true)
	for _, suffix := range []string{"?reference=light", "?reference=dark"} {
		rendered := request(a.panel, a.staff, "GET", docs+suffix, "", 200)
		contains(rendered, "IncrementCounter", false)
		contains(rendered, "ReadCounter", true)
	}
	contains(request(a.panel, a.staff, "GET", docs, "", 200), "IncrementCounter", false)
	contains(request(a.panel, a.owner, "GET", docs, "", 200), "IncrementCounter", true)
	contains(request(b.panel, b.staff, "GET", docs, "", 200), "IncrementCounter", true)
	request(b.headless, b.staff, "POST", api, "", 403)
	request(b.headless, b.staff, "POST", api, "{}", 200)
	contains(request(a.panel, a.staff, "GET", api, "", 200), `"count":0`, true)
	contains(request(b.panel, b.staff, "GET", api, "", 200), `"count":1`, true)
	assign(b, 204, read)
	request(b.panel, b.staff, "POST", api, "{}", 403)
	change := func(action string) {
		l, err := a.engine.List(ctx, true)
		check(err)
		_, err = a.engine.Change(ctx, true, plugins.Command{ID: "counter", Action: action, Revision: l.Revision, Version: "1.0.0"})
		check(err)
	}
	change("disable")
	menu(a, false)
	request(a.panel, a.staff, "GET", api, "", 404)
	request(a.panel, a.staff, "GET", docs, "", 403)
	request(a.panel, a.staff, "GET", a.asset, "", 404)
	assign(a, 400, read, increment)
	menu(b, true)
	change("rollback")
	menu(a, true)
	request(a.headless, a.staff, "GET", api, "", 200)
	assign(a, 204, "catalog.read")
	menu(a, false)
	request(a.panel, a.staff, "GET", api, "", 403)
	request(a.panel, a.staff, "GET", docs, "", 403)
	request(a.panel, a.staff, "GET", a.asset, "", 403)
}
