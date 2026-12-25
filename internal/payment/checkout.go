package payment

import (
	"context"
	"errors"
	"github.com/google/uuid"
)

var ErrCheckoutConflict = errors.New("checkout payment conflict")

// StartCheckout reuses pending redirects and never starts a second verified payment.
func (s *Service) StartCheckout(ctx context.Context, id uuid.UUID, total Amount, ret, callback, user, phone string) (string, error) {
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
		return "", ErrCheckoutConflict
	}
	v, e := s.Start(ctx, user, phone, Start{OrderID: &order, Amount: total, Provider: s.Default, ReturnURL: &ret, CallbackURL: callback}, false)
	return v.Redirect, e
}
