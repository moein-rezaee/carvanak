package web

import (
	"context"
	"crypto/sha256"
	"net/http"
	"net/http/httptest"
	"os"
	"os/exec"
	"regexp"
	"strings"
	"testing"
	"time"
)

// Set CARVANAK_TEST_CHROME to a local Chromium executable for a real offline render.
func TestScalarOffline(t *testing.T) {
	chrome := os.Getenv("CARVANAK_TEST_CHROME")
	if chrome == "" {
		t.Skip("no headless browser configured")
	}
	d := customerDB(t)
	if e := d.PutSession(t.Context(), sha256.Sum256([]byte("test")), time.Now().Unix()+100); e != nil {
		t.Fatal(e)
	}
	docs := WithIntegrationDocs(http.NotFoundHandler(), d, Scalar{})
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		r.AddCookie(&http.Cookie{Name: "carvanak", Value: "test"})
		docs.ServeHTTP(w, r)
	}))
	defer server.Close()
	for _, tc := range []struct {
		path   string
		labels []string
	}{
		{"/admin/docs/integration", []string{"Adjust stock", "Issue a scoped token"}},
		{"/admin/docs/customer?mode=light", []string{"ListCustomer", "CreateRealCustomer", "MyGetAddresses", "DeletePhone"}},
		{"/admin/docs/customer?mode=dark", []string{"ListCustomer", "CreateRealCustomer", "MyGetAddresses", "DeletePhone"}},
	} {
		t.Run(tc.path, func(t *testing.T) {
			ctx, cancel := context.WithTimeout(t.Context(), 30*time.Second)
			defer cancel()
			out, e := exec.CommandContext(ctx, chrome, "--headless", "--disable-background-networking", "--no-first-run", "--user-data-dir="+t.TempDir(), "--virtual-time-budget=6000", "--dump-dom", server.URL+tc.path).Output()
			if e != nil {
				t.Fatal(e)
			}
			for _, label := range tc.labels {
				if strings.Contains(string(out), ">Ask AI<") || !strings.Contains(string(out), label) {
					plain := strings.Join(strings.Fields(regexp.MustCompile("<[^>]+>").ReplaceAllString(regexp.MustCompile("(?s)<(style|script).*?</(style|script)>").ReplaceAllString(string(out), ""), " ")), " ")
					t.Log(plain[:min(len(plain), 900)])
					t.Fatalf("missing %s in rendered reference (%d bytes)", label, len(out))
				}
			}
		})
	}
}
