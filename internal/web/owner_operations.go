package web

import (
	"carvanak/internal/catalog"
	"carvanak/internal/identity"
	"context"
	"crypto/sha256"
	"net/http"
	"strconv"
)

type ownerActivity interface {
	ActiveOwners(context.Context) (int, error)
	EndOtherOwners(context.Context, [32]byte) error
}
type pushReport interface {
	PushCounts(context.Context) (int, int, error)
}
type wishReport interface {
	WishCounts(context.Context, []string) (map[string]int, error)
	PopularWishes(context.Context, int) ([]string, []int, error)
}

func OwnerOperations(m *http.ServeMux, store identity.Store, sessions ownerActivity, push pushReport, wishes wishReport, products catalog.Reader) {
	owner := ownerSession(store)
	route := func(pattern string, fn func(*http.Request) (any, error)) {
		m.Handle(pattern, http.NewCrossOriginProtection().Handler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.Header().Set("Cache-Control", "private, no-store")
			if _, ok := owner(r); !ok {
				w.WriteHeader(401)
				return
			}
			if r.Method == "DELETE" && r.Header.Get("X-Carvanak") != "1" {
				w.WriteHeader(403)
				return
			}
			result, e := fn(r)
			if e != nil {
				w.WriteHeader(503)
				return
			}
			if result == nil {
				w.WriteHeader(204)
				return
			}
			reply(w, 200, result)
		})))
	}
	route("GET /admin/api/sessions", func(r *http.Request) (any, error) {
		n, e := sessions.ActiveOwners(r.Context())
		return map[string]int{"activeSessions": n}, e
	})
	route("DELETE /admin/api/sessions/others", func(r *http.Request) (any, error) {
		return nil, sessions.EndOtherOwners(r.Context(), sha256.Sum256([]byte(cookieValue(r, "carvanak"))))
	})
	if Enabled("notification") {
		route("GET /v1/api/Push/Counts", func(r *http.Request) (any, error) {
			a, b, e := push.PushCounts(r.Context())
			return map[string]int{"activeSubscriptions": a, "inactiveSubscriptions": b}, e
		})
	}
	if Enabled("wishlist") {
		route("GET /admin/api/popular-wishes", func(r *http.Request) (any, error) {
			if ids := r.URL.Query()["item"]; len(ids) > 0 && len(ids) <= 100 {
				counts, e := wishes.WishCounts(r.Context(), ids)
				return map[string]any{"counts": counts}, e
			}
			page, _ := strconv.Atoi(r.URL.Query().Get("pageNumber"))
			if page < 1 || page > 1000000 {
				page = 1
			}
			ids, counts, e := wishes.PopularWishes(r.Context(), (page-1)*50)
			if e != nil {
				return nil, e
			}
			more := len(ids) > 50
			if more {
				ids = ids[:50]
			}
			type item struct {
				variantView
				Count int `json:"count"`
			}
			out := []item{}
			if len(ids) > 0 {
				rows, e := (variantReader{products}).items(r, ids)
				if e != nil {
					return nil, e
				}
				for i, v := range rows {
					out = append(out, item{v, counts[i]})
				}
			}
			return map[string]any{"items": out, "hasNext": more}, nil
		})
	}
}
