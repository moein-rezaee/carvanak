package web

import (
	"carvanak/internal/catalog"
	"carvanak/internal/content"
	"carvanak/internal/navigation"
	"carvanak/internal/theme"
	"context"
	"encoding/json"
	"encoding/xml"
	"fmt"
	"html/template"
	"net/http"
	"net/url"
	"slices"
	"strings"
	"time"
)

type Publishing struct {
	Themes     *theme.Service
	Content    content.Service
	Navigation navigation.Service
}
type reading struct {
	Guides           []content.Entry
	Entry            content.Entry
	Articles, Topics []content.Entry
	Featured         []content.Entry
	Crumbs           []content.Entry
	Menus            map[string][]navigation.Node
	Products         []catalog.Product
	Schema           template.JS
}

func editorialError(w http.ResponseWriter, e error) {
	switch e {
	case content.Missing, navigation.Missing:
		w.WriteHeader(404)
	case content.Invalid, navigation.Invalid:
		bad(w, "ValidationFailed")
	case content.Conflict, navigation.Conflict:
		reply(w, 409, map[string]string{"code": "Conflict"})
	default:
		w.WriteHeader(503)
	}
}
func manage[T any](mux *http.ServeMux, base string, auth catalogAuthenticator, list func(context.Context) ([]T, error), save func(context.Context, string, T, bool) (T, error)) {
	h := func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-store")
		if _, ok := auth(r); !ok {
			w.WriteHeader(401)
			return
		}
		if r.Method == "GET" || r.Method == "HEAD" {
			rows, e := list(r.Context())
			if e != nil {
				editorialError(w, e)
				return
			}
			reply(w, 200, rows)
			return
		}
		if r.Header.Get("X-Carvanak") != "1" || !strings.EqualFold(strings.TrimSpace(strings.Split(r.Header.Get("Content-Type"), ";")[0]), "application/json") {
			w.WriteHeader(415)
			return
		}
		var input *T
		if !taxonomyBody(w, r, &input) {
			return
		}
		if input == nil {
			bad(w, "InvalidBody")
			return
		}
		v, e := save(r.Context(), r.PathValue("id"), *input, r.Method == "DELETE")
		if e != nil {
			editorialError(w, e)
			return
		}
		switch r.Method {
		case "DELETE":
			w.WriteHeader(204)
		case "POST":
			reply(w, 201, v)
		default:
			reply(w, 200, v)
		}
	}
	for _, route := range []string{"GET " + base, "POST " + base, "PUT " + base + "/{id}", "DELETE " + base + "/{id}"} {
		mux.HandleFunc(route, h)
	}
}
func (p Publishing) routes(mux *http.ServeMux, auth catalogAuthenticator, store catalog.Store) {
	mux.HandleFunc("GET /robots.txt", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "text/plain; charset=utf-8")
		fmt.Fprint(w, "User-agent: *\nDisallow: /admin\nDisallow: /setup\nDisallow: /api/\nDisallow: /v1/\n")
	})
	mux.HandleFunc("GET /sitemap.xml", func(w http.ResponseWriter, r *http.Request) {
		var list []content.Entry
		var e error
		if Enabled("content") {
			list, e = p.Content.Store.Entries(r.Context(), "")
		}
		if e != nil {
			editorialError(w, e)
			return
		}
		snap, e := store.Snapshot(r.Context())
		if e != nil {
			w.WriteHeader(503)
			return
		}
		origin := url.URL{Scheme: "http", Host: r.Host}
		if r.TLS != nil {
			origin.Scheme = "https"
		}
		w.Header().Set("Content-Type", "application/xml; charset=utf-8")
		fmt.Fprint(w, xml.Header, `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`)
		add := func(path string) {
			origin.Path = path
			fmt.Fprint(w, "<url><loc>")
			xml.EscapeText(w, []byte(origin.String()))
			fmt.Fprint(w, "</loc></url>")
		}
		add("/")
		add("/blog")
		for _, g := range snap.Storefront() {
			for _, v := range g.Items {
				origin.RawQuery = "sku=" + url.QueryEscape(v.Code)
				add("/")
			}
		}
		origin.RawQuery = ""
		for _, v := range content.Visible(list, time.Now()) {
			if v.Path() != "" {
				add(v.Path())
			}
		}
		fmt.Fprint(w, "</urlset>")
	})
	if !Enabled("content") {
		return
	}
	manage(mux, "/api/v1/content", auth, func(ctx context.Context) ([]content.Entry, error) { return p.Content.Store.Entries(ctx, "*") }, func(ctx context.Context, id string, v content.Entry, remove bool) (content.Entry, error) {
		if v.ID != "" && id != v.ID {
			return v, content.Invalid
		}
		v.ID = id
		if remove {
			var items []navigation.Item
			var e error
			if Enabled("navigation") {
				items, e = p.Navigation.Store.MenuItems(ctx)
			}
			if e != nil {
				return v, e
			}
			for _, x := range items {
				if x.Target == id {
					return v, content.Conflict
				}
			}
		} else {
			if v.Brand != "" || v.Category != "" {
				d, e := store.Directory(ctx)
				if e != nil {
					return v, e
				}
				ids := termKeys(d)
				m := d.Index()
				if v.Brand != "" && m[ids[v.Brand]].Kind != "brand" || v.Category != "" && m[ids[v.Category]].Kind != "category" {
					return v, content.Invalid
				}
			}
			if len(v.Products) > 100 {
				return v, content.Invalid
			}
			seen := map[string]bool{}
			for _, key := range v.Products {
				if seen[key] {
					return v, content.Invalid
				}
				seen[key] = true
				if _, e := store.GroupID(ctx, key); e != nil {
					return v, content.Invalid
				}
			}
		}
		return p.Content.Save(ctx, v, remove)
	})
	if !Enabled("navigation") {
		return
	}
	manage(mux, "/api/v1/navigation", auth, p.Navigation.Store.MenuItems, func(ctx context.Context, id string, v navigation.Item, remove bool) (navigation.Item, error) {
		if v.ID != "" && id != v.ID {
			return v, navigation.Invalid
		}
		v.ID = id
		if !remove {
			switch v.Kind {
			case "brand", "category":
				d, e := store.Directory(ctx)
				if e != nil {
					return v, e
				}
				if d.Index()[termKeys(d)[v.Target]].Kind != v.Kind {
					return v, navigation.Invalid
				}
			case "product":
				if _, e := store.GroupID(ctx, v.Target); e != nil {
					return v, navigation.Invalid
				}
			case "page", "article", "topic", "collection":
				entries, e := p.Content.Store.Entries(ctx, "")
				if e != nil {
					return v, e
				}
				if !slices.ContainsFunc(entries, func(x content.Entry) bool { return x.ID == v.Target && entryKind(x) == v.Kind }) {
					return v, navigation.Invalid
				}
			}
		}
		return p.Navigation.Save(ctx, v, remove)
	})
}
func entryKind(x content.Entry) string {
	if x.Kind == "category" {
		return "topic"
	}
	return x.Kind
}
func productPath(g catalog.Product) string {
	if len(g.Items) == 0 {
		return ""
	}
	return "/?sku=" + url.QueryEscape(g.Items[0].Code)
}
func (p Publishing) read(r *http.Request, store catalog.Store, terms catalog.Directory, all []catalog.Product) (reading, error) {
	ctx := r.Context()
	path := r.URL.Path
	var out reading
	entries, e := p.Content.Store.Entries(ctx, r.PathValue("slug"))
	if e != nil {
		return out, e
	}
	entries = content.Visible(entries, time.Now())
	var items []navigation.Item
	if Enabled("navigation") {
		items, e = p.Navigation.Store.MenuItems(ctx)
	}
	if e != nil {
		return out, e
	}
	idx := map[string]content.Entry{}
	child := map[string][]navigation.Node{}
	links := map[string]string{}
	for _, x := range entries {
		idx[x.ID] = x
		links[x.ID] = x.Path()
		if x.Path() == path {
			out.Entry = x
		}
		if x.Kind == "category" {
			child[x.Parent] = append(child[x.Parent], navigation.Node{Title: x.Title, URL: x.Path(), Image: x.Image})
		}
		if path == "/" && r.URL.Query().Get("sku") != "" && (x.Kind == "article" || x.Kind == "page") {
			out.Guides = append(out.Guides, x)
		}
		if path == "/" && (x.Kind == "banner" || x.Kind == "collection" || x.Kind == "article") {
			out.Featured = append(out.Featured, x)
		}
	}
	if path != "/" && path != "/blog" && out.Entry.ID == "" {
		return out, content.Missing
	}
	if path == "/blog" {
		out.Entry = content.Entry{Kind: "blog"}
	}
	v := out.Entry
	for parent := v.Parent; parent != ""; parent = idx[parent].Parent {
		out.Crumbs = append(out.Crumbs, idx[parent])
	}
	slices.Reverse(out.Crumbs)
	if v.Kind == "blog" || v.Kind == "category" {
		for _, x := range entries {
			if x.Kind == "category" && x.Parent == v.ID {
				out.Topics = append(out.Topics, x)
			}
			if x.Kind != "article" {
				continue
			}
			if tag := r.URL.Query().Get("tag"); tag != "" && !slices.Contains(x.Tags, tag) {
				continue
			}
			parent := x.Parent
			for parent != "" && parent != v.ID {
				parent = idx[parent].Parent
			}
			if parent == v.ID {
				out.Articles = append(out.Articles, x)
			}
		}
	}
	if v.Kind == "article" {
		data := map[string]any{"@context": "https://schema.org", "@type": "Article", "headline": v.Title, "description": v.Summary}
		if v.Author != "" {
			data["author"] = map[string]string{"@type": "Person", "name": v.Author}
		}
		if v.Start != nil {
			data["datePublished"] = v.Start
		}
		b, err := json.Marshal(data)
		if err != nil {
			return out, err
		}
		out.Schema = template.JS(b)
	}
	needsProducts := len(v.Products) > 0 || v.Kind == "collection" || slices.ContainsFunc(items, func(i navigation.Item) bool { return i.Kind == "product" && i.Published })
	if needsProducts && all == nil {
		all, e = store.List(ctx)
		if e != nil {
			return out, e
		}
	}
	if terms == nil && (len(items) > 0 || v.Kind == "collection") {
		terms, e = store.Directory(ctx)
		if e != nil {
			return out, e
		}
	}
	for _, x := range terms {
		if x.Kind == "category" || x.Kind == "brand" {
			links[x.PublicID] = "/?" + x.Kind + "Id=" + x.PublicID
		}
		if x.Kind == "category" {
			child[x.ParentKey] = append(child[x.ParentKey], navigation.Node{Title: x.Name, URL: links[x.PublicID]})
		}
	}
	if needsProducts {
		groups := map[string]catalog.Product{}
		for _, g := range all {
			links[g.BusinessID] = productPath(g)
			groups[g.BusinessID] = g
		}
		out.Products, e = collectionProducts(ctx, store, v, terms, all, groups, 0)
		if e != nil {
			return out, e
		}
	}
	byPath := map[string]string{}
	for k, path := range links {
		if path != "" {
			byPath[path] = k
		}
	}
	var expand func(string) []navigation.Node
	expand = func(id string) []navigation.Node {
		nodes := slices.Clone(child[id])
		for i := range nodes {
			if key, ok := byPath[nodes[i].URL]; ok {
				nodes[i].Children = expand(key)
			}
		}
		return nodes
	}
	resolve := func(x navigation.Item) (string, []navigation.Node) {
		if x.Kind == "link" {
			return x.Target, nil
		}
		if x.Auto {
			return links[x.Target], expand(x.Target)
		}
		return links[x.Target], nil
	}
	out.Menus = map[string][]navigation.Node{}
	for _, loc := range []string{"header", "mobile", "account", "footer"} {
		out.Menus[loc] = navigation.Tree(items, loc, resolve)
	}
	return out, nil
}

