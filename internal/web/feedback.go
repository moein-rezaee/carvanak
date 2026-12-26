package web

import (
	"carvanak/internal/catalog"
	"carvanak/internal/reviews"
	"carvanak/internal/wishlist"
	"github.com/google/uuid"
	"net/http"
)

type Feedback struct {
	Wishes   wishlist.Store
	Reviews  reviews.Store
	Products catalog.Reader
}
type variantView struct {
	ID        string `json:"id"`
	Name      string `json:"name"`
	Code      string `json:"code"`
	Color     string `json:"color"`
	Size      string `json:"size"`
	Price     string `json:"price"`
	Available bool   `json:"available"`
}

type variantReader struct{ Products catalog.Reader }

func (f variantReader) items(r *http.Request, ids []string) ([]variantView, error) {
	snap, e := catalog.ReadItems(r.Context(), f.Products, ids)
	if e != nil {
		return nil, e
	}
	found := map[string]variantView{}
	for _, g := range snap.Storefront() {
		for _, v := range g.Items {
			p := ""
			if v.DisplayPrice != nil {
				p = v.DisplayPrice.String()
			}
			found[v.PublicID] = variantView{v.PublicID, g.Name, v.Code, v.Color, v.Size, p, !v.Unavailable}
		}
	}
	out := []variantView{}
	for _, id := range ids {
		v := found[id]
		v.ID = id
		out = append(out, v)
	}
	return out, nil
}

func (s Checkout) feedbackRoutes(m *http.ServeMux, verify CustomerVerifier) {
	f := s.Feedback
	products := variantReader{f.Products}
	if Enabled("wishlist") && f.Wishes != nil {
		wishlistRoutes(m, verify, products, f.Wishes)
	}
	if Enabled("reviews") && f.Reviews != nil {
		reviewRoutes(m, verify, ownerSession(s.Shop), products, f.Reviews, s.Customers.DisplayNames)
	}
}
func (v variantReader) valid(w http.ResponseWriter, r *http.Request, id string) bool {
	if x, e := uuid.Parse(id); e != nil || x.String() != id {
		w.WriteHeader(404)
		return false
	}
	if r.Method == "DELETE" {
		return true
	}
	items, e := v.items(r, []string{id})
	if e != nil {
		w.WriteHeader(503)
		return false
	}
	if items[0].Name == "" {
		w.WriteHeader(404)
		return false
	}
	return true
}
