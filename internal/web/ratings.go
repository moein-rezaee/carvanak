package web

import (
	"carvanak/internal/catalog"
	"carvanak/internal/identity"
	"carvanak/internal/ratings"
	"context"
	"github.com/google/uuid"
	"net/http"
)

func RatingsEnabled() bool {
	for _, m := range registered.modules {
		if m.ID == "ratings" {
			return true
		}
	}
	return false
}
func NewRatings(store ratings.Store, products catalog.Reader, shop identity.Store) *ratings.Service {
	if !RatingsEnabled() {
		return nil
	}
	return &ratings.Service{Store: store, Targets: map[string]ratings.Resolver{
		"product": func(c context.Context, key string) (string, error) {
			if id, e := uuid.Parse(key); e != nil || id.String() != key {
				return "", nil
			}
			s, e := catalog.ReadItems(c, products, []string{key})
			if e != nil {
				return "", e
			}
			for _, g := range s.Storefront() {
				for _, v := range g.Items {
					if v.PublicID == key {
						return g.Name + " · " + v.Code, nil
					}
				}
			}
			return "", nil
		},
		"seller": func(c context.Context, key string) (string, error) {
			if key != "store" {
				return "", nil
			}
			s, e := shop.Shop(c)
			return s.Name, e
		},
	}}
}
func ratingRoutes(m *http.ServeMux, verify CustomerVerifier, owner catalogAuthenticator, s ratings.Service) {
	const base = "/checkout/api/ratings/"
	m.HandleFunc("GET "+base+"pending", func(w http.ResponseWriter, r *http.Request) {
		if _, ok := owner(r); !ok {
			w.WriteHeader(403)
			return
		}
		rows, e := s.Store.PendingRatings(r.Context())
		if e != nil {
			w.WriteHeader(503)
			return
		}
		reply(w, 200, rows)
	})
	m.HandleFunc("PUT "+base+"pending/{id}", func(w http.ResponseWriter, r *http.Request) {
		if _, ok := owner(r); !ok {
			w.WriteHeader(403)
			return
		}
		var v struct{ Approve *bool }
		if !taxonomyBody(w, r, &v) {
			return
		}
		if v.Approve == nil {
			w.WriteHeader(400)
			return
		}
		ok, e := s.Store.DecideRating(r.Context(), r.PathValue("id"), *v.Approve)
		if e != nil {
			w.WriteHeader(503)
		} else if !ok {
			w.WriteHeader(409)
		} else {
			w.WriteHeader(204)
		}
	})
	for _, method := range []string{"GET", "PUT", "DELETE"} {
		m.HandleFunc(method+" "+base+"{kind}/{key}", func(w http.ResponseWriter, r *http.Request) {
			c := r.Context()
			p, ok := verify(r)
			if method != "GET" && !ok {
				w.WriteHeader(401)
				return
			}
			t := ratings.Target{Kind: r.PathValue("kind"), Key: r.PathValue("key")}
			resolve := s.Targets[t.Kind]
			if resolve == nil {
				w.WriteHeader(404)
				return
			}
			if method != "DELETE" {
				name, e := resolve(c, t.Key)
				if e != nil {
					w.WriteHeader(503)
					return
				}
				if name == "" {
					w.WriteHeader(404)
					return
				}
			}
			var e error
			switch method {
			case "GET":
				v, err := s.Store.Score(c, t, p.VerifiedPhone)
				if err != nil {
					w.WriteHeader(503)
					return
				}
				reply(w, 200, v)
				return
			case "PUT":
				var v struct{ Stars int }
				if !taxonomyBody(w, r, &v) {
					return
				}
				if !ratings.Valid(v.Stars) {
					w.WriteHeader(400)
					return
				}
				e = s.Store.Rate(c, t, p.VerifiedPhone, v.Stars)
			case "DELETE":
				e = s.Store.Withdraw(c, t, p.VerifiedPhone)
			}
			if e != nil {
				w.WriteHeader(503)
				return
			}
			w.WriteHeader(204)
		})
	}
}
