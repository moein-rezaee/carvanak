package basket

import (
	"carvanak/internal/catalog"
	"context"
	"encoding/json"
	"github.com/google/uuid"
	"slices"
	"strings"
	"time"
)

type key struct {
	item       uuid.UUID
	sale, unit string
}

func id(v *uuid.UUID) string {
	if v == nil {
		return ""
	}
	return v.String()
}
func (i Input) key() key { return key{i.ItemID, id(i.Sale), id(i.Unit)} }
func (i Input) request() catalog.RequestLine {
	r := catalog.RequestLine{ItemId: i.ItemID.String(), SaleTypeId: id(i.Sale), Quantity: i.Quantity}
	if i.Unit != nil {
		u := i.Unit.String()
		r.UnitId = &u
	}
	return r
}
func (s Service) merge(ctx context.Context, c *Cart, q Command) error {
	merge := q.Operation == "merge"
	inputs := []Input{q.Input}
	if merge {
		inputs = nil
		seen := map[key]int{}
		for _, v := range q.GuestBasketItems {
			if v.ItemID == uuid.Nil || !v.Quantity.IsPositive() {
				continue
			}
			if j, ok := seen[v.key()]; ok {
				if v.Quantity.GreaterThan(inputs[j].Quantity.Decimal) {
					inputs[j] = v
				}
				continue
			}
			seen[v.key()] = len(inputs)
			inputs = append(inputs, v)
		}
	}
	positions := map[key]int{}
	for j, l := range c.Items {
		positions[l.key()] = j
	}
	var snap *catalog.Snapshot
	for _, v := range inputs {
		j, exists := positions[v.key()]
		if !v.Quantity.IsPositive() {
			if exists {
				c.Items = append(c.Items[:j], c.Items[j+1:]...)
			}
			continue
		}
		if exists {
			l := &c.Items[j]
			if merge && l.Quantity.GreaterThanOrEqual(v.Quantity.Decimal) {
				continue
			}
			if e := l.set(v.Quantity, merge); e != nil {
				return e
			}
			continue
		}
		if snap == nil {
			ids := make([]string, 0, len(inputs))
			for _, item := range inputs {
				ids = append(ids, item.ItemID.String())
			}
			data, e := catalog.ReadItems(ctx, s.Products, ids)
			if e != nil {
				return e
			}
			snap = &data
		}
		l, e := priced(*snap, v)
		if e != nil {
			if merge {
				continue
			}
			return e
		}
		c.Items = append(c.Items, l)
	}
	return nil
}
func priced(s catalog.Snapshot, v Input) (Line, error) {
	l := Line{ID: uuid.New(), Input: v}
	r := v.request()
	p := s.Product(r.ItemId, false)
	if p == nil {
		return l, invalid("ItemNotAvailable", "Item is not available for sale.")
	}
	var base *Amount
	for _, a := range p.Prices {
		if base == nil || a.Value.LessThan(base.Decimal) {
			base = &a.Value
		}
	}
	if v.Sale != nil {
		a := s.Resolve(r)
		if !a.Found || a.Fee == nil || !a.Fee.IsPositive() {
			return l, invalid("PriceNotFoundForSelectedSaleType", "قیمت برای نوع فروش و واحد انتخابی یافت نشد. لطفاً گزینه دیگری انتخاب کنید.")
		}
		l.Price = *a.Fee
	} else if base != nil && base.IsPositive() {
		l.Price = *base
	} else {
		return l, invalid("ProductPriceNotAvailable", "قیمت این محصول در دسترس نیست.")
	}
	if p.TaxRate != nil && p.TaxRate.IsPositive() {
		l.Tax = &Amount{Decimal: l.Price.Mul(p.TaxRate.Decimal).Shift(-2)}
	}
	if err := l.snapshot(p, base); err != nil {
		return l, err
	}
	return l, l.set(v.Quantity, false)
}
func (l *Line) snapshot(p *catalog.ProductDTO, base *Amount) error {
	l.Image = nil
	l.URL = nil
	if p.Stock.IsPositive() {
		l.Max = &Amount{Decimal: p.Stock.Floor()}
	}
	l.Title = p.Title
	if len(p.Media) > 0 {
		l.Image = &p.Media[0].Url
		l.URL = l.Image
	}
	data, e := json.Marshal(struct {
		Id, Title, Code string
		Price, Stock    *Amount
		CurrencyId      *string
		TaxRate         *Amount
		ImageUrl        *string
	}{p.Id, p.Title, p.Code, base, &p.Stock, nil, p.TaxRate, l.Image})
	if e != nil {
		return e
	}
	l.Snapshot = string(data)
	return nil
}

func (s Service) current(ctx context.Context, c *Cart, subject string) (*Cart, error) {
	if c.Guest && c.Status == Active && time.Since(c.Created) > 7*24*time.Hour {
		c.Status = Expired
		c.Updated = time.Now().UTC()
		next := fresh(c.User)
		return next, s.Store.SaveBasket(ctx, c, next)
	}
	before := len(c.Items)
	c.Items = slices.DeleteFunc(c.Items, func(l Line) bool { return l.ItemID == uuid.Nil || !l.Quantity.IsPositive() })
	changed := len(c.Items) != before
	var snap *catalog.Snapshot
	for i := range c.Items {
		l := &c.Items[i]
		title := strings.TrimSpace(l.Title)
		if title != "" && title != "کالا" && strings.TrimSpace(l.Snapshot) != "" {
			continue
		}
		if snap == nil {
			ids := make([]string, 0, len(c.Items))
			for _, item := range c.Items {
				ids = append(ids, item.ItemID.String())
			}
			data, err := catalog.ReadItems(ctx, s.Products, ids)
			if err != nil {
				break
			}
			snap = &data
		}
		p := snap.Product(l.ItemID.String(), false)
		if p == nil {
			continue
		}
		var base *Amount
		for _, a := range p.Prices {
			if base == nil || a.Value.LessThan(base.Decimal) {
				base = &a.Value
			}
		}
		if l.snapshot(p, base) == nil {
			changed = true
		}
	}
	if c.Status == Locked {
		return c, nil
	}
	if changed || c.Coupon != nil && s.Coupons != nil {
		beforeTotal, beforeDiscount := c.Total, c.Discount
		if e := s.refreshCoupon(ctx, c, subject, false); e != nil {
			return nil, e
		}
		if !changed && c.Coupon != nil && beforeTotal.Equal(c.Total.Decimal) && beforeDiscount.Equal(c.Discount.Decimal) {
			return c, nil
		}
		c.Updated = time.Now().UTC()
		return c, s.Store.SaveBasket(ctx, c, nil)
	}
	return c, nil
}
