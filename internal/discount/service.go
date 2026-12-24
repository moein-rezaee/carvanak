package discount

import (
	"carvanak/internal/catalog"
	"context"
	"errors"
	"regexp"
	"strings"
	"time"
)

type Amount = catalog.Number
type Coupon struct {
	Code        string     `json:"code"`
	Kind        string     `json:"kind"`
	Value       Amount     `json:"value"`
	Disabled    bool       `json:"disabled"`
	Starts      *time.Time `json:"startsAtUtc,omitempty"`
	Ends        *time.Time `json:"endsAtUtc,omitempty"`
	ItemID      string     `json:"itemId,omitempty"`
	Minimum     *Amount    `json:"minSubtotal,omitempty"`
	Cap         *Amount    `json:"maxDiscount,omitempty"`
	MaxUses     *int       `json:"maxRedemptions,omitempty"`
	PerCustomer *int       `json:"perCustomerLimit,omitempty"`
}
type Line struct {
	ItemID string
	Gross  Amount
}
type Input struct {
	Code, Customer string
	Lines          []Line
}
type Quote struct {
	Valid    bool   `json:"valid"`
	Reason   string `json:"reason,omitempty"`
	Subtotal Amount `json:"subtotal"`
	Discount Amount `json:"discountAmount"`
	Net      Amount `json:"totalPrice"`
	ItemID   string `json:"itemId,omitempty"`
}
type Use struct {
	Input Input
	Quote Quote
}
type Redemption struct {
	OrderID  string    `json:"orderId"`
	Code     string    `json:"code"`
	Customer string    `json:"customerId"`
	Amount   Amount    `json:"amount"`
	Created  time.Time `json:"createdAt"`
}
type Reader interface {
	CouponUsage(context.Context, string, string) (*Coupon, int, int, error)
}
type Store interface {
	Reader
	SaveCoupon(context.Context, Coupon, bool) error
	Coupons(context.Context) ([]Coupon, error)
	Redemptions(context.Context, string) ([]Redemption, error)
}
type Service struct{ Store Store }

var Conflict = errors.New("coupon_conflict")
var Missing = errors.New("unknown_code")
var pattern = regexp.MustCompile("^[A-Z0-9_-]{3,40}$")

func Normalize(code string) string { return strings.ToUpper(strings.TrimSpace(code)) }
func (c *Coupon) Validate() error {
	c.Code = Normalize(c.Code)
	c.Kind = strings.ToLower(strings.TrimSpace(c.Kind))
	c.ItemID = strings.TrimSpace(c.ItemID)
	switch {
	case !pattern.MatchString(c.Code):
		return errors.New("invalid_code")
	case c.Kind != "fixed" && c.Kind != "percent":
		return errors.New("invalid_kind")
	case !c.Value.IsPositive() || c.Kind == "percent" && c.Value.GreaterThan(catalog.Num(100).Decimal):
		return errors.New("invalid_value")
	case c.Cap != nil && !c.Cap.IsPositive():
		return errors.New("invalid_max_discount")
	case c.Minimum != nil && c.Minimum.IsNegative():
		return errors.New("invalid_minimum")
	case c.Starts != nil && c.Ends != nil && !c.Ends.After(*c.Starts):
		return errors.New("invalid_dates")
	case c.MaxUses != nil && *c.MaxUses < 1 || c.PerCustomer != nil && *c.PerCustomer < 1:
		return errors.New("invalid_limit")
	}
	return nil
}
func (s Service) Quote(ctx context.Context, in Input) (Quote, error) {
	c, n, m, e := s.Store.CouponUsage(ctx, Normalize(in.Code), in.Customer)
	if e != nil {
		return Quote{}, e
	}
	return Evaluate(c, in, n, m, time.Now().UTC()), nil
}
func Evaluate(c *Coupon, in Input, total, mine int, now time.Time) Quote {
	var q Quote
	var eligible Amount
	for _, l := range in.Lines {
		q.Subtotal.Decimal = q.Subtotal.Add(l.Gross.Decimal)
		if c != nil && (c.ItemID == "" || strings.EqualFold(c.ItemID, l.ItemID)) {
			eligible.Decimal = eligible.Add(l.Gross.Decimal)
		}
	}
	q.Net = q.Subtotal
	switch {
	case c == nil:
		q.Reason = "unknown_code"
	case !q.Subtotal.IsPositive():
		q.Reason = "empty_basket"
	case c.Disabled:
		q.Reason = "disabled"
	case c.Starts != nil && now.Before(*c.Starts):
		q.Reason = "not_started"
	case c.Ends != nil && !now.Before(*c.Ends):
		q.Reason = "expired"
	case !eligible.IsPositive():
		q.Reason = "product_mismatch"
	case c.Minimum != nil && q.Subtotal.LessThan(c.Minimum.Decimal):
		q.Reason = "below_minimum"
	case c.MaxUses != nil && total >= *c.MaxUses:
		q.Reason = "exhausted"
	case c.PerCustomer != nil && mine >= *c.PerCustomer:
		q.Reason = "customer_limit"
	default:
		d := c.Value.Decimal
		if c.Kind == "percent" {
			d = eligible.Mul(d).Shift(-2)
			if c.Cap != nil && d.GreaterThan(c.Cap.Decimal) {
				d = c.Cap.Decimal
			}
		}
		d = d.Round(2)
		if d.GreaterThan(eligible.Decimal) {
			d = eligible.Decimal
		}
		if !d.IsPositive() {
			q.Reason = "zero_discount"
			return q
		}
		q.ItemID = c.ItemID
		q.Valid = true
		q.Discount.Decimal = d
		q.Net.Decimal = q.Subtotal.Sub(d)
	}
	return q
}
