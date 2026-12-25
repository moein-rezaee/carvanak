package order

import (
	discount "carvanak/internal/discount/contract"
	"strings"
)

// Split the remaining discount proportionally. The last eligible line absorbs
// any rounding remainder, keeping invoice and payment totals identical.
func (o *Order) applyCoupon(u discount.Use) error {
	if !u.Quote.Valid || !o.Net.Equal(u.Quote.Net.Decimal) || len(o.Items) != len(u.Input.Lines) {
		return discount.Conflict
	}
	o.Coupon = u.Input.Code
	o.Price = u.Quote.Subtotal
	o.Discount = u.Quote.Discount
	var eligible, subtotal Amount
	matches := func(l Line) bool { return u.Quote.ItemID == "" || strings.EqualFold(l.ItemID, u.Quote.ItemID) }
	for i, l := range o.Items {
		if l.ItemID != u.Input.Lines[i].ItemID || !l.Price.Equal(u.Input.Lines[i].Gross.Decimal) || !l.Price.IsPositive() {
			return discount.Conflict
		}
		subtotal.Decimal = subtotal.Add(l.Price.Decimal)
		if matches(l) {
			eligible.Decimal = eligible.Add(l.Price.Decimal)
		}
	}
	if !subtotal.Equal(o.Price.Decimal) || !subtotal.Sub(o.Discount.Decimal).Equal(o.Net.Decimal) || !o.Discount.IsPositive() || o.Discount.GreaterThan(eligible.Decimal) {
		return discount.Conflict
	}
	remaining := o.Discount.Decimal
	for i := range o.Items {
		l := &o.Items[i]
		if !matches(*l) {
			continue
		}
		share := remaining
		if !eligible.Equal(l.Price.Decimal) {
			share = remaining.Mul(l.Price.Decimal).DivRound(eligible.Decimal, 2)
			if share.GreaterThan(l.Price.Decimal) {
				share = l.Price.Decimal
			}
			if share.GreaterThan(remaining) {
				share = remaining
			}
		}
		l.Discount.Decimal = share
		l.Net.Decimal = l.Price.Sub(share)
		remaining = remaining.Sub(share)
		eligible.Decimal = eligible.Sub(l.Price.Decimal)
	}
	if !remaining.IsZero() {
		return discount.Conflict
	}
	return nil
}
