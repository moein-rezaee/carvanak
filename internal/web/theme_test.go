package web

import (
	"archive/zip"
	"bytes"
	"carvanak/internal/catalog"
	"carvanak/internal/content"
	"carvanak/internal/customer"
	"carvanak/internal/identity"
	"carvanak/internal/navigation"
	"carvanak/internal/platform/liquid"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/theme"
	"crypto/sha256"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

func bundleZIP(t *testing.T, replace, with string) string {
	t.Helper()
	var buf bytes.Buffer
	z := zip.NewWriter(&buf)
	for _, file := range []string{"theme.json", "style.css", "layout.liquid"} {
		raw, e := os.ReadFile("../../packaging/themes/anar/" + file)
		if e != nil {
			t.Fatal(e)
		}
		if file == replace {
			raw = []byte(with)
		}
		if replace == "path" && file == "layout.liquid" {
			file = with
		}
		w, e := z.Create(file)
		if e != nil {
			t.Fatal(e)
		}
		if _, e = w.Write(raw); e != nil {
			t.Fatal(e)
		}
	}
	if e := z.Close(); e != nil {
		t.Fatal(e)
	}
	return buf.String()
}
func TestThemeLifecycle(t *testing.T) {
	path := filepath.Join(t.TempDir(), "shop.db")
	d, e := sqlite.Open(path)
	if e != nil {
		t.Fatal(e)
	}
	defer func() { d.Close() }()
	if _, e = d.Exec("INSERT INTO options_shop VALUES(1,'A <B>','fa','IRR','physical')"); e != nil {
		t.Fatal(e)
	}
	ctx := t.Context()
	if e = d.PutSession(ctx, sha256.Sum256([]byte("owner")), time.Now().Unix()+3600); e != nil {
		t.Fatal(e)
	}
	build := func() http.Handler {
		return NewShop(&Publishing{Themes: &theme.Service{Store: d, Decoder: liquid.ZIP{}, Renderer: &liquid.Engine{}}, Content: content.Service{Store: d}, Navigation: navigation.Service{Store: d}}, identity.Service{Store: d}, catalog.Service{Store: d}, "", false, customer.Service{Store: d}, nil, nil)
	}
	h := build()
	const api = "/api/v1/themes"
	call := func(path, body string, owner bool, code int) string {
		t.Helper()
		method := "GET"
		if body != "" {
			method = "POST"
		}
		r := httptest.NewRequest(method, path, strings.NewReader(body))
		if owner {
			r.AddCookie(&http.Cookie{Name: "carvanak", Value: "owner"})
		}
		r.Header.Set("X-Carvanak", "1")
		r.Header.Set("Content-Type", "application/json")
		if path == api {
			r.Header.Set("Content-Type", "application/zip")
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != code {
			t.Fatalf("%s got %d want %d %.150s", path, w.Code, code, w.Body.String())
		}
		if strings.Contains(path, "theme_preview") && w.Header().Get("Cache-Control") != "no-store" {
			t.Fatal("cacheable preview")
		}
		return w.Body.String()
	}
	raw := bundleZIP(t, "", "")
	call(api, raw, false, 401)
	call(api, strings.Repeat("x", 262145), true, 413)
	for _, pair := range [][2]string{{"layout.liquid", "{% if unit == 'IRR' %}{{ content }}{% endif %}"}, {"path", "../layout.liquid"}, {"path", "theme.json"}, {"theme.json", "{}"}, {"layout.liquid", "{{ content }}{% include 'x' %}"}, {"layout.liquid", "{{ content }}{{ content }}"}, {"layout.liquid", "<script></script>{{ content }}"}, {"style.css", "</style>"}, {"style.css", strings.Repeat("x", 65537)}} {
		call(api, bundleZIP(t, pair[0], pair[1]), true, 400)
	}
	var info theme.Info
	if e = json.Unmarshal([]byte(call(api, raw, true, 201)), &info); e != nil || info.ID == "" {
		t.Fatal(e)
	}
	call(api, raw, true, 409)
	preview := "/?theme_preview=" + info.ID
	call(preview, "", false, 401)
	call("/?theme_preview=missing", "", true, 404)
	has := func(url string, owner, want bool) {
		t.Helper()
		body := call(url, "", owner, 200)
		if strings.Contains(body, "anar-welcome") != want || strings.Contains(body, "A <B>") {
			t.Fatalf("unexpected layout %.800s", body)
		}
	}
	has(preview, true, true)
	has("/", false, false)
	activate := api + "/" + info.ID + "/activate"
	call(activate, "{}", true, 400)
	call(activate, `{"revision":0}`, false, 401)
	call(activate, `{"revision":0}`, true, 204)
	call(api+"/rollback", `{"revision":0}`, true, 409)
	if e = d.Close(); e != nil {
		t.Fatal(e)
	}
	d, e = sqlite.Open(path)
	if e != nil {
		t.Fatal(e)
	}
	h = build()
	has("/", false, true)
	has("/?theme_preview=builtin", true, false)
	has("/admin", true, false)
	call(api+"/rollback", `{"revision":1}`, true, 204)
	has("/", false, false)
	results := make(chan error, 2)
	for range 2 {
		go func() { results <- d.SwitchTheme(ctx, info.ID, 2) }()
	}
	a, b := <-results, <-results
	if !(a == nil && b == theme.Conflict || b == nil && a == theme.Conflict) {
		t.Fatal(a, b)
	}
	if _, e = d.Exec("UPDATE theme_packages SET layout='bad'"); e != nil {
		t.Fatal(e)
	}
	has("/", false, false)
	call(preview, "", true, 422)
	call(api+"/rollback", `{"revision":3}`, true, 204)
}
