package web

import (
	"carvanak/internal/identity"
	_ "embed"
	"net/http"
)

type DocumentationRenderer interface {
	ServeHTTP(http.ResponseWriter, *http.Request)
}

//go:embed integration.openapi.json
var integrationSpec []byte

//go:embed scalar/standalone.js.gz
var scalarJS []byte

type Scalar struct{}

func (Scalar) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	switch r.URL.Path {
	case "/admin/docs/integration/reference.js":
		w.Header().Set("Content-Type", "text/javascript; charset=utf-8")
		w.Header().Set("Content-Encoding", "gzip")
		w.Write(scalarJS)
	case "/admin/docs/integration":
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		w.Header().Set("Content-Security-Policy", "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; connect-src 'self'; worker-src blob:; frame-ancestors 'none'; base-uri 'none'")
		ioText := `<!doctype html><html lang="en" dir="ltr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Carvanak Integration API</title></head><body><script id="api-reference" data-url="/api/v1/openapi.json" data-configuration='{"agent":{"disabled":true},"defaultOpenAllTags":true,"withDefaultFonts":false,"telemetry":false,"persistAuth":false,"showDeveloperTools":"never","hideClientButton":true}'></script><script src="/admin/docs/integration/reference.js"></script></body></html>`
		w.Write([]byte(ioText))
	default:
		http.NotFound(w, r)
	}
}
func WithIntegrationDocs(next http.Handler, sessions identity.Store, renderer DocumentationRenderer) http.Handler {
	owner := ownerSession(sessions)
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/admin/docs", "/admin/docs/integration", "/admin/docs/integration/reference.js", "/api/v1/openapi.json":
		default:
			next.ServeHTTP(w, r)
			return
		}
		w.Header().Set("Cache-Control", "private, no-store")
		if r.Method != "GET" {
			w.Header().Set("Allow", "GET")
			w.WriteHeader(405)
			return
		}
		if _, yes := owner(r); !yes {
			w.WriteHeader(401)
			return
		}
		switch r.URL.Path {
		case "/admin/docs":
			http.Redirect(w, r, "/admin/docs/integration", 302)
		case "/api/v1/openapi.json":
			w.Header().Set("Content-Type", "application/json")
			w.Write(integrationSpec)
		default:
			renderer.ServeHTTP(w, r)
		}
	})
}
