package order

import (
	"carvanak/internal/basket"
	"carvanak/internal/discount"
	"carvanak/internal/referral"
	"context"
	"errors"
	"github.com/google/uuid"
)

// CreateOrder implements the basket port. IDs here have already been resolved by checkout.
func (s Service) CreateOrder(ctx context.Context, q basket.OrderRequest) (uuid.UUID, error) {
	c := q.Basket
	r := Request{CustomerID: q.CustomerID, CurrencyID: &q.CurrencyID, SaleTypeID: &q.SaleTypeID, DeliveryMethod: &c.Delivery, PaymentMethod: &c.Payment, TotalAmount: c.Total}
	if c.Address != nil {
		a := c.Address.String()
		r.AddressID = &a
	}
	for _, l := range c.Items {
		stock := q.StockIDs[l.ItemID]
		r.Items = append(r.Items, Line{ItemID: l.ItemID.String(), StockID: &stock, Quantity: l.Quantity, Fee: l.Price, Price: l.Net, Net: l.Net})
	}
	id, e := s.create(ctx, r, "", Claim{ReferralCode: referral.Code(q.ReferralCode), Coupon: q.Coupon, Key: "checkout:" + c.ID.String(), Owner: q.CustomerID, BasketVersion: c.Version}, true)
	if e != nil {
		var fault referral.Fault
		if errors.As(e, &fault) {
			return uuid.Nil, &basket.Fault{Status: 400, Code: fault.Error(), Detail: "Referral code cannot be applied."}
		}
		if errors.Is(e, discount.Conflict) {
			return uuid.Nil, &basket.Fault{Status: 409, Code: "CouponChanged", Detail: "Coupon eligibility changed. Refresh the basket."}
		}
		var f *Fault
		if errors.As(e, &f) {
			return uuid.Nil, &basket.Fault{Status: f.Status, Code: f.Code, Detail: f.Detail}
		}
		return uuid.Nil, e
	}
	return uuid.Parse(id)
}

func (s Service) CommittedCheckout(ctx context.Context, basketID uuid.UUID) (uuid.UUID, error) {
	id, err := s.Store.CheckoutOrderID(ctx, basketID.String())
	if err != nil || id == "" {
		return uuid.Nil, err
	}
	return uuid.Parse(id)
}
