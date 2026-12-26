package web

import (
	"carvanak/internal/catalog"
	"net/http"
	"strings"
)

// Native management is kept outside the 45 reference routes.
func variants(s catalog.Service, authenticate catalogAuthenticator) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-store")
		p, ok := authenticate(r)
		if !ok {
			w.WriteHeader(401)
			return
		}
		if !p.allows(catalogRoute{Permission: "Catalog.Item.Update"}) {
			w.WriteHeader(403)
			return
		}
		if r.Method == "PUT" {
			if r.Header.Get("X-Carvanak") != "1" || !strings.HasPrefix(r.Header.Get("Content-Type"), "application/json") {
				w.WriteHeader(415)
				return
			}
			var v catalog.VariantEdit
			if !body(w, r, &v) {
				return
			}
			switch s.Edit(r.Context(), r.PathValue("id"), v) {
			case nil:
				w.WriteHeader(204)
			case catalog.Missing:
				w.WriteHeader(404)
			case catalog.InUse:
				reply(w, 409, map[string]string{"code": "Conflict"})
			case catalog.Invalid:
				bad(w, "ValidationFailed")
			default:
				w.WriteHeader(500)
			}
			return
		}
		snap, e := s.Store.Snapshot(r.Context())
		if e != nil {
			w.WriteHeader(503)
			return
		}
		requested := r.URL.Query()["preview"]
		if len(requested) > 100 {
			bad(w, "ValidationFailed")
			return
		}
		ids := map[string]bool{}
		for _, id := range requested {
			ids[id] = true
		}
		cards := []catalog.ProductDTO{}
		for _, i := range snap.Items {
			if len(ids) > 0 && !ids[i.Id] {
				continue
			}
			cards = append(cards, catalog.ProductDTO{Code: i.Code, Media: snap.Media[strings.ToLower(strings.TrimSpace(i.Code))]})
		}
		if len(ids) > 0 {
			s.Media.Fill(r.Context(), cards, false)
		}
		rows := []any{}
		for _, i := range snap.Items {
			if len(ids) > 0 && !ids[i.Id] {
				continue
			}
			row := map[string]any{"item": i, "revision": i.Revision, "price": i.NativePrice, "images": cards[len(rows)].Media}
			rows = append(rows, row)
		}
		reply(w, 200, map[string]any{"rows": rows, "units": snap.Units, "minimumStock": snap.MinimumStock})
	}
}