func collectionProducts(ctx context.Context, store catalog.Store, v content.Entry, terms catalog.Directory, all []catalog.Product, groups map[string]catalog.Product, limit int) ([]catalog.Product, error) {
	var result []catalog.Product
	var e error
	if len(v.Products) > 0 {
		all = nil
		for _, id := range v.Products {
			if g, ok := groups[id]; ok {
				all = append(all, g)
			}
		}
	}
	if v.Kind == "collection" || len(v.Products) > 0 {
		keys := termKeys(terms)
		var matches map[int64]bool
		if v.Brand != "" || v.Category != "" {
			if v.Brand != "" && keys[v.Brand] == 0 || v.Category != "" && keys[v.Category] == 0 {
				all = nil
			} else {
				matches, e = store.Classified(ctx, catalog.Facets{Brand: keys[v.Brand], Category: keys[v.Category]})
				if e != nil {
					return nil, e
				}
			}
		}
		for _, g := range all {
			if matches != nil && !matches[g.ID] {
				continue
			}
			if v.MaxPrice > 0 {
				g.Items = slices.DeleteFunc(slices.Clone(g.Items), func(i catalog.Item) bool {
					return i.DisplayPrice == nil || i.DisplayPrice.GreaterThan(catalog.Num(v.MaxPrice).Decimal)
				})
			}
			if len(g.Items) > 0 {
				result = append(result, g)
				if limit > 0 && len(result) == limit {
					break
				}
			}
		}
	}
	return result, nil
}
