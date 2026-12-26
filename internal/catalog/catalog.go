package catalog

import (
	"context"
	"errors"
	"strings"
)

type Item struct {
	Media        []ProductMediaDTO `json:"media,omitempty"`
	Code         string            `json:"code,omitempty"`
	Color, Size  string
	PublicID     string  `json:"id,omitempty"`
	Unavailable  bool    `json:"unavailable,omitempty"`
	DisplayPrice *Number `json:"displayPrice,omitempty"`
	Price, Stock int64
}
type Product struct {
	ID         int64  `json:"-"`
	BusinessID string `json:"id"`
	Name       string
	Items      []Item
}
type Store interface {
	ListingWriter
	TaxonomyStore
	Editor
	MasterWriter
	Reader
	Save(context.Context, Product) error
	List(context.Context) ([]Product, error)
}
type Service struct {
	Store Store
	Media *MediaResolver
}

var Invalid = errors.New("invalid product")

func (s Service) Create(ctx context.Context, p Product) error {
	p.Name = strings.TrimSpace(p.Name)
	if p.Name == "" || len(p.Name) > 500 || len(p.Items) == 0 || len(p.Items) > 100 {
		return Invalid
	}
	seen := map[[2]string]bool{}
	for i := range p.Items {
		v := &p.Items[i]
		v.Color = strings.TrimSpace(v.Color)
		v.Size = strings.TrimSpace(v.Size)
		key := [2]string{v.Color, v.Size}
		if seen[key] || len(v.Color) > 100 || len(v.Size) > 100 || v.Price <= 0 || v.Price > 9007199254740991 || v.Stock < 0 || v.Stock > 2147483647 || len(p.Items) > 1 && key == [2]string{} {
			return Invalid
		}
		seen[key] = true
	}
	return s.Store.Save(ctx, p)
}

// Mirrors the active, sellable checkout branch in CheckoutValidateQueryHandler.
func (v Item) Available(active, sellable bool, stockID, currency string, qty, minStock int64) bool {
	return active && sellable && strings.TrimSpace(stockID) != "" && v.Price > 0 && strings.TrimSpace(currency) != "" && v.Stock >= max(0, minStock) && v.Stock >= qty
}
