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
	if e := d.PutSession(t.Context(), sha256.Sum256([]byte("test")), time.Now().Unix()+60); e != nil {
		t.Fatal(e)
	}
	docs := WithIntegrationDocs(http.NotFoundHandler(), d, Scalar{})
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		r.AddCookie(&http.Cookie{Name: "carvanak", Value: "test"})
		docs.ServeHTTP(w, r)
	}))
	defer server.Close()
	ctx, cancel := context.WithTimeout(t.Context(), 30*time.Second)
	defer cancel()
	out, e := exec.CommandContext(ctx, chrome, "--headless", "--disable-background-networking", "--no-first-run", "--user-data-dir="+t.TempDir(), "--virtual-time-budget=6000", "--dump-dom", server.URL+"/admin/docs/integration").Output()
	if e != nil {
		t.Fatal(e)
	}
	if strings.Contains(string(out), ">Ask AI<") || !strings.Contains(string(out), "Adjust stock") || !strings.Contains(string(out), "Issue a scoped token") {
		plain := strings.Join(strings.Fields(regexp.MustCompile("<[^>]+>").ReplaceAllString(regexp.MustCompile("(?s)<(style|script).*?</(style|script)>").ReplaceAllString(string(out), ""), " ")), " ")
		t.Log(plain[:min(len(plain), 900)])
		t.Fatalf("missing operations in rendered reference (%d bytes)", len(out))
	}
}
