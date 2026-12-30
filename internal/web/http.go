package web

import (
	"carvanak/internal/basket"
	"carvanak/internal/catalog"
	"carvanak/internal/customer"
	"carvanak/internal/identity"
	"carvanak/internal/theme"
	"crypto/sha256"
	"crypto/subtle"
	"embed"
	"encoding/json"
	"fmt"
	"html/template"
	"io"
	"net/http"
	"strconv"
	"strings"
	"sync"
	"time"
)

//go:embed assets frame.html page.html reading.html storefront.html checkout.html
var files embed.FS

func New(auth identity.Service, products catalog.Service, code string, secure bool, customers customer.Service, verify CustomerVerifier, carts ...basket.Service) http.Handler {
	return NewWithBasketJWT(auth, products, code, secure, customers, verify, nil, carts...)
}

func NewWithBasketJWT(auth identity.Service, products catalog.Service, code string, secure bool, customers customer.Service, verify CustomerVerifier, jwtAuth *BasketJWT, carts ...basket.Service) http.Handler {
	return NewShop(nil, auth, products, code, secure, customers, verify, jwtAuth, carts...)
}
func NewShop(publishing *Publishing, auth identity.Service, products catalog.Service, code string, secure bool, customers customer.Service, verify CustomerVerifier, jwtAuth *BasketJWT, carts ...basket.Service) http.Handler {
	return LocalPanelAuth(auth.Store, auth).NewShop(publishing, products, code, secure, customers, verify, jwtAuth, carts...)
}

