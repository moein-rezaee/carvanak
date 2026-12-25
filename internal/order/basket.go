package order

import (
	"context"
	"github.com/google/uuid"
)

// Checkout commits an already resolved basket and its stock reservation.
func (s Service) Checkout(ctx context.Context, r Request, claim Claim) (string, error) {
	return s.create(ctx, r, "", claim, true)
}
func (s Service) CommittedCheckout(ctx context.Context, basketID uuid.UUID) (uuid.UUID, error) {
	id, err := s.Store.CheckoutOrderID(ctx, basketID.String())
	if err != nil || id == "" {
		return uuid.Nil, err
	}
	return uuid.Parse(id)
}
