package invoice

import (
	"context"
	"errors"
	"strings"
)

// PaymentTarget resolves the order internally so invoice and order checkout
// cannot start separate debits against the same source.
func (s Service) PaymentTarget(ctx context.Context, id, subject string, total Amount) (string, bool, error) {
	v, e := s.Store.FindInvoice(ctx, id)
	if e != nil || v == nil || v.Paid || v.Net == nil || !v.Net.Equal(total.Decimal) {
		return "", false, e
	}
	customer, e := s.CustomerID(ctx, subject)
	if e != nil || strings.TrimSpace(customer) == "" || !strings.EqualFold(customer, v.Customer) {
		return "", false, e
	}
	if v.Order != nil {
		return *v.Order, true, nil
	}
	if v.Quotation != nil {
		return *v.Quotation, true, nil
	}
	return "", true, nil
}
func (s Service) Settle(ctx context.Context, orderID, invoiceID, paymentID, receiptID string, total Amount) (string, error) {
	// A pre-v8 payment may carry the ID of a local invoice draft.
	if invoiceID != "" {
		v, e := s.Store.FindInvoice(ctx, invoiceID)
		if e != nil {
			return "", e
		}
		if v != nil {
			return invoiceID, s.Store.SettleInvoice(ctx, invoiceID, paymentID, receiptID, total)
		}
	}
	if orderID == "" {
		return "", errors.New("missing invoice source")
	}
	v, e := s.issue(ctx, orderID, false, invoiceID)
	if e != nil {
		return "", e
	}
	invoiceID = v.ID
	return invoiceID, s.Store.SettleInvoice(ctx, invoiceID, paymentID, receiptID, total)
}

func (s Service) OrderPayable(ctx context.Context, id string, amount Amount) (bool, error) {
	v, e := s.Store.InvoiceForSource(ctx, id)
	if e != nil {
		return false, e
	}
	if v != nil {
		return !v.Paid && v.Net != nil && v.Net.Equal(amount.Decimal), nil
	}
	terms, e := s.Store.InvoiceValues(ctx, id)
	return terms == nil || terms.NetPrice.Equal(amount.Decimal), e
}

func (s Service) IssueForPayment(ctx context.Context, orderID string, total Amount) (string, error) {
	doc, err := s.FromOrder(ctx, orderID, false)
	if err != nil {
		return "", err
	}
	if doc.Paid || doc.Net == nil || !doc.Net.Equal(total.Decimal) {
		return "", errors.New("invoice settlement mismatch")
	}
	return doc.ID, nil
}
