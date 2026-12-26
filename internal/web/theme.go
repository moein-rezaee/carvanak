package web

import (
	"carvanak/internal/theme"
	"crypto/sha256"
	"encoding/base64"
	"html/template"
	"io"
	"net/http"
	"strings"
)

var shopHash = func() string {
	src, err := files.ReadFile("assets/shop.js")
	if err != nil {
		panic(err)
	}
	hash := sha256.Sum256(src)
	return "sha256-" + base64.StdEncoding.EncodeToString(hash[:])
}()

func themeRoutes(m *http.ServeMux, s *theme.Service, auth catalogAuthenticator) {
	h := func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-store")
		if _, ok := auth(r); !ok {
			w.WriteHeader(401)
			return
		}
		var v any
		var err error
		status := 200
		if r.URL.Path == "/api/v1/themes/home" {
			if r.Method == "PUT" {
				if r.Header.Get("X-Carvanak") != "1" || strings.TrimSpace(strings.Split(r.Header.Get("Content-Type"), ";")[0]) != "application/json" {
					w.WriteHeader(415)
					return
				}
				var h theme.Home
				if !taxonomyBody(w, r, &h) {
					return
				}
				err = s.SaveHome(r.Context(), h)
				status = 204
			} else {
				v, err = s.Store.Home(r.Context())
			}
		} else if r.Method != "POST" {
			v, err = s.Store.Themes(r.Context())
		} else if r.Header.Get("X-Carvanak") != "1" {
			w.WriteHeader(415)
			return
		} else if r.URL.Path == "/api/v1/themes" {
			if r.Header.Get("Content-Type") != "application/zip" {
				w.WriteHeader(415)
				return
			}
			data, e := io.ReadAll(http.MaxBytesReader(w, r.Body, 256<<10))
			if e != nil {
				w.WriteHeader(413)
				return
			}
			v, err = s.Install(r.Context(), data)
			status = 201
		} else {
			var body struct {
				Revision *int64 `json:"revision"`
			}
			if strings.TrimSpace(strings.Split(r.Header.Get("Content-Type"), ";")[0]) != "application/json" {
				w.WriteHeader(415)
				return
			}
			if !taxonomyBody(w, r, &body) {
				return
			}
			if body.Revision == nil {
				bad(w, "RevisionRequired")
				return
			}
			err = s.Switch(r.Context(), r.PathValue("id"), *body.Revision)
			status = 204
		}
		switch err {
		case nil:
			if status == 204 {
				w.WriteHeader(status)
			} else {
				reply(w, status, v)
			}
		case theme.Invalid:
			bad(w, "InvalidTheme")
		case theme.Missing:
			w.WriteHeader(404)
		case theme.Conflict:
			w.WriteHeader(409)
		default:
			w.WriteHeader(503)
		}
	}
	for _, route := range []string{"GET /api/v1/themes/home", "PUT /api/v1/themes/home", "GET /api/v1/themes", "POST /api/v1/themes", "POST /api/v1/themes/{id}/activate", "POST /api/v1/themes/rollback"} {
		m.HandleFunc(route, h)
	}
}
func decorate(w http.ResponseWriter, r *http.Request, s *theme.Service, auth catalogAuthenticator, v theme.View, data map[string]any) bool {
	id := r.URL.Query().Get("theme_preview")
	if r.URL.Query().Has("theme_preview") {
		w.Header().Set("X-Robots-Tag", "noindex, nofollow")
		w.Header().Set("Referrer-Policy", "no-referrer")
		if _, ok := auth(r); !ok {
			w.WriteHeader(401)
			return false
		}
		if id == "" {
			w.WriteHeader(400)
			return false
		}

	}
	b, e := s.Store.Theme(r.Context(), id)
	if id == theme.Default || (id == "" && e == theme.Missing) {
		pre, post, err := s.Renderer.Render(theme.Bundle{Layout: primaryLayout}, v)
		if err == nil {
			data["Start"] = template.HTML(pre)
			data["End"] = template.HTML(post)
		}
		return true
	}
	if e == nil {
		pre, post, err := s.Renderer.Render(b, v)
		if err == nil {
			hash := sha256.Sum256([]byte(b.CSS))
			w.Header().Set("Content-Security-Policy", "default-src 'self'; script-src '"+shopHash+"'; style-src 'self' 'sha256-"+base64.StdEncoding.EncodeToString(hash[:])+"'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")
			data["Style"] = template.CSS(b.CSS)
			data["Start"] = template.HTML(pre)
			data["End"] = template.HTML(post)
			return true
		}
		e = err
	}
	if id == "" {
		return true
	}
	if e == theme.Missing {
		w.WriteHeader(404)
	} else {
		w.WriteHeader(422)
	}
	return false
}
