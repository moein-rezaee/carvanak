package invoice

import "context"

func (s Service) LicensePurchase(ctx context.Context, id, customer, product string) (bool, error) {
	v, e := s.Store.FindInvoice(ctx, id)
	if e != nil || v == nil || !v.Paid || v.Customer != customer {
		return false, e
	}
	for _, item := range v.Items {
		if item.ItemID == product && item.Quantity.IsPositive() {
			return true, nil
		}
	}
	return false, nil
}
