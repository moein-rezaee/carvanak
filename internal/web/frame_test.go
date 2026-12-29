package web

import (
	"carvanak/internal/identity"
	"context"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

type frameShop struct{ identity.Store }

func (frameShop) Shop(context.Context) (identity.Shop, error) { return identity.Shop{Lang: "fa"}, nil }

func TestPanelErrorsPreserveStatusAndAPIs(t *testing.T) {
	before := registered
	defer func() { registered = before }()
	if _, _, err := ConfigureInstallation("identity", "", false); err != nil {
		t.Fatal(err)
	}
	for _, code := range []int{403, 404, 500, 503} {
		h := PanelErrors(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { http.Error(w, "original", code) }), frameShop{})
		for _, path := range []string{"/admin/missing", "/admin/api/team", "/healthz", "/api/v1/products", "/assets/unknown"} {
			r := httptest.NewRequest("GET", path, nil)
			r.Header.Set("Accept", "text/html")
			w := httptest.NewRecorder()
			h.ServeHTTP(w, r)
			if w.Code != code {
				t.Fatalf("%s status %d", path, w.Code)
			}
			if path == "/admin/missing" {
				if !strings.Contains(w.Body.String(), "data-mode=\""+httpCode(code)+"\"") || strings.Contains(w.Body.String(), "original") {
					t.Fatal(w.Body.String())
				}
			} else if w.Body.String() != "original\n" {
				t.Fatal(path)
			}
		}
	}
}

func TestPanelChoiceIndependentOfModules(t *testing.T) {
	before := registered
	defer func() { registered = before }()
	for _, selection := range []string{"identity", "identity,customer", "all"} {
		if _, _, err := ConfigureInstallation(selection, "", false); err != nil {
			t.Fatal(err)
		}
		if registered.panelV1 != (selection == "identity") {
			t.Fatal("compatibility", selection)
		}
		for _, mode := range []string{"v1", "legacy"} {
			if err := ConfigurePanel(mode); err != nil {
				t.Fatal(err)
			}
			h := PanelErrors(http.NotFoundHandler(), frameShop{})
			for _, path := range []string{"/admin/missing", "/checkout/missing", "/admin/api/missing", "/missing"} {
				req := httptest.NewRequest("GET", path, nil)
				req.Header.Set("Accept", "text/html")
				w := httptest.NewRecorder()
				h.ServeHTTP(w, req)
				if w.Code != 404 || strings.Contains(w.Body.String(), "data-mode=\"404\"") != (mode == "v1" && path == "/admin/missing") {
					t.Fatalf("%s %s %s: %s", selection, mode, path, w.Body.String())
				}
			}
		}
	}
	if ConfigurePanel("unknown") == nil {
		t.Fatal("unknown panel accepted")
	}
}
