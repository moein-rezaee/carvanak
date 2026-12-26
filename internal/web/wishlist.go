package web

import (
	"carvanak/internal/wishlist"
	"net/http"
)

func wishlistRoutes(m *http.ServeMux, verify CustomerVerifier, products variantReader, store wishlist.Store) {
	m.HandleFunc("GET /checkout/api/wishlist", func(w http.ResponseWriter, r *http.Request) {
		p, ok := verify(r)
		if !ok {
			w.WriteHeader(401)
			return
		}
		ids, e := store.Favorites(r.Context(), p.VerifiedPhone)
		if e != nil {
			w.WriteHeader(503)
			return
		}
		rows, e := products.items(r, ids)
		if e != nil {
			w.WriteHeader(503)
			return
		}
		reply(w, 200, rows)
	})
	for _, method := range []string{"PUT", "DELETE"} {
		m.HandleFunc(method+" /checkout/api/wishlist/{id}", func(w http.ResponseWriter, r *http.Request) {
			p, ok := verify(r)
			if !ok {
				w.WriteHeader(401)
				return
			}
			id := r.PathValue("id")
			if !products.valid(w, r, id) {
				return
			}
			ok, e := store.Favorite(r.Context(), p.VerifiedPhone, id, method == "PUT")
			if e != nil {
				w.WriteHeader(503)
			} else if !ok {
				w.WriteHeader(409)
			} else {
				w.WriteHeader(204)
			}
		})
	}
}
