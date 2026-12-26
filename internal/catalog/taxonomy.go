package catalog

import (
	"context"
	"github.com/shopspring/decimal"
	"regexp"
	"slices"
	"strings"
	"unicode"
	"unicode/utf8"
)

// A taxonomy belongs to the product group, never to an individual SKU.
type TaxonomyStore interface {
	Directory(context.Context) (Directory, error)
	WriteTerm(context.Context, Term) (Term, error)
	DeleteTerm(context.Context, int64, int64) error
	Assign(context.Context, int64, Classification) error
	Classification(context.Context, int64) (Classification, error)
	Classified(context.Context, Facets) (map[int64]bool, error)
	GroupID(context.Context, string) (int64, error)
	ProductGroups(context.Context, string, int) ([]GroupRef, error)
}
type GroupRef struct {
	ID       int64  `json:"-"`
	PublicID string `json:"id"`
	Name     string `json:"name"`
}
type Term struct {
	ID        int64    `json:"-"`
	PublicID  string   `json:"id"`
	Revision  int64    `json:"revision"`
	Kind      string   `json:"kind"`
	Name      string   `json:"name"`
	Slug      string   `json:"slug"`
	Parent    int64    `json:"-"`
	ParentKey string   `json:"parent,omitempty"`
	Position  int      `json:"position"`
	Image     string   `json:"image,omitempty"`
	Icon      string   `json:"icon,omitempty"`
	Type      string   `json:"type,omitempty"`
	Options   []string `json:"options,omitempty"`
}
type Directory []Term
type Branch struct {
	Term
	Children []*Branch `json:"children"`
}

func (c Classification) Contains(id int64) bool { return slices.Contains(c.Categories, id) }
func (d Directory) Tree() []*Branch {
	nodes := map[int64]*Branch{}
	roots := []*Branch{}
	for _, v := range d {
		if v.Kind == "category" {
			nodes[v.ID] = &Branch{v, []*Branch{}}
		}
	}
	for _, v := range d {
		if n := nodes[v.ID]; n != nil {
			if p := nodes[v.Parent]; p != nil {
				p.Children = append(p.Children, n)
			} else {
				roots = append(roots, n)
			}
		}
	}
	return roots
}

type Classification struct {
	Revision   int64            `json:"revision"`
	Brand      int64            `json:"brand"`
	Primary    int64            `json:"primary"`
	Categories []int64          `json:"categories"`
	Values     map[int64]string `json:"values"`
}
type Facets struct {
	Category, Brand int64
	Values          map[int64]string
}

func (f Facets) Empty() bool { return f.Category == 0 && f.Brand == 0 && len(f.Values) == 0 }
func (d Directory) Index() map[int64]Term {
	m := make(map[int64]Term, len(d))
	for _, t := range d {
		m[t.ID] = t
	}
	return m
}

var mediaRef = regexp.MustCompile(`^[a-zA-Z0-9][a-zA-Z0-9_-]{0,127}$`)

func validLabel(s string, n int) bool {
	return s != "" && utf8.RuneCountInString(s) <= n && strings.IndexFunc(s, unicode.IsControl) < 0
}
func slug(s string) string {
	return strings.ReplaceAll(normalize(strings.ReplaceAll(s, "-", " ")), " ", "-")
}
func (t *Term) Prepare() error {
	t.Name = strings.TrimSpace(t.Name)
	if t.Slug == "" {
		t.Slug = t.Name
	}
	t.Slug = slug(t.Slug)
	if !validLabel(t.Name, 100) || normalize(t.Name) == "" || !validLabel(t.Slug, 120) || t.Position < 0 || t.Position > 1000000 || t.Parent < 0 || t.ID < 0 || t.Revision < 0 || (t.ID == 0) != (t.Revision == 0) {
		return Invalid
	}
	for _, s := range []string{t.Image, t.Icon} {
		if s != "" && !mediaRef.MatchString(s) {
			return Invalid
		}
	}
	if t.Kind != "category" && t.Parent != 0 {
		return Invalid
	}
	switch t.Kind {
	case "category", "brand":
		if t.Type != "" || len(t.Options) > 0 {
			return Invalid
		}
	case "attribute":
		if t.Image != "" || t.Icon != "" {
			return Invalid
		}
		switch t.Type {
		case "text", "number", "boolean":
			if len(t.Options) > 0 {
				return Invalid
			}
		case "choice":
			if len(t.Options) == 0 || len(t.Options) > 100 {
				return Invalid
			}
			seen := map[string]bool{}
			for i, v := range t.Options {
				v = strings.TrimSpace(v)
				k := normalize(v)
				if !validLabel(v, 100) || k == "" || seen[k] {
					return Invalid
				}
				seen[k] = true
				t.Options[i] = v
			}
		default:
			return Invalid
		}
	default:
		return Invalid
	}
	return nil
}
func (d Directory) Check(t Term) error {
	m := d.Index()
	if t.ID != 0 {
		old, ok := m[t.ID]
		if !ok {
			return Missing
		}
		if old.Revision != t.Revision {
			return InUse
		}
		if old.Kind != t.Kind {
			return Invalid
		}
	}
	for _, other := range d {
		if other.ID != t.ID && other.Kind == t.Kind && (other.Slug == t.Slug || other.Parent == t.Parent && normalize(other.Name) == normalize(t.Name)) {
			return InUse
		}
	}
	if t.Kind != "category" {
		return nil
	}
	if t.Parent != 0 && m[t.Parent].Kind != "category" {
		return Invalid
	}
	// Check descendants too when moving an entire subtree.
	m[t.ID] = t
	for id, node := range m {
		if node.Kind != "category" {
			continue
		}
		depth := 1
		for p := m[id].Parent; p != 0; p = m[p].Parent {
			depth++
			if depth > 32 || p == id {
				return Invalid
			}
		}
	}
	return nil
}

var decimalValue = regexp.MustCompile(`^-?[0-9]{1,24}(\.[0-9]{1,12})?$`)

func (d Directory) ValidateValues(values map[int64]string) error {
	if len(values) > 128 {
		return Invalid
	}
	m := d.Index()
	for id, v := range values {
		t := m[id]
		v = strings.TrimSpace(v)
		if t.Kind != "attribute" || !validLabel(v, 300) {
			return Invalid
		}
		switch t.Type {
		case "choice":
			if !slices.Contains(t.Options, v) {
				return Invalid
			}
		case "number":
			v = strings.Map(func(r rune) rune {
				switch {
				case r >= '۰' && r <= '۹':
					return r - '۰' + '0'
				case r >= '٠' && r <= '٩':
					return r - '٠' + '0'
				case r == '٫':
					return '.'
				}
				return r
			}, v)
			if !decimalValue.MatchString(v) {
				return Invalid
			}
			n, e := decimal.NewFromString(v)
			if e != nil {
				return Invalid
			}
			v = n.String()
		case "boolean":
			if v != "true" && v != "false" {
				return Invalid
			}
		case "text":
		default:
			return Invalid
		}
		values[id] = v
	}
	return nil
}
func (d Directory) Validate(c Classification) error {
	m := d.Index()
	if c.Revision < 0 || len(c.Categories) > 64 || c.Brand != 0 && m[c.Brand].Kind != "brand" {
		return Invalid
	}
	seen := map[int64]bool{}
	for _, k := range c.Categories {
		if seen[k] || m[k].Kind != "category" {
			return Invalid
		}
		seen[k] = true
	}
	if len(seen) == 0 && c.Primary != 0 || len(seen) > 0 && !seen[c.Primary] {
		return Invalid
	}
	return d.ValidateValues(c.Values)
}
