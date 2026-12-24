package invoice

import (
	"carvanak/internal/referral"
	"context"
)

func (v Document) Purchase() referral.Purchase {
	p := referral.Purchase{ID: v.ID, Customer: v.Customer}
	if v.Order != nil {
		p.Order = *v.Order
	} else if v.Quotation != nil {
		p.Order = *v.Quotation
	}
	if v.Net != nil {
		p.Amount = *v.Net
	}
	return p
}
func (s Service) PaidPurchase(ctx context.Context, id string) (referral.Purchase, error) {
	v, e := s.Store.FindInvoice(ctx, id)
	if e != nil {
		return referral.Purchase{}, e
	}
	if v == nil {
		return referral.Purchase{}, referral.Missing
	}
	if !v.Paid {
		return referral.Purchase{}, referral.Unpaid
	}
	return v.Purchase(), nil
}
