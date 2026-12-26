package theme

import (
	"context"
	"github.com/google/uuid"
	"strings"
	"unicode/utf8"
)

type Section struct {
	Kind    string `json:"kind"`
	Heading string `json:"heading"`
	Hidden  bool   `json:"hidden"`
	Target  string `json:"target"`
	Limit   int    `json:"limit"`
}
type Home struct {
	Revision int64     `json:"revision"`
	Sections []Section `json:"sections"`
}

func DefaultHome() Home {
	var h Home
	for _, k := range []string{"banner", "category", "collection", "products", "brand", "article"} {
		n := 6
		if k == "banner" {
			n = 1
		}
		if k == "products" {
			n = 20
		}
		h.Sections = append(h.Sections, Section{Kind: k, Limit: n})
	}
	return h
}
func (s Service) SaveHome(c context.Context, h Home) error {
	if len(h.Sections) > 16 || h.Revision < 0 {
		return Invalid
	}
	products := 0
	for _, v := range h.Sections {
		if v.Limit < 1 || v.Limit > 40 || utf8.RuneCountInString(v.Heading) > 90 || strings.ContainsAny(v.Heading, "\r\n") {
			return Invalid
		}
		switch v.Kind {
		case "products":
			products++
			if v.Hidden || v.Target != "" {
				return Invalid
			}
		case "category", "brand":
			if v.Target != "" {
				return Invalid
			}
		case "showcase":
			if uuid.Validate(v.Target) != nil {
				return Invalid
			}
		case "article", "collection", "banner":
			if v.Target != "" && uuid.Validate(v.Target) != nil {
				return Invalid
			}
		default:
			return Invalid
		}
	}
	if products != 1 {
		return Invalid
	}
	return s.Store.SetHome(c, h)
}