func (auth PanelAuth) NewShop(publishing *Publishing, products catalog.Service, code string, secure bool, customers customer.Service, verify CustomerVerifier, jwtAuth *BasketJWT, carts ...basket.Service) http.Handler {
	page := template.Must(template.New("page.html").Funcs(template.FuncMap{"enabled": Enabled, "row": func(d map[string]any, items []catalog.Product) map[string]any {
		return map[string]any{"Shop": d["Shop"], "List": items}
	}, "more": func(d map[string]any) map[string]any {
		return map[string]any{"Shop": d["Shop"], "List": d["Front"].(storefront).Related}
	}, "display": func(n *catalog.Number, unit string) string {
		if unit == "IRT" {
			return priceText(n.Shift(-1).String())
		}
		return priceText(n.String())
	}}).ParseFS(files, "page.html", "reading.html", "storefront.html"))
	mux := http.NewServeMux()
	if publishing != nil {
		if publishing.Themes != nil {
			themeRoutes(mux, publishing.Themes, ownerSession(auth.store))
		}
		publishing.routes(mux, ownerSession(auth.store), products.Store)
	}
	if Enabled("catalog") {
		taxonomyRoutes(mux, products.Store, ownerSession(auth.store))
		editor := variants(products, ownerSession(auth.store))
		mux.HandleFunc("GET /api/v1/catalog/variants", editor)
		mux.HandleFunc("PUT /api/v1/catalog/variants/{id}", editor)
	}
	var api http.HandlerFunc = http.NotFound
	if Enabled("catalog") {
		api = catalogHTTP(products, ownerSession(auth.store))
	}
	if Enabled("customer") {
		api = customerHTTP(customers, verify, ownerSession(auth.store), api)
	}
	if Enabled("basket") && len(carts) > 0 {
		api = basketHTTP(carts[0], verify, ownerSession(auth.store), api, jwtAuth, auth.store)
	}
	mux.HandleFunc("/v1/api/", api)
	mux.Handle("GET /assets/", http.FileServerFS(files))
	mux.HandleFunc("GET /healthz", func(w http.ResponseWriter, r *http.Request) {
		if _, e := auth.store.Shop(r.Context()); e != nil {
			w.WriteHeader(503)
			return
		}
		fmt.Fprint(w, "ok")
	})
	auth.MountSessions(mux, code, secure)
	handler := func(w http.ResponseWriter, r *http.Request) {
		c := r.Context()
		s, e := auth.store.Shop(c)
		if e != nil {
			w.WriteHeader(503)
			return
		}
		w.Header().Set("Cache-Control", "no-store")
		cookie, _ := r.Cookie("carvanak")
		var key [32]byte
		if cookie != nil {
			key = sha256.Sum256([]byte(cookie.Value))
		}
		if auth.redirect != nil {
			switch r.URL.Path {
			case "/setup", "/login", "/admin/signup":
				w.WriteHeader(http.StatusNotFound)
				return
			case "/admin/auth/callback":
				if s.Name == "" {
					w.WriteHeader(http.StatusServiceUnavailable)
					return
				}
				auth.callback(w, r, secure)
				return
			case "/admin":
				if s.Name == "" {
					w.WriteHeader(http.StatusServiceUnavailable)
					return
				}
				if !staffAuthorized(r) && !auth.store.Valid(c, key, time.Now().Unix()) {
					w.Header().Set("Referrer-Policy", "no-referrer")
					auth.redirect.Begin(w, r)
					return
				}
			}
		}
		if r.Method == "POST" {
			if r.Header.Get("X-Carvanak") != "1" || !strings.HasPrefix(r.Header.Get("Content-Type"), "application/json") {
				w.WriteHeader(403)
				return
			}
			dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 65536))
			dec.DisallowUnknownFields()
			switch r.URL.Path {
			case "/api/v1/products":
				if !staffAuthorized(r) && !auth.store.Valid(c, key, time.Now().Unix()) {
					w.WriteHeader(401)
					return
				}
				var p catalog.Product
				if dec.Decode(&p) != nil || dec.Decode(new(any)) != io.EOF || products.Create(c, p) != nil {
					w.WriteHeader(400)
					return
				}
				w.WriteHeader(201)
				return
			}
			w.WriteHeader(204)
			return
		}
		if s.Name == "" && r.URL.Path != "/setup" {
			http.Redirect(w, r, "/setup", 303)
			return
		}
		if s.Name != "" && r.URL.Path == "/setup" {
			http.Redirect(w, r, "/admin", 303)
			return
		}
		if s.Lang == "" {
			s.Lang = "fa"
		}
		mode := "store"
		var list, menuProducts []catalog.Product
		var readingView reading
		var front storefront
		var terms catalog.Directory
		var profile catalog.Classification
		var facets catalog.Facets
		switch r.URL.Path {
		case "/setup":
			mode = "setup"
		case "/admin", "/admin/signup":
			mode = "login"
			if staffAuthorized(r) || auth.store.Valid(c, key, time.Now().Unix()) {
				mode = "admin"
			}
		default:
			if !Enabled("catalog") {
				http.Redirect(w, r, "/admin", 303)
				return
			}
			if publishing != nil && r.URL.Path != "/" && r.URL.Path != "/api/v1/products" {
				readingView, e = publishing.read(r, products.Store, nil, nil)
				if e != nil {
					editorialError(w, e)
					return
				}
				mode = "reading"
				list = readingView.Products
			} else {
				if r.URL.Path == "/" {
					snap, err := products.Store.Snapshot(c)
					if err != nil {
						w.WriteHeader(503)
						return
					}
					query := r.URL.Query()
					for _, key := range []string{"from", "to"} {
						if raw := query.Get(key); raw != "" {
							n, err := strconv.ParseInt(raw, 10, 64)
							if err != nil || n < 0 || n > 500000000000 {
								bad(w, "InvalidPrice")
								return
							}
							if s.Unit == "IRT" {
								n *= 10
							}
							target := "minPrice"
							if key == "to" {
								target = "maxPrice"
							}
							query.Set(target, strconv.FormatInt(n, 10))
						}
					}
					f, code := filter(query)
					if code != "" {
						bad(w, code)
						return
					}
					f.IncludeInactive = false

					if r.URL.Query().Get("sku") != "" {
						product := snap.Product(r.URL.Query().Get("sku"), true)
						if product == nil {
							w.WriteHeader(404)
							return
						}
						if len(product.Prices) > 0 && product.Prices[0].SaleTypeId != nil {
							front.Sale = *product.Prices[0].SaleTypeId
						}
						for _, g := range snap.Storefront() {
							match := false
							for _, item := range g.Items {
								if item.PublicID == product.Id {
									match = true
									front.Selected = item
									break
								}
							}
							if match {
								list = []catalog.Product{g}
							} else if len(front.Related) < 5 {
								front.Related = append(front.Related, g)
							}
							if len(list) > 0 && len(front.Related) == 5 {
								break
							}
						}
					} else {
						list = snap.StorefrontFiltered(f)
						if query.Get("available") == "1" {
							available := list[:0]
							for _, g := range list {
								for _, item := range g.Items {
									if !item.Unavailable {
										available = append(available, g)
										break
									}
								}
							}
							list = available
						}
					}
				} else {
					list, e = products.Store.List(c)
				}
				if e != nil {
					w.WriteHeader(500)
					return
				}
				terms, e = products.Store.Directory(c)
				if e != nil {
					taxonomyError(w, e)
					return
				}
				facets, e = nativeFacets(r.URL.Query(), terms)
				if e != nil {
					taxonomyError(w, e)
					return
				}
				menuProducts = list
				if !facets.Empty() {
					matches, err := products.Store.Classified(c, facets)
					if err != nil {
						taxonomyError(w, err)
						return
					}
					kept := []catalog.Product{}
					for _, g := range list {
						if matches[g.ID] {
							kept = append(kept, g)
						}
					}
					list = kept
				}
				if r.URL.Path == "/" {
					if r.URL.Query().Get("sku") != "" && len(list) > 0 && len(terms) > 0 {
						profile, e = products.Store.Classification(c, list[0].ID)
						if e != nil {
							taxonomyError(w, e)
							return
						}
					}
				}
				if publishing != nil && Enabled("content") && r.URL.Path == "/" {
					if r.URL.Query().Get("sku") != "" || r.URL.Query().Get("title") != "" {
						menuProducts = nil
					}
					readingView, e = publishing.read(r, products.Store, terms, menuProducts)
					if e != nil {
						editorialError(w, e)
						return
					}
				}
			}
			if mode == "store" && r.URL.Path == "/" {
				home := theme.DefaultHome()
				if publishing != nil && publishing.Themes != nil && r.URL.Query().Get("sku") == "" {
					home, e = publishing.Themes.Store.Home(c)
					if e != nil {
						w.WriteHeader(503)
						return
					}
				}
				var ok bool
				all := list
				list, ok = front.prepare(r, home, readingView, terms, list)
				if !ok {
					w.WriteHeader(404)
					return
				}
				var groups map[string]catalog.Product
				for i := range front.Shelves {
					row := &front.Shelves[i]
					if row.Kind != "showcase" {
						continue
					}
					if groups == nil {
						groups = map[string]catalog.Product{}
						for _, g := range all {
							groups[g.BusinessID] = g
						}
					}
					row.Cards, e = collectionProducts(c, products.Store, row.Entries[0], terms, all, groups, row.Limit)
					if e != nil {
						editorialError(w, e)
						return
					}
				}
			}
			if products.Media != nil {
				var cards []catalog.ProductDTO
				fill := append(append([]catalog.Product{}, list...), front.Related...)
				for _, row := range front.Shelves {
					fill = append(fill, row.Cards...)
				}
				for _, g := range fill {
					for _, v := range g.Items {
						cards = append(cards, catalog.ProductDTO{Code: v.Code, Media: v.Media})
					}
				}
				products.Media.Fill(c, cards, r.URL.Query().Get("sku") != "")
				for _, g := range fill {
					for i := range g.Items {
						g.Items[i].Media = cards[0].Media
						cards = cards[1:]
					}
				}
			}
			if r.URL.Path == "/api/v1/products" {
				w.Header().Set("Content-Type", "application/json")
				json.NewEncoder(w).Encode(list)
				return
			}
		}
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		if mode == "store" {
			front.metadata(r, s, list)
		} else if mode != "reading" {
			w.Header().Set("X-Robots-Tag", "noindex, nofollow")
		}
		// Panel selection is independent of the enabled feature modules.
		if (mode == "admin" || mode == "login") && registered.panelV1 {
			if r.URL.Path == "/admin/signup" {
				mode = "signup"
			}
			var pages []adminPage
			if mode == "admin" {
				pages = currentRegistry(r).pages(r)
			}
			renderFrame(w, s, mode, 200, pages...)
			return
		}
		data := map[string]any{"Filters": r.URL.Query(), "ScriptHash": shopHash, "Front": front, "Reading": readingView, "Canonical": r.URL.EscapedPath(), "Modules": visibleModules(r), "Grants": staffGrants(r), "Shop": s, "Mode": mode, "List": list, "Terms": terms, "Paths": categoryPaths(terms.Tree()), "Profile": profile, "Facets": facets, "Query": r.URL.Query().Get("title"), "Detail": r.URL.Query().Get("sku") != ""}
		if publishing != nil && publishing.Themes != nil && (mode == "store" || mode == "reading") {
			view := theme.View{Name: s.Name, Lang: s.Lang, Unit: s.Unit, Page: "home", Title: s.Name}
			if mode == "reading" {
				view.Page = "reading"
				view.Title = readingView.Entry.Title
			} else if data["Detail"] == true && len(list) > 0 {
				view.Page = "product"
				view.Title = list[0].Name
			}
			if !decorate(w, r, publishing.Themes, ownerSession(auth.store), view, data) {
				return
			}
		}
		page.Execute(w, data)
	}
	if publishing != nil && Enabled("content") {
		for _, route := range []string{"GET /pages/{slug}", "GET /blog", "GET /blog/{slug}", "GET /topics/{slug}", "GET /collections/{slug}"} {
			mux.HandleFunc(route, handler)
		}
	}
	if auth.redirect != nil {
		mux.HandleFunc("GET /admin/auth/callback", handler)
	}
	if registered.panelV1 {
		if auth.local != nil {
			mux.HandleFunc("GET /admin/signup", handler)
		}
		mux.HandleFunc("GET /admin/status/{code}", func(w http.ResponseWriter, r *http.Request) {
			mode := r.PathValue("code")
			status := map[string]int{"403": 403, "404": 404, "500": 500, "503": 503, "development": 503}[mode]
			if status == 0 {
				http.NotFound(w, r)
				return
			}
			s, _ := auth.store.Shop(r.Context())
			renderFrame(w, s, mode, status)
		})
	}
	for _, route := range []string{"GET /{$}", "GET /admin", "GET /setup", "GET /api/v1/products", "POST /api/v1/products"} {
		if Enabled("catalog") || !strings.HasSuffix(route, "/api/v1/products") {
			mux.HandleFunc(route, handler)
		}
	}
	return http.NewCrossOriginProtection().Handler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Security-Policy", documentPolicy(r.URL.Path == "/admin"))
		w.Header().Set("X-Content-Type-Options", "nosniff")
		mux.ServeHTTP(w, r)
	}))
}

