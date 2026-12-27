package web

import (
	"bufio"
	"encoding/json"
	"errors"
	"io"
	"mime"
	"net/http"
	"path"
	"strconv"
	"strings"
	"time"

	"carvanak/internal/identity"
	"carvanak/internal/media"
)

func mediaError(w http.ResponseWriter, e error) {
	status, code := 503, "StorageUnavailable"
	switch e {
	case media.Invalid:
		status, code = 400, "InvalidFile"
	case media.Missing:
		status, code = 404, "NotFound"
	case media.Conflict:
		status, code = 409, "Conflict"
	case media.Full:
		status, code = 507, "QuotaExceeded"
	case media.Large:
		status, code = 413, "TooLarge"
	case media.Busy:
		w.Header().Set("Retry-After", "2")
		status, code = 429, "Busy"
	}
	reply(w, status, map[string]string{"code": code})
}
func uploadMedia(w http.ResponseWriter, r *http.Request, s *media.Service, ticket, author string) {
	q := r.URL.Query()
	v := media.Upload{Edit: media.Edit{Name: q.Get("name"), Folder: q.Get("folder"), Alt: q.Get("alt"), Public: q.Get("public") == "true"}, Ticket: ticket, Author: author}
	limit := media.MaxUpload
	if ticket != "" {
		limit = 8 << 20
		v.Folder = ""
		v.Alt = ""
		v.Public = false
	}
	if r.ContentLength > limit {
		mediaError(w, media.Large)
		return
	}
	reader := bufio.NewReader(http.MaxBytesReader(w, r.Body, limit))
	prefix, e := reader.Peek(512)
	if len(prefix) == 0 || e != nil && !errors.Is(e, io.EOF) {
		mediaError(w, media.Invalid)
		return
	}
	v.MIME = http.DetectContentType(prefix)
	switch v.MIME {
	case "image/jpeg", "image/png", "image/webp", "application/pdf", "application/zip", "audio/mpeg", "audio/wave", "audio/ogg", "video/mp4", "video/webm", "application/ogg":
	case "text/plain; charset=utf-8":
		v.MIME = "text/plain"
	default:
		// Binary downloads are served as attachments, never as active content.
		v.MIME = "application/octet-stream"
	}
	if q.Get("imageOnly") == "true" && !strings.HasPrefix(v.MIME, "image/") {
		mediaError(w, media.Invalid)
		return
	}
	if strings.HasPrefix(v.MIME, "image/") && r.ContentLength > media.MaxImage {
		mediaError(w, media.Large)
		return
	}
	f, e := s.Upload(r.Context(), v, reader)
	if e != nil {
		var maxErr *http.MaxBytesError
		if errors.As(e, &maxErr) {
			e = media.Large
		}
		mediaError(w, e)
		return
	}
	reply(w, 201, f)
}
func deliverMedia(w http.ResponseWriter, r *http.Request, s *media.Service, id string, thumb, owner bool, ticket string) {
	w.Header().Set("Cache-Control", "private, no-store")
	f, file, e := s.Open(r.Context(), id, thumb, owner, ticket)
	if e != nil {
		mediaError(w, e)
		return
	}
	defer file.Close()
	w.Header().Set("X-Content-Type-Options", "nosniff")
	w.Header().Set("Content-Security-Policy", "default-src 'none'; sandbox")
	w.Header().Set("Cross-Origin-Resource-Policy", "same-origin")
	w.Header().Set("Content-Type", f.MIME)
	disposition := "attachment"
	if r.URL.Query().Get("download") != "1" && (f.MIME == "image/webp" || strings.HasPrefix(f.MIME, "video/") || strings.HasPrefix(f.MIME, "audio/")) {
		disposition = "inline"
	}
	name := f.Name
	if f.MIME == "image/webp" {
		name = strings.TrimSuffix(name, path.Ext(name)) + ".webp"
	}
	w.Header().Set("Content-Disposition", mime.FormatMediaType(disposition, map[string]string{"filename": name}))
	http.ServeContent(w, r, name, time.Unix(f.Created, 0), file)
}
func MediaRoutes(mux *http.ServeMux, s *media.Service, sessions identity.Store, legacy http.Handler) {
	parts := mediaParts{parts: make(map[string]*mediaPart)}
	owner := ownerSession(sessions)
	mux.HandleFunc("GET /media/", func(w http.ResponseWriter, r *http.Request) {
		key := strings.TrimPrefix(r.URL.Path, "/media/")
		dir, id, _ := strings.Cut(key, "/")
		if (dir == "taxonomy" || dir == "icons") && strings.HasPrefix(id, "m_") && strings.HasSuffix(id, ".webp") {
			deliverMedia(w, r, s, strings.TrimSuffix(id, ".webp"), true, false, "")
			return
		}
		if dir != "library" {
			legacy.ServeHTTP(w, r)
			return
		}
		_, ok := owner(r)
		deliverMedia(w, r, s, id, r.URL.Query().Get("thumb") == "1", ok, "")
	})
	handle := func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-store")
		if _, ok := owner(r); !ok {
			w.WriteHeader(401)
			return
		}
		ctx := r.Context()
		id := r.PathValue("id")
		q := r.URL.Query()
		if r.Method != "GET" && r.Method != "HEAD" && r.Header.Get("X-Carvanak") != "1" {
			w.WriteHeader(403)
			return
		}
		switch r.Method {
		case "GET", "HEAD":
			if id != "" {
				f, e := s.Info(ctx, id)
				if e != nil {
					mediaError(w, e)
					return
				}
				reply(w, 200, f)
				return
			}
			var offset int
			if q.Has("offset") {
				n, e := strconv.Atoi(q.Get("offset"))
				if e != nil {
					mediaError(w, media.Invalid)
					return
				}
				offset = n
			}
			p, e := s.List(ctx, media.Query{Search: q.Get("q"), Folder: q.Get("folder"), Unused: q.Get("unused") == "1", Images: q.Get("images") == "1", Offset: offset})
			if e != nil {
				mediaError(w, e)
				return
			}
			reply(w, 200, p)
		case "POST":
			if q.Get("organize") == "1" {
				var v media.Organization
				if !taxonomyBody(w, r, &v) {
					return
				}
				if e := s.Organize(ctx, v); e != nil {
					mediaError(w, e)
					return
				}
				w.WriteHeader(204)
				return
			}
			if q.Has("part") {
				parts.receive(w, r, func(w http.ResponseWriter, r *http.Request) { uploadMedia(w, r, s, "", "") })
				return
			}
			uploadMedia(w, r, s, "", "")
		case "PUT", "DELETE":
			var v media.Edit
			dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 8192))
			dec.DisallowUnknownFields()
			if dec.Decode(&v) != nil || dec.Decode(new(any)) != io.EOF {
				mediaError(w, media.Invalid)
				return
			}
			var e error
			if r.Method == "DELETE" {
				e = s.Delete(ctx, id, v.Revision)
			} else {
				e = s.Edit(ctx, id, v)
			}
			if e != nil {
				mediaError(w, e)
				return
			}
			w.WriteHeader(204)
		}
	}
	for _, route := range []string{"GET /api/v1/media", "POST /api/v1/media", "GET /api/v1/media/{id}", "PUT /api/v1/media/{id}", "DELETE /api/v1/media/{id}"} {
		mux.Handle(route, http.NewCrossOriginProtection().Handler(http.HandlerFunc(handle)))
	}
}
