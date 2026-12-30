package web

import (
	"crypto/sha256"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"testing/fstest"
	"time"
)

func TestModuleCoverage(t *testing.T) {
	entries, err := os.ReadDir("..")
	if err != nil {
		t.Fatal(err)
	}
	domains := map[string]bool{}
	for _, entry := range entries {
		if !entry.IsDir() {
			continue
		}
		switch entry.Name() {
		case "shared", "platform", "web":
			continue
		}
		domains[entry.Name()] = true
	}
	pages := map[string]bool{}
	for _, m := range registered.modules {
		for _, p := range m.Admin {
			name := filepath.Join("../../web/admin/pages", p.Anchor+".ts")
			if m.Contribution != nil {
				name = filepath.Join("../../web/admin/modules", m.ID, "pages", p.Anchor+".vue")
			}
			if _, e := os.Stat(name); e != nil {
				t.Error(e)
			}
			pages[name] = true
		}
		if !domains[m.ID] {
			t.Errorf("unknown module %s", m.ID)
		}
		delete(domains, m.ID)
		if b, e := os.ReadFile(filepath.Join("../..", m.Document)); e != nil || !strings.HasPrefix(string(b), "# ") {
			t.Errorf("missing guide %s", m.Document)
		}
	}
	if len(domains) != 0 {
		t.Errorf("missing descriptors: %v", domains)
	}
	entriesUI, _ := filepath.Glob("../../web/admin/pages/*.ts")
	for _, name := range entriesUI {
		if !pages[name] {
			t.Errorf("unregistered admin page %s", name)
		}
	}
	specs, _ := filepath.Glob("*.openapi.json")
	for _, name := range specs {
		if registered.specs[strings.TrimSuffix(name, ".openapi.json")] == nil {
			t.Errorf("unregistered spec %s", name)
		}
	}
}
func TestModuleValidation(t *testing.T) {
	fs := fstest.MapFS{}
	for _, id := range []string{"a", "b"} {
		m := module{ID: id, Fa: "نام", En: "name", GuideFa: "راهنما", GuideEn: "guide", Document: "docs/modules/" + id + ".md", Admin: []adminPage{{Anchor: "library", Fa: "کتابخانه", En: "Library"}}}
		data, _ := json.Marshal(m)
		fs["modules/"+id+".json"] = &fstest.MapFile{Data: data}
	}
	if _, e := readRegistry(fs); e == nil {
		t.Fatal("duplicate page accepted")
	}
	delete(fs, "modules/b.json")
	if _, e := readRegistry(fs); e != nil {
		t.Fatal(e)
	}
	fs["modules/a.json"].Data = []byte(`{"id":"../x"}`)
	if _, e := readRegistry(fs); e == nil {
		t.Fatal("invalid module accepted")
	}
}
func TestModuleRoutes(t *testing.T) {
	d := customerDB(t)
	if e := d.PutSession(t.Context(), sha256.Sum256([]byte("owner")), time.Now().Unix()+60); e != nil {
		t.Fatal(e)
	}
	h := WithIntegrationDocs(http.NotFoundHandler(), d, Scalar{})
	get := func(path string, auth bool, want int) string {
		t.Helper()
		r := httptest.NewRequest("GET", path, nil)
		if auth {
			r.AddCookie(&http.Cookie{Name: "carvanak", Value: "owner"})
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != want {
			t.Fatalf("%s got %d want %d", path, w.Code, want)
		}
		if want != 404 && !strings.Contains(w.Header().Get("Cache-Control"), "no-store") {
			t.Fatal("cacheable management route")
		}
		return w.Body.String()
	}
	get("/admin/modules", false, 401)
	index := get("/admin/modules", true, 200)
	for _, m := range registered.modules {
		if !strings.Contains(index, `id="`+m.ID+`"`) {
			t.Error(m.ID)
		}
		for _, p := range m.Admin {
			if !strings.Contains(index, "/admin#"+p.Anchor) {
				t.Error(p.Anchor)
			}
		}
		base := "/admin/docs/" + m.ID
		if m.OpenAPI == "" {
			get(base, true, 404)
			continue
		}
		for _, suffix := range []string{"", "/reference.js", "/openapi.json"} {
			get(base+suffix, false, 401)
		}
		if get(base+"/openapi.json", true, 200) != string(registered.specs[m.ID]) {
			t.Fatal(m.ID)
		}
		for _, mode := range []string{"light", "dark"} {
			rendered := get(base+"/openapi.json?reference="+mode, true, 200)
			for _, sample := range []string{"LOGIN_JSON", "grant_type=client_credentials", "--netrc-file", "curl -q"} {
				if strings.Contains(rendered, sample) {
					t.Fatalf("%s leaked authentication sample %s", m.ID, sample)
				}
			}
			if m.ID != "identity" && registered.has("identity") && !strings.Contains(rendered, "Identity · Authentication") {
				t.Fatalf("%s missing Identity link", m.ID)
			}
		}
		if !strings.Contains(get(base, true, 200), base+"/reference.js") {
			t.Fatal(m.ID)
		}
	}
	get("/admin/docs/unknown", true, 404)
}
