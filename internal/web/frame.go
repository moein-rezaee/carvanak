package web

import (
	"carvanak/internal/identity"
	"html/template"
	"net/http"
	"strings"
)

var frame = template.Must(template.ParseFS(files, "frame.html"))

func barePanel() bool { return len(registered.modules) == 1 && Enabled("identity") }

func renderFrame(w http.ResponseWriter, s identity.Shop, mode string, status int) {
	if s.Lang == "" {
		s.Lang = "fa"
	}
	titles := map[string][2]string{"admin": {"پیشخوان", "Dashboard"}, "login": {"ورود", "Sign in"}, "signup": {"ایجاد حساب کاربری", "Create account"}, "development": {"در حال ساخت", "Under construction"}}
	title := mode
	if pair, ok := titles[mode]; ok {
		title = pair[0]
		if s.Lang == "en" {
			title = pair[1]
		}
	}
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Header().Set("Cache-Control", "private, no-store")
	w.Header().Set("X-Robots-Tag", "noindex, nofollow")
	w.Header().Set("Content-Security-Policy", "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")
	if status >= 400 {
		w.Header().Set("X-Carvanak-Status", mode)
	}
	w.WriteHeader(status)
	frame.Execute(w, struct {
		identity.Shop
		Mode, Title string
	}{s, mode, title})
}

// Only replace document errors. API clients keep their status and response body.
func PanelErrors(next http.Handler, store identity.Store) http.Handler {
	if !barePanel() {
		return next
	}
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		p := r.URL.Path
		api := strings.HasPrefix(p, "/admin/api/") || strings.HasPrefix(p, "/admin/docs/") ||
			strings.HasPrefix(p, "/api/") || strings.HasPrefix(p, "/v1/") || strings.HasPrefix(p, "/assets/") || p == "/healthz"
		if r.Method != "GET" || api || !strings.Contains(r.Header.Get("Accept"), "text/html") {
			next.ServeHTTP(w, r)
			return
		}
		out := &documentWriter{ResponseWriter: w}
		next.ServeHTTP(out, r)
		if out.failure != 0 {
			s, _ := store.Shop(r.Context())
			renderFrame(w, s, httpCode(out.failure), out.failure)
		}
	})
}

type documentWriter struct {
	http.ResponseWriter
	failure int
	sent    bool
}

func httpCode(code int) string {
	return map[int]string{403: "403", 404: "404", 500: "500", 503: "503"}[code]
}
func (w *documentWriter) WriteHeader(code int) {
	if w.sent {
		return
	}
	w.sent = true
	if httpCode(code) != "" && w.Header().Get("X-Carvanak-Status") == "" {
		w.failure = code
		return
	}
	w.ResponseWriter.WriteHeader(code)
}
func (w *documentWriter) Write(b []byte) (int, error) {
	if w.failure != 0 {
		return len(b), nil
	}
	w.sent = true
	return w.ResponseWriter.Write(b)
}
