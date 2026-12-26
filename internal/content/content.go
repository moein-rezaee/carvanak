// Package content owns editorial records and publication rules.
package content

import (
	"context"
	"errors"
	"github.com/google/uuid"
	"net/url"
	"strings"
	"time"
	"unicode"
)

var Invalid = errors.New("invalid content")
var Conflict = errors.New("content conflict")
var Missing = errors.New("content missing")

type Entry struct {
	ID        string     `json:"id"`
	Revision  int64      `json:"revision"`
	Kind      string     `json:"kind"`
	Title     string     `json:"title"`
	Slug      string     `json:"slug"`
	Parent    string     `json:"parent"`
	Body      string     `json:"body"`
	Summary   string     `json:"summary"`
	Author    string     `json:"author"`
	Tags      []string   `json:"tags"`
	Image     string     `json:"image"`
	Mobile    string     `json:"mobile"`
	Link      string     `json:"link"`
	Products  []string   `json:"products"`
	Brand     string     `json:"brand"`
	Category  string     `json:"category"`
	MaxPrice  int64      `json:"maxPrice"`
	Position  int        `json:"position"`
	Published bool       `json:"published"`
	Start     *time.Time `json:"start"`
	End       *time.Time `json:"end"`
}
type Store interface {
	Entries(context.Context, string) ([]Entry, error)
	EditContent(context.Context, func([]Entry) (Entry, bool, error)) error
}
type Service struct{ Store Store }

func (v Entry) Live(now time.Time) bool {
	return v.Published && (v.Start == nil || !now.Before(*v.Start)) && (v.End == nil || now.Before(*v.End))
}
func (v Entry) Path() string {
	prefix := map[string]string{"page": "/pages/", "article": "/blog/", "category": "/topics/", "collection": "/collections/"}[v.Kind]
	if prefix == "" {
		return ""
	}
	return prefix + v.Slug
}
func (v *Entry) prepare() error {
	v.Title = strings.TrimSpace(v.Title)
	v.Slug = strings.ToLower(strings.TrimSpace(v.Slug))
	if v.Slug == "" {
		v.Slug = strings.ToLower(v.Title)
	}
	v.Slug = strings.Join(strings.FieldsFunc(v.Slug, func(r rune) bool { return !unicode.IsLetter(r) && !unicode.IsDigit(r) && !unicode.IsMark(r) }), "-")
	if v.Title == "" || len(v.Title) > 500 || v.Slug == "" || len(v.Slug) > 500 || len(v.Body) > 128000 || len(v.Summary) > 1500 || len(v.Author) > 300 || len(v.Tags) > 30 || len(v.Products) > 100 || v.Position < 0 || v.Position > 1000000 || v.MaxPrice < 0 || v.Start != nil && v.End != nil && !v.Start.Before(*v.End) {
		return Invalid
	}
	for _, s := range v.Tags {
		if strings.TrimSpace(s) == "" || len(s) > 150 {
			return Invalid
		}
	}
	for _, s := range []string{v.Image, v.Mobile} {
		if s != "" && !strings.HasPrefix(s, "m_") {
			return Invalid
		}
	}
	if v.Kind != "banner" && (v.Link != "" || v.Mobile != "") {
		return Invalid
	}
	if v.Kind != "collection" && (v.Brand != "" || v.Category != "" || v.MaxPrice > 0) {
		return Invalid
	}
	if v.Kind != "category" && v.Kind != "article" && v.Parent != "" {
		return Invalid
	}
	switch v.Kind {
	case "page", "article":
		if v.Published && strings.TrimSpace(v.Body) == "" {
			return Invalid
		}
	case "category":
	case "collection":
		if v.Published && len(v.Products) == 0 && v.Brand == "" && v.Category == "" && v.MaxPrice == 0 {
			return Invalid
		}
	case "banner":
		if v.Published && v.Image == "" {
			return Invalid
		}
		if v.Link != "" {
			u, e := url.Parse(v.Link)
			if e != nil || strings.Contains(v.Link, "\\") || strings.HasPrefix(v.Link, "//") || !(strings.HasPrefix(v.Link, "/") || u.Scheme == "https" && u.Host != "") {
				return Invalid
			}
		}
	default:
		return Invalid
	}
	return nil
}
func (s Service) Save(ctx context.Context, v Entry, remove bool) (Entry, error) {
	if !remove {
		if e := v.prepare(); e != nil {
			return v, e
		}
	}
	err := s.Store.EditContent(ctx, func(all []Entry) (Entry, bool, error) {
		idx := map[string]Entry{}
		for _, x := range all {
			idx[x.ID] = x
			if !remove && x.ID != v.ID && x.Kind == v.Kind && x.Slug == v.Slug {
				return v, false, Conflict
			}
			if remove && x.Parent == v.ID {
				return v, false, Conflict
			}
		}
		if v.ID == "" {
			if remove || v.Revision != 0 {
				return v, false, Invalid
			}
			v.ID = uuid.NewString()
		} else {
			old, ok := idx[v.ID]
			if !ok {
				return v, false, Missing
			}
			if v.Revision != old.Revision {
				return v, false, Conflict
			}
			if remove {
				return old, true, nil
			}
			if old.Kind != v.Kind {
				return v, false, Invalid
			}
		}
		v.Revision++
		idx[v.ID] = v
		for _, x := range idx {
			for depth := 0; x.Parent != ""; depth++ {
				x = idx[x.Parent]
				if depth >= 8 || x.Kind != "category" {
					return v, false, Invalid
				}
			}
		}
		return v, false, nil
	})
	return v, err
}

// Visible also excludes articles under unpublished ancestors.
func Visible(entries []Entry, now time.Time) []Entry {
	idx := map[string]Entry{}
	for _, v := range entries {
		if v.Live(now) {
			idx[v.ID] = v
		}
	}
	out := []Entry{}
outer:
	for _, v := range entries {
		if !v.Live(now) {
			continue
		}
		for p, n := v.Parent, 0; p != ""; n++ {
			x, ok := idx[p]
			if !ok || n >= 8 {
				continue outer
			}
			p = x.Parent
		}
		out = append(out, v)
	}
	return out
}
