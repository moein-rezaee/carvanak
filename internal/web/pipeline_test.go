package web

import (
	"carvanak/internal/catalog"
	"carvanak/internal/platform/sqlite"
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"reflect"
	"strings"
	"testing"
)

func TestReferencePipeline(t *testing.T) {
	raw, err := os.ReadFile("testdata/pipeline.json")
	if err != nil {
		t.Fatal(err)
	}
	var cases []struct {
		Path, Method, Data, Mime, Content string
		Status                            int
		Body                              map[string]any
	}
	if err = json.Unmarshal(raw, &cases); err != nil || len(cases) != 132 {
		t.Fatal(err, len(cases))
	}
	db, err := sqlite.Open(filepath.Join(t.TempDir(), "pipeline.db"))
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	h := catalogHTTP(catalog.Service{Store: db}, func(*http.Request) (catalogPrincipal, bool) {
		return catalogPrincipal{Scopes: []string{"catalog.write"}}, true
	})
	for _, v := range cases {
		t.Run(v.Method+"/"+v.Path, func(t *testing.T) {
			r := httptest.NewRequest(v.Method, "/v1/api/"+v.Path, strings.NewReader(v.Data))
			if v.Content != "" {
				r.Header.Set("Content-Type", v.Content)
			} else if v.Method == "POST" || v.Data != "" {
				r.Header.Set("Content-Type", "application/json; charset=utf-8")
			}
			w := httptest.NewRecorder()
			h(w, r)
			// These Market operations had no write adapter. Fixture IDs abc and i are absent locally.
			if v.Status == 501 {
				if v.Method == "POST" && v.Path == "Item" {
					var out struct{ ID string }
					if w.Code != 201 || json.Unmarshal(w.Body.Bytes(), &out) != nil || out.ID == "" {
						t.Fatal(w.Code, w.Body.String())
					}
				} else if w.Code != 404 {
					t.Fatal(w.Code, w.Body.String())
				}
				return
			}
			var got map[string]any
			if err := json.Unmarshal(w.Body.Bytes(), &got); err != nil {
				t.Fatal(w.Code, err)
			}
			trace, _ := got["traceId"].(string)
			delete(got, "traceId")
			if trace == "" || w.Code != v.Status || strings.Split(w.Header().Get("Content-Type"), ";")[0] != v.Mime || !reflect.DeepEqual(got, v.Body) {
				t.Fatalf("got %d %v want %d %v", w.Code, got, v.Status, v.Body)
			}
		})
	}
}

func TestReferenceCORS(t *testing.T) {
	raw, err := os.ReadFile("testdata/cors.json")
	if err != nil {
		t.Fatal(err)
	}
	var cases []struct {
		Method  string
		Status  int
		Headers map[string]string
	}
	if err = json.Unmarshal(raw, &cases); err != nil || len(cases) != 3 {
		t.Fatal(err)
	}
	h := catalogHTTP(catalog.Service{}, func(*http.Request) (catalogPrincipal, bool) { return catalogPrincipal{}, false })
	for _, v := range cases {
		t.Run(v.Method, func(t *testing.T) {
			r := httptest.NewRequest(v.Method, "/v1/api/Unit", nil)
			r.Header.Set("Origin", "https://example.org")
			if v.Method == "OPTIONS" {
				r.Header.Set("Access-Control-Request-Method", "POST")
				r.Header.Set("Access-Control-Request-Headers", "authorization, content-type")
			}
			w := httptest.NewRecorder()
			h(w, r)
			if w.Code != v.Status || w.Header().Get("Access-Control-Allow-Credentials") != "" {
				t.Fatal(w.Code, w.Header())
			}
			for k, value := range v.Headers {
				if w.Header().Get(k) != value {
					t.Fatal(k, w.Header())
				}
			}
		})
	}
}

type brokenCatalog struct {
	catalog.Store
	calls int
}

func (s *brokenCatalog) Snapshot(context.Context) (catalog.Snapshot, error) {
	s.calls++
	panic("private database detail")
}
func TestCatalogPipelineOrder(t *testing.T) {
	s := new(brokenCatalog)
	h := catalogHTTP(catalog.Service{Store: s}, func(r *http.Request) (catalogPrincipal, bool) {
		return catalogPrincipal{Role: "SuperAdmin"}, r.Header.Get("Authorization") != ""
	})
	for _, v := range []struct {
		path, data string
		auth       bool
		status     int
	}{
		{"Price/ResolveBatch", "{", false, 401},
		{"Price/ResolveBatch", "{}", true, 400},
		{"Stock/CheckAvailabilityBatch", `{"items":[{}]}`, true, 400},
		{"Product?pageSize=0", "", false, 400},
		{"Product", "", false, 500},
	} {
		method := "GET"
		if v.data != "" {
			method = "POST"
		}
		r := httptest.NewRequest(method, "/v1/api/"+v.path, strings.NewReader(v.data))
		if v.auth {
			r.Header.Set("Authorization", "test")
		}
		r.Header.Set("Content-Type", "application/json")
		w := httptest.NewRecorder()
		h(w, r)
		if w.Code != v.status || strings.Contains(w.Body.String(), "private database detail") || v.status == 500 && !strings.Contains(w.Body.String(), "server_error") {
			t.Fatal(v, w.Code, w.Body.String())
		}
		if v.status != 500 && s.calls != 0 {
			t.Fatal("validation touched database")
		}
	}
	if s.calls != 1 {
		t.Fatal(s.calls)
	}
}

func TestCatalogDecimalBounds(t *testing.T) {
	for raw, want := range map[string]string{
		"1e2": "100", "-2.5e-2": "-0.025", "79228162514264337593543950335": "79228162514264337593543950335", "79228162514264337593543950336": "", "1e2147483647": "", "1e-1000": "0", "0.00000000000000000000000000005": "0", "0.00000000000000000000000000015": "0.0000000000000000000000000002",
	} {
		n, ok := queryDecimal(raw)
		if ok != (want != "") || ok && n.String() != want {
			t.Fatal(raw, n, ok)
		}
	}
}