func documentPolicy(admin bool) string {
	policy := "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"
	if admin {
		policy += "; img-src 'self' data:"
	}
	return policy
}

// MountSessions is also used by the API-only plugin host, without templates.
func (auth PanelAuth) MountSessions(mux *http.ServeMux, code string, secure bool) {
	var lock sync.Mutex
	var next time.Time
	handler := http.NewCrossOriginProtection().Handler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-store")
		if auth.redirect != nil && r.URL.Path != "/logout" {
			http.NotFound(w, r)
			return
		}
		if r.Header.Get("X-Carvanak") != "1" || !strings.HasPrefix(r.Header.Get("Content-Type"), "application/json") {
			w.WriteHeader(403)
			return
		}
		c := r.Context()
		s, err := auth.store.Shop(c)
		if err != nil {
			w.WriteHeader(503)
			return
		}
		key := sha256.Sum256([]byte(cookieValue(r, "carvanak")))
		dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 65536))
		dec.DisallowUnknownFields()
		switch r.URL.Path {
		case "/setup", "/login":
			lock.Lock()
			defer lock.Unlock()
			if time.Now().Before(next) {
				w.WriteHeader(429)
				return
			}
			var input struct{ Name, Lang, Unit, Email, Password, Code, Kind string }
			if dec.Decode(&input) != nil || dec.Decode(new(any)) != io.EOF {
				w.WriteHeader(400)
				return
			}
			var token string
			var err error
			if r.URL.Path == "/setup" {
				if s.Name != "" || code == "" || subtle.ConstantTimeCompare([]byte(code), []byte(input.Code)) != 1 {
					w.WriteHeader(403)
					return
				}
				if input.Kind != "physical" {
					w.WriteHeader(400)
					return
				}
				token, err = auth.installer.SetupAndLogin(c, identity.Shop{Name: input.Name, Lang: input.Lang, Unit: input.Unit}, input.Email, input.Password)
				if err != nil {
					w.WriteHeader(400)
					return
				}
				code = ""
			} else {
				token, err = auth.local.Login(c, input.Email, input.Password)
			}
			if err != nil || token == "" {
				next = time.Now().Add(time.Second)
				w.WriteHeader(401)
				return
			}
			panelCookie(w, r, secure, token, 43200)
		case "/logout":
			if auth.store.Revoke(c, key) != nil {
				w.WriteHeader(500)
				return
			}
			panelCookie(w, r, secure, "", -1)

		}
		w.WriteHeader(204)
	}))
	for _, route := range []string{"POST /setup", "POST /login", "POST /logout"} {
		mux.Handle(route, handler)
	}
}
