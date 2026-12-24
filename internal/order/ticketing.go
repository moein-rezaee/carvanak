package order

import "context"

func (s Service) OwnsOrder(ctx context.Context, id, customer string) (bool, error) {
	o, e := s.Store.FindOrder(ctx, id)
	return o != nil && o.CustomerID == customer, e
}
