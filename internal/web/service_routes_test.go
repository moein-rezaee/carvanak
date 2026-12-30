package web

import (
	"context"
	"crypto/sha256"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func TestScalarServiceViews(t *testing.T) {
	old := registered
	defer func() { registered = old }()
	if _, _, e := ConfigureInstallation("users", "", false); e != nil {
		t.Fatal(e)
	}
	db := customerDB(t)
	if err := db.PutSession(t.Context(), sha256.Sum256([]byte("owner")), time.Now().Unix()+60); err != nil {
		t.Fatal(err)
	}
	h := WithIntegrationDocs(http.NotFoundHandler(), db, Scalar{})
	get := func(path, token string, want int) string {
		t.Helper()
		r := httptest.NewRequest("GET", "/admin/docs/users"+path, nil)
		if token != "" {
			r.AddCookie(&http.Cookie{Name: "carvanak", Value: token})
		}
		if token == "staff" {
			r = r.WithContext(context.WithValue(r.Context(), staffKey{}, []string{"users.read"}))
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != want {
			t.Fatalf("%s got %d", path, w.Code)
		}
		return w.Body.String()
	}
	before := get("/openapi.json", "owner", 200)
	guide := get("/openapi.json?reference=dark", "owner", 200)
	if strings.Contains(before, "Authentication by API") || strings.Contains(get("/openapi.json?reference=dark", "staff", 200), "Authentication by API") {
		t.Fatal("private guide exposed")
	}
	for _, label := range []string{"Panel · Session", "JWT Bearer", "OAuth 2.0"} {
		if !strings.Contains(guide, label) {
			t.Fatal(label)
		}
	}
	for view, label := range map[string]string{"panel": "Panel · Session", "service": "Standalone · JWT Bearer", "iam": "Service to service · OAuth 2.0"} {
		rendered := get("/openapi.json?reference=light&view="+view, "owner", 200)
		if strings.Count(rendered, "✓") != 1 || !strings.Contains(rendered, "✓ "+label) {
			t.Fatal(view)
		}
		for _, entry := range userReferenceLabels {
			if !strings.Contains(rendered, `"summary":"`+entry.name+`"`) || !strings.Contains(rendered, `"tags":["`+entry.group+`"]`) {
				t.Fatal(entry)
			}
		}
	}
	shell := get("?panel=1", "owner", 200)
	if !strings.Contains(shell, `"sources":[`) || !strings.Contains(shell, "?view=service") || !strings.Contains(shell, "?view=iam") || strings.Contains(shell, `"hideTestRequestButton":true`) {
		t.Fatal("missing native document selector or authentication")
	}
	if strings.Contains(get("?panel=1", "staff", 200), `"sources":[`) {
		t.Fatal("staff can see private sources")
	}
	for _, view := range []string{"service", "iam"} {
		url := "/openapi.json?view=" + view
		get(url, "", 401)
		get(url, "staff", 403)
		get("?view="+view, "staff", 403)
		html := get("?view="+view, "owner", 200)
		if !strings.Contains(html, `"default":true,"slug":"`+view+`"`) || !strings.Contains(html, url) || strings.Contains(html, `"hideTestRequestButton":true`) {
			t.Fatal(view)
		}
		raw := get(url, "owner", 200)
		for _, code := range []string{"unauthorized", "forbidden"} {
			_, msg := localizedProblem(nil, "", "service.", code)
			if !strings.Contains(raw, msg) {
				t.Fatal("missing private message", view)
			}
		}
		if (view == "iam") != strings.Contains(raw, "curl -fsS") {
			t.Fatal("wrong token flow", view)
		}
		if !strings.Contains(raw, "How to obtain a token") || strings.Contains(raw, "X-Carvanak") || strings.Contains(raw, `"session"`) {
			t.Fatal("panel scheme leaked")
		}
		var doc struct {
			Paths map[string]map[string]struct {
				Security  []map[string][]string
				Responses map[string]json.RawMessage
			}
		}
		if e := json.Unmarshal([]byte(raw), &doc); e != nil {
			t.Fatal(e)
		}
		count := 0
		for path, methods := range doc.Paths {
			if strings.HasPrefix(path, IAMPrefix+"/") != (view == "iam") {
				t.Fatal(path)
			}
			for method, op := range methods {
				count++
				if len(op.Security) != 1 || len(op.Security[0]) != 2 || op.Security[0]["delegation"] == nil {
					t.Fatal(path)
				}
				if view == "iam" {
					if strings.Join(op.Security[0]["oauth2"], " ") != "iam.users" {
						t.Fatal(path)
					}
					if method == "get" && !strings.Contains(string(op.Responses["200"]), `"rows"`) {
						t.Fatal(path)
					}
				} else if op.Security[0]["serviceToken"] == nil {
					t.Fatal(path)
				}
			}
		}
		if count != 10 {
			t.Fatal(count)
		}
	}
	get("/openapi.json?view=unknown", "owner", 404)
	if before != get("/openapi.json", "owner", 200) {
		t.Fatal("mutated panel contract")
	}
	if _, _, e := ConfigureInstallation("identity", "", false); e != nil {
		t.Fatal(e)
	}
	get("/openapi.json?view=iam", "owner", 404)
}
