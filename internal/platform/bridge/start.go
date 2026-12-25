package bridge

import (
	"carvanak/internal/basket"
	"carvanak/internal/payment"
	"context"
	"errors"
	"github.com/google/uuid"
)

type Payments struct{ *payment.Service }

func (s Payments) StartPayment(ctx context.Context, id uuid.UUID, total payment.Amount, ret, callback, user, phone string) (string, error) {
	redirect, e := s.StartCheckout(ctx, id, total, ret, callback, user, phone)
	if errors.Is(e, payment.ErrCheckoutConflict) {
		return "", basket.Conflict
	}
	var f *payment.Fault
	if errors.As(e, &f) {
		return "", &basket.Fault{Status: f.Status, Code: f.Code, Detail: f.Detail}
	}
	return redirect, e
}
