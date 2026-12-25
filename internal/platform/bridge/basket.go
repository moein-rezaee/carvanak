package bridge

import (
	"carvanak/internal/basket"
	"carvanak/internal/discount"
	"carvanak/internal/order"
	"carvanak/internal/referral"
	"context"
	"errors"
	"github.com/google/uuid"
)

// CreateOrder implements the basket port. IDs here have already been resolved by checkout.
func (s Orders) CreateOrder(ctx context.Context, q basket.OrderRequest) (uuid.UUID, error) {
	c := q.Basket
	r := order.Request{CustomerID: q.CustomerID, CurrencyID: &q.CurrencyID, SaleTypeID: &q.SaleTypeID, DeliveryMethod: &c.Delivery, PaymentMethod: &c.Payment, TotalAmount: c.Total}
	if c.Address != nil {
		a := c.Address.String()
		r.AddressID = &a
	}
	for _, l := range c.Items {
		stock := q.StockIDs[l.ItemID]
		r.Items = append(r.Items, order.Line{ItemID: l.ItemID.String(), StockID: &stock, Quantity: l.Quantity, Fee: l.Price, Price: l.Net, Net: l.Net})
	}
	id, e := s.Checkout(ctx, r, order.Claim{ReferralCode: referral.Code(q.ReferralCode), Coupon: q.Coupon, Key: "checkout:" + c.ID.String(), Owner: q.CustomerID, BasketVersion: c.Version})
	if e != nil {
		var fault referral.Fault
		if errors.As(e, &fault) {
			return uuid.Nil, &basket.Fault{Status: 400, Code: fault.Error(), Detail: "Referral code cannot be applied."}
		}
		if errors.Is(e, discount.Conflict) {
			return uuid.Nil, &basket.Fault{Status: 409, Code: "CouponChanged", Detail: "Coupon eligibility changed. Refresh the basket."}
		}
		var f *order.Fault
		if errors.As(e, &f) {
			return uuid.Nil, &basket.Fault{Status: f.Status, Code: f.Code, Detail: f.Detail}
		}
		return uuid.Nil, e
	}
	return uuid.Parse(id)
}
