package basket

import (
	discount "carvanak/internal/discount/contract"
	"context"
	"strings"
)

type Coupons interface {
	Quote(context.Context, discount.Input) (discount.Quote, error)
}

// Rebuild the base from the lines every time, never from a discounted total.
func (s Service) priceCoupon(ctx context.Context, c *Cart, customer string, strict bool) (*discount.Use, error) {
	c.totals()
	if s.Coupons == nil || c.Coupon == nil {
		return nil, nil
	}
	input := couponInput(c, customer, *c.Coupon)
	q, e := s.Coupons.Quote(ctx, input)
	if e != nil {
		return nil, e
	}
	if !q.Valid {
		if strict {
			return nil, invalid("CouponInvalid", q.Reason)
		}
		c.Coupon = nil
		return nil, nil
	}
	c.Coupon = &input.Code
	c.Discount.Decimal = c.Discount.Add(q.Discount.Decimal)
	c.Total = q.Net
	return &discount.Use{Input: input, Quote: q}, nil
}
func (s Service) refreshCoupon(ctx context.Context, c *Cart, subject string, strict bool) error {
	if c.Coupon == nil || s.Coupons == nil {
		c.totals()
		return nil
	}
	customer, _, e := s.Profiles.BasketProfile(ctx, subject)
	if e != nil {
		return e
	}
	if strings.TrimSpace(customer) == "" {
		return invalid("CustomerProfileNotFound", "Customer profile is required for a coupon.")
	}
	_, e = s.priceCoupon(ctx, c, customer, strict)
	return e
}

func couponInput(c *Cart, customer, code string) discount.Input {
	input := discount.Input{Code: discount.Normalize(code), Customer: customer}
	for _, l := range c.Items {
		input.Lines = append(input.Lines, discount.Line{ItemID: l.ItemID.String(), Gross: l.Net})
	}
	return input
}
