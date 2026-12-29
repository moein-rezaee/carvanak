package web

import (
	"carvanak/internal/identity"
	"crypto/sha256"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"testing"
	"testing/fstest"
	"time"
)

func TestContributionAccess(t *testing.T) {
	old := registered
	t.Cleanup(func() { registered = old })
	all, err := readRegistry(os.DirFS("testdata/manifest"))
	if err != nil {
		t.Fatal(err)
	}
	db := customerDB(t)
	if err = db.PutSession(t.Context(), sha256.Sum256([]byte("owner")), time.Now().Unix()+60); err != nil {
		t.Fatal(err)
	}
	staff := &matrixStaff{Team: db}
	for _, off := range []string{"", "probe", ""} {
		registered, _, err = all.resolve(off)
		if err != nil {
			t.Fatal(err)
		}
		keys, steps := RegistrationKeys()
		if off == "" && (len(keys) != 2 || len(steps) != 1 || steps[0] != "probe.initial") {
			t.Fatal(keys, steps)
		}
		if off != "" && (len(keys)+len(steps) != 0) {
			t.Fatal("disabled contributions")
		}
		mux := http.NewServeMux()
		adapters := map[string]http.Handler{}
		for _, key := range keys {
			adapters[key] = http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { w.WriteHeader(204) })
		}
		MountContributions(mux, db, adapters)
		mux.Handle("/", WithIntegrationDocs(http.NotFoundHandler(), db, Scalar{}))
		mux.HandleFunc("GET /admin", func(w http.ResponseWriter, r *http.Request) {
			renderFrame(w, identity.Shop{Lang: "fa"}, "admin", 200, registered.pages(r)...)
		})
		h := TeamAccess(mux, db, staff)
		request := func(token, method, path string, want int) string {
			t.Helper()
			r := httptest.NewRequest(method, path, nil)
			if token != "" {
				r.AddCookie(&http.Cookie{Name: "carvanak", Value: token})
			}
			r.Header.Set("X-Carvanak", "1")
			w := httptest.NewRecorder()
			h.ServeHTTP(w, r)
			if w.Code != want {
				t.Fatalf("%s %s %s got %d want %d", token, method, path, w.Code, want)
			}
			return w.Body.String()
		}
		const api = "/admin/api/modules/probe/report"
		const docs = "/admin/docs/probe"
		staff.scopes = nil
		if off != "" {
			for _, path := range []string{api, docs, docs + "/openapi.json", docs + "/reference.js"} {
				request("owner", "GET", path, 404)
			}
			if strings.Contains(request("owner", "GET", "/admin", 200), "data-page=") {
				t.Fatal("disabled menu")
			}
			continue
		}
		for _, path := range []string{api, docs, docs + "/openapi.json"} {
			request("", "GET", path, 401)
		}
		request("owner", "POST", api, 204)
		staff.scopes = []string{"other.read"}
		request("staff", "GET", api, 403)
		request("staff", "GET", docs, 403)
		request("staff", "GET", docs+"/openapi.json", 403)
		if strings.Contains(request("staff", "GET", "/admin", 200), "data-page=") {
			t.Fatal("unauthorized menu")
		}
		staff.scopes = []string{"probe.read"}
		request("staff", "GET", api, 204)
		request("staff", "POST", api, 403)
		if !strings.Contains(request("staff", "GET", "/admin", 200), `data-page="probe"`) {
			t.Fatal("missing menu")
		}
		if !strings.Contains(request("staff", "GET", docs, 200), docs+"/openapi.json") {
			t.Fatal("missing Scalar")
		}
		if !strings.Contains(request("staff", "GET", docs+"/openapi.json", 200), "Report") {
			t.Fatal("missing schema")
		}
		staff.scopes = []string{"probe.write"}
		request("staff", "POST", api, 204)
	}
}

func TestContributionValidation(t *testing.T) {
	for _, pair := range [][2]string{{"read-report", "save-report"}, {"probe.write", "probe.read"}, {"probe.read", "other.read"}, {`"schema":"Report"`, `"schema":"Missing"`}, {"1.0.0", "bad"}, {"initial", "initial\",\"initial"}, {"modules/probe/report", "team"}} {
		files := fstest.MapFS{}
		for _, name := range []string{"modules/probe.json", "probe.openapi.json"} {
			data, err := os.ReadFile("testdata/manifest/" + name)
			if err != nil {
				t.Fatal(err)
			}
			files[name] = &fstest.MapFile{Data: []byte(strings.ReplaceAll(string(data), pair[0], pair[1]))}
		}
		if _, err := readRegistry(files); err == nil {
			t.Error("accepted", pair)
		}
	}
}
func TestOptionalContribution(t *testing.T) {
	data, err := os.ReadFile("testdata/manifest/probe.openapi.json")
	if err != nil {
		t.Fatal(err)
	}
	manifest, err := os.ReadFile("testdata/manifest/modules/probe.json")
	if err != nil {
		t.Fatal(err)
	}
	files := fstest.MapFS{"modules/probe.json": {Data: manifest}, "probe.openapi.json": {Data: []byte(strings.Replace(string(data), `"post":{`, `"post":{"x-needs":"media",`, 1))}}
	r, err := readRegistry(files)
	if err != nil {
		t.Fatal(err)
	}
	r.modules = append(r.modules, module{ID: "media"})
	for _, off := range []string{"", "media", ""} {
		active, _, err := r.resolve(off)
		if err != nil {
			t.Fatal(err)
		}
		routes, _ := active.plan()
		if (len(routes) == 2) != (off == "") || strings.Contains(string(active.specs["probe"]), "save-report") != (off == "") {
			t.Fatal("optional route drift", off)
		}
	}
	r.modules[0].Contribution.Compatible = map[string]string{"media": "2.0.0"}
	if _, _, err = r.resolve(""); err == nil {
		t.Fatal("incompatible version")
	}
}
