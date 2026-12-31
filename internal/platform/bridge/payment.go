package bridge

import (
	"carvanak/internal/order"
	"carvanak/internal/payment"
	"context"
	"errors"
	"github.com/google/uuid"
)

func (s Orders) CheckPayment(ctx context.Context, id, subject string, total order.Amount) error {
	err := s.ValidatePayment(ctx, id, subject, total)
	var f *order.Fault
	if errors.As(err, &f) {
		return &payment.Fault{Status: f.Status, Code: f.Code, Detail: f.Detail}
	}
	return err
}
func (s Orders) CreateTopUp(ctx context.Context, intent uuid.UUID, user, phone string, total order.Amount) (string, error) {
	id, err := s.Wallet(ctx, order.TopUp{TopUpIntentID: intent, UserID: user, PhoneNumber: phone, Amount: total})
	var f *order.Fault
	if errors.As(err, &f) {
		return "", &payment.Fault{Status: f.Status, Code: f.Code, Detail: f.Detail}
	}
	return id, err
}
