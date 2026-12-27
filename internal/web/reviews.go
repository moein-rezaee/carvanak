package web

import (
	"carvanak/internal/reviews"
	"context"
	"net/http"
	"strings"
)

func reviewRoutes(m *http.ServeMux, verify CustomerVerifier, owner catalogAuthenticator, products variantReader, store reviews.Store, names func(context.Context, []string) (map[string]string, error)) {
	const base = "/checkout/api/"
	m.HandleFunc("GET "+base+"moderation", func(w http.ResponseWriter, r *http.Request) {
		if _, ok := owner(r); !ok {
			w.WriteHeader(403)
			return
		}
		rows, e := store.PendingOpinions(r.Context(), r.URL.Query().Get("item"))
		if e != nil {
			w.WriteHeader(503)
			return
		}
		ids := make([]string, len(rows))
		for i, v := range rows {
			ids[i] = v.Item
		}
		if Enabled("customer") && r.URL.Query().Get("authors") == "1" {
			phones := make([]string, len(rows))
			for i, v := range rows {
				phones[i] = v.Subject
			}
			labels, err := names(r.Context(), phones)
			if err == nil {
				for i, v := range rows {
					rows[i].Author = labels[v.Subject]
				}
			}
		}
		items, e := products.items(r, ids)
		if e != nil {
			w.WriteHeader(503)
			return
		}
		reply(w, 200, map[string]any{"reviews": rows, "items": items})
	})
	m.HandleFunc("PUT "+base+"moderation/{id}", func(w http.ResponseWriter, r *http.Request) {
		if _, ok := owner(r); !ok {
			w.WriteHeader(403)
			return
		}
		var in struct {
			Approve *bool
			Reply   string
		}
		if !taxonomyBody(w, r, &in) {
			return
		}
		in.Reply = strings.TrimSpace(in.Reply)
		answer := reviews.Review{Text: in.Reply}
		if in.Approve == nil && in.Reply == "" || in.Reply != "" && ((in.Approve != nil && !*in.Approve) || !answer.Valid()) {
			w.WriteHeader(400)
			return
		}
		var ok bool
		var e error
		if in.Approve == nil {
			ok, e = store.ReplyPending(r.Context(), r.PathValue("id"), in.Reply)
		} else {
			ok, e = store.ModerateWithReply(r.Context(), r.PathValue("id"), *in.Approve, in.Reply)
		}
		if e != nil {
			w.WriteHeader(503)
		} else if !ok {
			w.WriteHeader(409)
		} else {
			w.WriteHeader(204)
		}
	})

	for _, method := range []string{"GET", "PUT", "DELETE"} {
		m.HandleFunc(method+" "+base+"reviews/{id}", func(w http.ResponseWriter, r *http.Request) {
			c := r.Context()
			p, auth := verify(r)
			if !auth && method != "GET" {
				w.WriteHeader(401)
				return
			}
			u := p.VerifiedPhone
			id := r.PathValue("id")
			if !products.valid(w, r, id) {
				return
			}
			fail := func(e error) bool {
				if e != nil {
					w.WriteHeader(503)
					return true
				}
				return false
			}
			switch method {
			case "GET":
				rows, e := store.Opinions(c, id, "")
				if fail(e) {
					return
				}
				var mine *reviews.Review
				if auth {
					own, e := store.Opinions(c, id, u)
					if fail(e) {
						return
					}
					if len(own) > 0 {
						mine = &own[0]
					}
				}
				reply(w, 200, map[string]any{"reviews": rows, "mine": mine})
				return
			case "PUT":
				var in struct {
					Text string
				}
				if !taxonomyBody(w, r, &in) {
					return
				}
				v := reviews.Review{Item: id, Text: in.Text}
				if !v.Valid() {
					w.WriteHeader(400)
					return
				}
				if fail(store.Submit(c, u, v)) {
					return
				}
			case "DELETE":
				if fail(store.RemoveOpinion(c, u, id)) {
					return
				}
			}
			w.WriteHeader(204)
		})
	}
}
