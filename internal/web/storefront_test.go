package web

import (
	"carvanak/internal/catalog"
	"carvanak/internal/content"
	"carvanak/internal/identity"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/theme"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"testing"
)

func TestHomeSections(t *testing.T) {
	c := t.Context()
	d, e := sqlite.Open(filepath.Join(t.TempDir(), "shop.db"))
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	s := theme.Service{Store: d}
	h, e := d.Home(c)
	if e != nil || len(h.Sections) != 6 {
		t.Fatal(h, e)
	}
	for _, rows := range [][]theme.Section{nil, {{Kind: "other", Limit: 1}}, {{Kind: "products", Limit: 0}}, {{Kind: "products", Limit: 10, Hidden: true}}, {{Kind: "products", Limit: 10}, {Kind: "products", Limit: 10}}} {
		if s.SaveHome(c, theme.Home{Sections: rows}) != theme.Invalid {
			t.Fatal(rows)
		}
	}
	id := "f752bfa1-2445-42ef-907f-ad5ebb072341"
	h.Sections = []theme.Section{{Kind: "article", Target: id, Limit: 1}, {Kind: "products", Limit: 2}, {Kind: "banner", Hidden: true, Limit: 1}}
	if e = s.SaveHome(c, h); e != nil {
		t.Fatal(e)
	}
	if s.SaveHome(c, h) != theme.Conflict {
		t.Fatal("stale")
	}
	got, e := d.Home(c)
	if e != nil || got.Revision != 1 || got.Sections[0].Target != id {
		t.Fatal(got, e)
	}
	rd := reading{Featured: []content.Entry{{Kind: "banner"}, {Kind: "article", Title: "skip"}, {Kind: "article", Title: "keep", ID: id}}}
	rows := []catalog.Product{{Name: "A"}, {Name: "B"}, {Name: "C"}}
	for _, tc := range []struct {
		path          string
		size, shelves int
		valid         bool
	}{{"/", 2, 2, true}, {"/?page=2", 1, 1, true}, {"/?page=3", 0, 0, false}, {"/?page=0", 0, 0, false}, {"/?title=A", 2, 1, true}} {
		v := storefront{}
		list, ok := v.prepare(httptest.NewRequest("GET", tc.path, nil), got, rd, nil, rows)
		if ok != tc.valid || ok && (len(list) != tc.size || len(v.Shelves) != tc.shelves) {
			t.Fatal(tc, v, list)
		}
		if tc.path == "/" && (v.Shelves[0].Entries[0].Title != "keep" || v.Next != "/?page=2") {
			t.Fatal(v)
		}
	}
}

func TestVariantMetadata(t *testing.T) {
	r := httptest.NewRequest("GET", "https://example.test/?sku=b&theme_preview=builtin", nil)
	price := catalog.Num(123450)
	v := storefront{}
	v.metadata(r, identity.Shop{Name: "Shop", Lang: "fa", Unit: "IRT"}, []catalog.Product{{Name: "shoe", BusinessID: "public-group", Items: []catalog.Item{{Code: "a", Size: "L"}, {Code: "b", Size: "M", DisplayPrice: &price, Unavailable: true}}}})
	for _, want := range []string{"ProductGroup", "public-group", "OutOfStock", "123450", "IRR", "https://schema.org/size"} {
		if !strings.Contains(string(v.Schema), want) {
			t.Fatal(v.Schema)
		}
	}
	if v.Canonical != "https://example.test/?sku=b" || !strings.Contains(string(v.Crumbs), "BreadcrumbList") || priceText(price.Shift(-1).String()) != "12,345" {
		t.Fatal(v)
	}
}
