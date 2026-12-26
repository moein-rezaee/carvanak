package navigation

import (
	"context"
	"errors"
	"github.com/google/uuid"
	"net/url"
	"strings"
)

var Invalid = errors.New("invalid menu")
var Conflict = errors.New("menu conflict")
var Missing = errors.New("menu missing")

type Item struct {
	ID        string `json:"id"`
	Revision  int64  `json:"revision"`
	Location  string `json:"location"`
	Parent    string `json:"parent"`
	Title     string `json:"title"`
	Position  int    `json:"position"`
	Kind      string `json:"kind"`
	Target    string `json:"target"`
	Auto      bool   `json:"auto"`
	Image     string `json:"image"`
	Icon      string `json:"icon"`
	Published bool   `json:"published"`
}
type Store interface {
	MenuItems(context.Context) ([]Item, error)
	EditMenu(context.Context, func([]Item) (Item, bool, error)) error
}
type Service struct{ Store Store }

func (v Item) valid() bool {
	if v.Title == "" || len(v.Title) > 500 || v.Position < 0 || v.Position > 1000000 || len(v.Target) > 2048 || v.Auto && v.Kind != "category" && v.Kind != "topic" {
		return false
	}
	for _, k := range []string{v.Image, v.Icon} {
		if k != "" && !strings.HasPrefix(k, "m_") {
			return false
		}
	}
	switch v.Location {
	case "header", "mobile", "account", "footer":
	default:
		return false
	}
	switch v.Kind {
	case "group":
		return v.Target == ""
	case "link":
		u, e := url.Parse(v.Target)
		return e == nil && !strings.Contains(v.Target, "\\") && !strings.HasPrefix(v.Target, "//") && (strings.HasPrefix(v.Target, "/") || u.Scheme == "https" && u.Host != "")
	case "category", "product", "brand", "page", "article", "topic", "collection":
		return uuid.Validate(v.Target) == nil
	}
	return false
}
func (s Service) Save(ctx context.Context, v Item, remove bool) (Item, error) {
	v.Title = strings.TrimSpace(v.Title)
	if !remove && !v.valid() {
		return v, Invalid
	}
	err := s.Store.EditMenu(ctx, func(all []Item) (Item, bool, error) {
		idx := map[string]Item{}
		for _, x := range all {
			idx[x.ID] = x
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
		}
		v.Revision++
		idx[v.ID] = v
		for _, x := range idx {
			loc := x.Location
			for depth := 1; x.Parent != ""; depth++ {
				x = idx[x.Parent]
				if depth >= 8 || x.Location != loc {
					return v, false, Invalid
				}
			}
		}
		return v, false, nil
	})
	return v, err
}

type Node struct {
	Title, URL, Image, Icon string
	Children                []Node
}
type Resolver func(Item) (string, []Node)

func Tree(items []Item, location string, resolve Resolver) []Node {
	children := map[string][]Item{}
	for _, v := range items {
		if v.Location == location && v.Published {
			children[v.Parent] = append(children[v.Parent], v)
		}
	}
	var walk func(string) []Node
	walk = func(parent string) []Node {
		var out []Node
		for _, v := range children[parent] {
			href, auto := resolve(v)
			if href == "" && v.Kind != "group" {
				continue
			}
			sub := append(walk(v.ID), auto...)
			if href == "" && len(sub) == 0 {
				continue
			}
			out = append(out, Node{v.Title, href, v.Image, v.Icon, sub})
		}
		return out
	}
	return walk("")
}
