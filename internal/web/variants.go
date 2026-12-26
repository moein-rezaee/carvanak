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
		rows := []any{}
		for _, i := range snap.Items {
			row := map[string]any{"item": i, "revision": i.Revision, "price": i.NativePrice, "images": snap.Media[strings.ToLower(strings.TrimSpace(i.Code))]}
			rows = append(rows, row)
		}
		reply(w, 200, map[string]any{"rows": rows, "units": snap.Units, "minimumStock": snap.MinimumStock})
	}
}
