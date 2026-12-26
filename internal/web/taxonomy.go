package web

import (
	"carvanak/internal/catalog"
	"encoding/json"
	"io"
	"mime"
	"net/http"
	"net/url"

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
		publicProfile(w, r, store, c)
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
		d, e := store.Directory(r.Context())
		if e != nil {
			taxonomyError(w, e)
			return
		}
		ids := termKeys(d)
		if t.ParentKey != "" {
			t.Parent = ids[t.ParentKey]
			if t.Parent == 0 {
				bad(w, "InvalidParent")
				return
			}
		}
		status := 201
		if r.Method == "PUT" {
			key := r.PathValue("id")
			id, ok := ids[key]
			if !ok || t.PublicID != "" && t.PublicID != key {
				bad(w, "InvalidID")
				return
			}
			t.ID = id
			status = 200
		} else if t.PublicID != "" {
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
		d, e := store.Directory(r.Context())
		if e != nil {
			taxonomyError(w, e)
			return
		}
		id, ok := termKeys(d)[r.PathValue("id")]
		if !ok {
			w.WriteHeader(404)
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
			var cursor int64
			cursor, e = store.GroupID(r.Context(), q.Get("after"))
			after = int(cursor)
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
		id, e := store.GroupID(r.Context(), r.PathValue("id"))
		if e != nil {
			taxonomyError(w, e)
			return
		}
		if r.Method == "PUT" {
			var c *profileDTO
			if !taxonomyBody(w, r, &c) {
				return
			}
			if c == nil || c.Values == nil || c.Categories == nil {
				bad(w, "InvalidBody")
				return
			}
			d, e := store.Directory(r.Context())
			if e != nil {
				taxonomyError(w, e)
				return
			}
			ids := termKeys(d)
			a := catalog.Classification{Revision: c.Revision, Brand: ids[c.Brand], Primary: ids[c.Primary], Values: map[int64]string{}}
			if c.Brand != "" && a.Brand == 0 || c.Primary != "" && a.Primary == 0 {
				taxonomyError(w, catalog.Invalid)
				return
			}
			for _, k := range c.Categories {
				if ids[k] == 0 {
					taxonomyError(w, catalog.Invalid)
					return
				}
				a.Categories = append(a.Categories, ids[k])
			}
			for k, v := range c.Values {
				if ids[k] == 0 {
					taxonomyError(w, catalog.Invalid)
					return
				}
				a.Values[ids[k]] = v
			}
			if e := store.Assign(r.Context(), id, a); e != nil {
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
		publicProfile(w, r, store, c)
	}
	owner("GET "+base+"groups/{id}", classify)
	owner("PUT "+base+"groups/{id}", classify)
}
func nativeFacets(q url.Values, d catalog.Directory) (catalog.Facets, error) {
	ids := termKeys(d)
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
			id, ok := ids[k[5:]]
			if !ok || f.Values[id] != "" || len(f.Values) >= 32 {
				return f, catalog.Invalid
			}
			f.Values[id] = v
		} else {
			id, ok := ids[v]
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
	ID       int64
	PublicID string
	Label    string
}

func categoryPaths(tree []*catalog.Branch) []catalogOption {
	var out []catalogOption
	var visit func([]*catalog.Branch, string)
	visit = func(nodes []*catalog.Branch, prefix string) {
		for _, n := range nodes {
			name := prefix + n.Name
			out = append(out, catalogOption{n.ID, n.PublicID, name})
			visit(n.Children, name+" / ")
		}
	}
	visit(tree, "")
	return out
}

type profileDTO struct {
	Revision   int64             `json:"revision"`
	Brand      string            `json:"brand"`
	Primary    string            `json:"primary"`
	Categories []string          `json:"categories"`
	Values     map[string]string `json:"values"`
}

func termKeys(d catalog.Directory) map[string]int64 {
	m := make(map[string]int64, len(d))
	for _, t := range d {
		m[t.PublicID] = t.ID
	}
	return m
}
func publicProfile(w http.ResponseWriter, r *http.Request, s catalog.Store, c catalog.Classification) {
	d, e := s.Directory(r.Context())
	if e != nil {
		taxonomyError(w, e)
		return
	}
	m := d.Index()
	p := profileDTO{c.Revision, m[c.Brand].PublicID, m[c.Primary].PublicID, []string{}, map[string]string{}}
	for _, k := range c.Categories {
		p.Categories = append(p.Categories, m[k].PublicID)
	}
	for k, v := range c.Values {
		p.Values[m[k].PublicID] = v
	}
	reply(w, 200, p)
}
