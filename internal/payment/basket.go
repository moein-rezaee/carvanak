package payment

import (
	"carvanak/internal/basket"
	"context"
	"errors"
	"github.com/google/uuid"
)

func (s *Service) StartPayment(ctx context.Context, id uuid.UUID, total Amount, ret, callback, user, phone string) (string, error) {
	order := id.String()
	existing, err := s.Store.OrderPayment(ctx, order, user)
	if err != nil {
		return "", err
	}
	if existing != nil && existing.Amount.Equal(total.Decimal) {
		if existing.Status == Pending && existing.VerifiedRef == "" {
			return existing.Redirect, nil
		}
		if existing.Status == Succeeded {
			return "", nil
		}
		return "", basket.Conflict
	}
	v, e := s.Start(ctx, user, phone, Start{OrderID: &order, Amount: total, Provider: s.Default, ReturnURL: &ret, CallbackURL: callback}, false)
	var f *Fault
	if errors.As(e, &f) {
		return "", &basket.Fault{Status: f.Status, Code: f.Code, Detail: f.Detail}
	}
	return v.Redirect, e
}
