package web

import (
	"carvanak/internal/catalog"
	"encoding/json"
	"io"
	"mime"
	"net/http"
	"net/url"
	"strconv"
	"strings"
)

func taxonomyError(w http.ResponseWriter, e error) {
	switch e {
	case catalog.Invalid:
		bad(w, "ValidationFailed")
	case catalog.Missing:
		w.WriteHeader(404)
	case catalog.InUse:
		reply(w, 409, map[string]string{"code": "Conflict"})
	default:
		w.WriteHeader(503)
	}
}
func positive(s string) (int64, bool) {
	n, e := strconv.ParseInt(s, 10, 64)
	return n, e == nil && n > 0
}
func taxonomyBody(w http.ResponseWriter, r *http.Request, v any) bool {
	d := json.NewDecoder(http.MaxBytesReader(w, r.Body, 256<<10))
	d.DisallowUnknownFields()
	if d.Decode(v) != nil || d.Decode(new(any)) != io.EOF {
		bad(w, "InvalidBody")
		return false
	}
	return true
}
func taxonomyRoutes(mux *http.ServeMux, store catalog.Store, auth catalogAuthenticator) {
	const base = "/api/v1/catalog/"
	mux.HandleFunc("GET "+base+"taxonomy", func(w http.ResponseWriter, r *http.Request) {
		d, e := store.Directory(r.Context())
		if e != nil {
			taxonomyError(w, e)
			return
		}
		reply(w, 200, map[string]any{"terms": d, "tree": d.Tree()})
	})
	mux.HandleFunc("GET "+base+"classification", func(w http.ResponseWriter, r *http.Request) {
		ctx := r.Context()
		snap, e := store.Snapshot(ctx)
		if e != nil {
			taxonomyError(w, e)
			return
		}
		code := r.URL.Query().Get("sku")
		if code == "" {
			bad(w, "MissingSKU")
			return
		}
		p := snap.Product(code, true)
		if p == nil {
			w.WriteHeader(404)
			return
		}
		group := snap.Group(p.Id)
		if len(group) == 0 {
			w.WriteHeader(404)
			return
		}
		c, e := store.Classification(ctx, group[0].ID)
		if e != nil {
			taxonomyError(w, e)
			return
		}
		reply(w, 200, c)
	})
	owner := func(pattern string, h http.HandlerFunc) {
		mux.HandleFunc(pattern, func(w http.ResponseWriter, r *http.Request) {
			w.Header().Set("Cache-Control", "no-store")
			p, ok := auth(r)
			if !ok {
				w.WriteHeader(401)
				return
			}
			if !p.allows(catalogRoute{Permission: "Catalog.Item.Update"}) {
				w.WriteHeader(403)
				return
			}
			if r.Method != "GET" && r.Method != "HEAD" {
				typ, _, e := mime.ParseMediaType(r.Header.Get("Content-Type"))
				if r.Header.Get("X-Carvanak") != "1" || e != nil || typ != "application/json" {
					w.WriteHeader(415)
					return
				}
			}
			h(w, r)
		})
	}
	write := func(w http.ResponseWriter, r *http.Request) {
		var t catalog.Term
		if !taxonomyBody(w, r, &t) {
			return
		}
		status := 201
		if r.Method == "PUT" {
			id, ok := positive(r.PathValue("id"))
			if !ok || t.ID != 0 && t.ID != id {
				bad(w, "InvalidID")
				return
			}
			t.ID = id
			status = 200
		} else if t.ID != 0 {
			bad(w, "InvalidID")
			return
		}
		v, e := store.WriteTerm(r.Context(), t)
		if e != nil {
			taxonomyError(w, e)
			return
		}
		reply(w, status, v)
	}
	owner("POST "+base+"terms", write)
	owner("PUT "+base+"terms/{id}", write)
	owner("DELETE "+base+"terms/{id}", func(w http.ResponseWriter, r *http.Request) {
		id, ok := positive(r.PathValue("id"))
		if !ok {
			bad(w, "InvalidID")
			return
		}
		var input struct {
			Revision int64 `json:"revision"`
		}
		if !taxonomyBody(w, r, &input) {
			return
		}
		if input.Revision < 1 {
			bad(w, "InvalidRevision")
			return
		}
		if e := store.DeleteTerm(r.Context(), id, input.Revision); e != nil {
			taxonomyError(w, e)
			return
		}
		w.WriteHeader(204)
	})
	owner("GET "+base+"groups", func(w http.ResponseWriter, r *http.Request) {
		q := r.URL.Query()
		after := 0
		var e error
		if q.Has("after") {
			after, e = strconv.Atoi(q.Get("after"))
		}
		if e != nil || after < 0 || len(q.Get("q")) > 800 {
			bad(w, "InvalidQuery")
			return
		}
		rows, e := store.ProductGroups(r.Context(), q.Get("q"), after)
		if e != nil {
			taxonomyError(w, e)
			return
		}
		reply(w, 200, rows)
	})
	classify := func(w http.ResponseWriter, r *http.Request) {
		id, ok := positive(r.PathValue("id"))
		if !ok {
			bad(w, "InvalidID")
			return
		}
		if r.Method == "PUT" {
			var c *catalog.Classification
			if !taxonomyBody(w, r, &c) {
				return
			}
			if c == nil || c.Values == nil || c.Categories == nil {
				bad(w, "InvalidBody")
				return
			}
			if e := store.Assign(r.Context(), id, *c); e != nil {
				taxonomyError(w, e)
				return
			}
			w.WriteHeader(204)
			return
		}
		c, e := store.Classification(r.Context(), id)
		if e != nil {
			taxonomyError(w, e)
			return
		}
		reply(w, 200, c)
	}
	owner("GET "+base+"groups/{id}", classify)
	owner("PUT "+base+"groups/{id}", classify)
}
func nativeFacets(q url.Values) (catalog.Facets, error) {
	f := catalog.Facets{Values: map[int64]string{}}
	for k, values := range q {
		if k != "categoryId" && k != "brandId" && !strings.HasPrefix(k, "attr.") {
			continue
		}
		if len(values) != 1 {
			return f, catalog.Invalid
		}
		v := strings.TrimSpace(values[0])
		if v == "" {
			continue
		}
		if strings.HasPrefix(k, "attr.") {
			id, ok := positive(k[5:])
			if !ok || f.Values[id] != "" || len(f.Values) >= 32 {
				return f, catalog.Invalid
			}
			f.Values[id] = v
		} else {
			id, ok := positive(v)
			if !ok {
				return f, catalog.Invalid
			}
			if k == "categoryId" {
				f.Category = id
			} else {
				f.Brand = id
			}
		}
	}
	return f, nil
}

type catalogOption struct {
	ID    int64
	Label string
}

func categoryPaths(tree []*catalog.Branch) []catalogOption {
	var out []catalogOption
	var visit func([]*catalog.Branch, string)
	visit = func(nodes []*catalog.Branch, prefix string) {
		for _, n := range nodes {
			name := prefix + n.Name
			out = append(out, catalogOption{n.ID, name})
			visit(n.Children, name+" / ")
		}
	}
	visit(tree, "")
	return out
}
