package web

import (
	"carvanak/internal/catalog"
	"carvanak/internal/content"
	"carvanak/internal/identity"
	"carvanak/internal/theme"
	_ "embed"
	"encoding/json"
	"html/template"
	"net/http"
	"net/url"
	"slices"
	"strconv"
	"strings"
)

//go:embed main.liquid
var primaryLayout string

type shelf struct {
	theme.Section
	Entries []content.Entry
	Terms   catalog.Directory
	Cards   []catalog.Product
}
type storefront struct {
	Guides                                           []content.Entry
	NoIndex                                          bool
	Topic                                            string
	Sale                                             string
	Title, Description, Canonical, Image, Prev, Next string
	Schema                                           template.JS
	Crumbs                                           template.JS
	Search                                           bool
	Shelves                                          []shelf
	Selected                                         catalog.Item
	Related                                          []catalog.Product
}

func absolute(r *http.Request, path string) string {
	origin := url.URL{Scheme: "http", Host: r.Host}
	if r.TLS != nil {
		origin.Scheme = "https"
	}
	u, e := url.Parse(path)
	if e != nil {
		return ""
	}
	return origin.ResolveReference(u).String()
}
func shopPageURL(r *http.Request, n int) string {
	q := r.URL.Query()
	if n <= 1 {
		q.Del("page")
	} else {
		q.Set("page", strconv.Itoa(n))
	}
	if len(q) == 0 {
		return "/"
	}
	return "/?" + q.Encode()
}
func (v *storefront) prepare(r *http.Request, h theme.Home, rd reading, terms catalog.Directory, list []catalog.Product) ([]catalog.Product, bool) {
	q := r.URL.Query()
	if q.Get("sku") != "" {
		if len(list) > 0 {
			for _, guide := range rd.Guides {
				if slices.Contains(guide.Products, list[0].BusinessID) {
					v.Guides = append(v.Guides, guide)
					if len(v.Guides) == 6 {
						break
					}
				}
			}
		}
		return list, len(list) > 0
	}
	for k, values := range q {
		if k != "theme_preview" && k != "page" && values[0] != "" {
			v.Search = true
		}
	}
	v.NoIndex = v.Search
	if len(q) == 1 {
		for _, x := range terms {
			if (x.Kind == "category" || x.Kind == "brand") && q.Get(x.Kind+"Id") == x.PublicID && x.PublicID != "" {
				v.Topic = x.Name
				v.NoIndex = false
				break
			}
		}
	}
	n := 1
	if q.Get("page") != "" {
		var e error
		n, e = strconv.Atoi(q.Get("page"))
		if e != nil || n < 1 {
			return nil, false
		}
	}
	limit := 20
	for _, s := range h.Sections {
		if s.Hidden || ((v.Search || n > 1) && s.Kind != "products") {
			continue
		}
		block := shelf{Section: s}
		switch s.Kind {
		case "products":
			limit = s.Limit
		case "brand", "category":
			for _, x := range terms {
				if x.Kind == s.Kind && x.Parent == 0 {
					block.Terms = append(block.Terms, x)
					if len(block.Terms) == s.Limit {
						break
					}
				}
			}
		default:
			for _, x := range rd.Featured {
				if (x.Kind == s.Kind || s.Kind == "showcase" && x.Kind == "collection") && (s.Target == "" || x.ID == s.Target) {
					block.Entries = append(block.Entries, x)
					if len(block.Entries) == s.Limit {
						break
					}
				}
			}
		}
		if s.Kind == "products" || len(block.Entries)+len(block.Terms) > 0 {
			v.Shelves = append(v.Shelves, block)
		}
	}
	if n > 1 && n-1 > (len(list)-1)/limit {
		return nil, false
	}
	start := (n - 1) * limit
	if n > 1 {
		v.Prev = shopPageURL(r, n-1)
	}
	if start+limit < len(list) {
		v.Next = shopPageURL(r, n+1)
	}
	return list[start:min(len(list), start+limit)], true
}
func (v *storefront) metadata(r *http.Request, shop identity.Shop, list []catalog.Product) {
	fa := shop.Lang == "fa"
	tr := func(a, b string) string {
		if fa {
			return a
		}
		return b
	}
	v.Title = shop.Name
	v.Description = tr("کالاها، قیمت و موجودی فروشگاه ", "Products, pricing and availability at ") + shop.Name
	v.Canonical = absolute(r, "/")
	obj := map[string]any{"@context": "https://schema.org", "@type": "WebSite", "name": shop.Name, "url": v.Canonical, "inLanguage": shop.Lang}
	if sku := r.URL.Query().Get("sku"); sku != "" && len(list) > 0 {
		g := list[0]
		item := v.Selected
		if item.Code == "" {
			item = g.Items[0]
		}
		for _, candidate := range g.Items {
			if strings.EqualFold(candidate.Code, sku) {
				item = candidate
				break
			}
		}
		v.Selected = item
		v.Canonical = absolute(r, "/?sku="+url.QueryEscape(item.Code))
		v.Title = strings.TrimSpace(g.Name+" "+item.Color+" "+item.Size) + " · " + shop.Name
		v.Description = strings.TrimSpace(g.Name+" "+item.Color+" "+item.Size) + " · " + tr("کد کالا ", "SKU ") + item.Code
		obj = map[string]any{"@context": "https://schema.org", "@type": "Product", "name": g.Name, "sku": item.Code, "url": v.Canonical, "description": v.Description}
		if len(g.Items) > 1 && g.BusinessID != "" {
			dims := []string{}
			for _, variant := range g.Items {
				if variant.Color != item.Color {
					dims = append(dims, "https://schema.org/color")
					break
				}
			}
			for _, variant := range g.Items {
				if variant.Size != item.Size {
					dims = append(dims, "https://schema.org/size")
					break
				}
			}
			group := map[string]any{"@type": "ProductGroup", "name": g.Name, "productGroupID": g.BusinessID}
			if len(dims) > 0 {
				group["variesBy"] = dims
			}
			obj["isVariantOf"] = group
		}
		crumbs, _ := json.Marshal(map[string]any{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": []map[string]any{
			{"@type": "ListItem", "position": 1, "name": shop.Name, "item": absolute(r, "/")},
			{"@type": "ListItem", "position": 2, "name": g.Name, "item": v.Canonical},
		}})
		v.Crumbs = template.JS(crumbs)
		if item.Color != "" {
			obj["color"] = item.Color
		}
		if item.Size != "" {
			obj["size"] = item.Size
		}
		if len(item.Media) > 0 {
			v.Image = absolute(r, item.Media[0].Url)
			obj["image"] = v.Image
		}
		if item.DisplayPrice != nil {
			availability := "InStock"
			if item.Unavailable {
				availability = "OutOfStock"
			}
			obj["offers"] = map[string]string{"@type": "Offer", "url": v.Canonical, "priceCurrency": "IRR", "price": item.DisplayPrice.String(), "availability": "https://schema.org/" + availability}
		}
	} else if v.Search || v.Prev != "" {
		q := r.URL.Query()
		q.Del("theme_preview")
		if v.Topic != "" {
			v.Title = v.Topic + " · " + shop.Name
			v.Description = v.Title + " · " + v.Description
		}
		v.Canonical = absolute(r, "/?"+q.Encode())
		obj = map[string]any{"@context": "https://schema.org", "@type": "CollectionPage", "url": v.Canonical, "name": v.Title}
	}
	b, _ := json.Marshal(obj)
	v.Schema = template.JS(b)
}

func priceText(value string) string {
	whole, decimal, has := strings.Cut(value, ".")
	if len(whole) < 5 {
		return value
	}
	var b strings.Builder
	for i, ch := range whole {
		if i > 0 && (len(whole)-i)%3 == 0 {
			b.WriteByte(',')
		}
		b.WriteRune(ch)
	}
	if has {
		b.WriteByte('.')
		b.WriteString(decimal)
	}
	return b.String()
}
