package order

import (
	"carvanak/internal/payment"
	"context"
)

func (s Service) CheckPayment(ctx context.Context, id, phone string, total Amount) error {
	o, e := s.Store.FindOrder(ctx, id)
	if e != nil {
		return e
	}
	customer, _, e := s.Customers.BasketProfile(ctx, phone)
	if e != nil {
		return e
	}
	if o == nil || customer == "" || customer != o.CustomerID {
		return &payment.Fault{Status: 404, Code: "OrderNotFound", Detail: "Order not found."}
	}
	if o.Closed || o.Status == 3 || o.Status == 5 {
		return &payment.Fault{Status: 409, Code: "OrderNotPayable", Detail: "Order is not payable."}
	}
	if !o.Net.Equal(total.Decimal) {
		return &payment.Fault{Status: 400, Code: "AmountMismatch", Detail: "Amount mismatch"}
	}
	return nil
}
func (s Service) PaymentStatus(ctx context.Context, id string, status int) error {
	return s.Store.ChangeOrders(ctx, []string{id}, func(o *Order) {
		if status == 4 && (o.Closed || o.Status == 3) {
			return
		}
		o.Status = status
	}, true)
}
func (s Service) ClosePaid(ctx context.Context, id string) error {
	return s.Close(ctx, []string{id}, true)
}
