package invoice

import (
	"carvanak/internal/catalog"
	"context"
	"fmt"
	"github.com/google/uuid"
	"strings"
	"time"
)

type Draft struct {
	Date, Number, BankAccountID string
	Description                 *string
	Amount                      Amount
}
type Receipt struct {
	InvoiceID, CustomerID, PhoneNumber, Date, IdempotencyKey string
	Description, CurrencyID                                  *string
	Discount                                                 Amount
	Drafts                                                   []Draft
}
type Pending struct {
	RequestID, InvoiceID string
	Amount               Amount
	Completed            bool
}
type Receipts interface {
	SaveReceipt(context.Context, Receipt, string, string) (string, error)
	ReceiptForQuotation(context.Context, string) (string, error)
	PendingPOS(context.Context, string, string) (*Pending, error)
	FinishPOS(context.Context, string) error
}
type POS struct {
	RequestID, InvoiceID, TransactionReference, RetrievalReferenceNumber, TraceNumber, ApprovedAmount, PaidAt string
	Amount                                                                                                    *Amount
	IsSuccessful                                                                                              bool
}

func validDate(v string) bool {
	for _, layout := range []string{time.RFC3339Nano, "2006-01-02T15:04:05", "2006-01-02"} {
		if t, e := time.Parse(layout, v); e == nil && !t.IsZero() {
			return true
		}
	}
	return false
}
func (s Service) Receipt(ctx context.Context, r Receipt, based bool) (string, error) {
	var issues []string
	if based {
		if strings.TrimSpace(r.InvoiceID) == "" {
			issues = append(issues, "InvoiceId: InvoiceId is required.")
		}
		r.IdempotencyKey = "invoice:" + strings.ToLower(r.InvoiceID)
	} else {
		r.InvoiceID = ""
		if strings.TrimSpace(r.CustomerID) != "" {
			lookup, ok := s.Customers.(interface {
				CustomerExists(context.Context, string) (bool, error)
			})
			if !ok {
				return "", &Fault{503, "CustomerUnavailable", "Customer service unavailable."}
			}
			found, err := lookup.CustomerExists(ctx, r.CustomerID)
			if err != nil {
				return "", err
			}
			if !found {
				return "", &Fault{400, "InvalidCustomerId", "Invalid customer business ID."}
			}
		} else {
			id, e := s.CustomerID(ctx, r.PhoneNumber)
			if e != nil {
				return "", e
			}
			r.CustomerID = id
		}
		if strings.TrimSpace(r.CustomerID) == "" {
			return "", &Fault{400, "InvalidCustomerId", "CustomerId could not be resolved for receipt."}
		}
		if strings.TrimSpace(r.IdempotencyKey) == "" {
			r.IdempotencyKey = uuid.NewString()
		}
		r.IdempotencyKey = "standalone:" + r.CustomerID + ":" + r.IdempotencyKey
	}
	if !validDate(r.Date) {
		issues = append(issues, "Date: Date is required.")
	}
	if r.Discount.IsNegative() {
		issues = append(issues, "Discount: Discount must be greater than or equal to zero.")
	}
	if len(r.Drafts) == 0 {
		issues = append(issues, "Drafts: At least one draft is required.")
	}
	for i, x := range r.Drafts {
		add := func(key, msg string) { issues = append(issues, fmt.Sprintf("Drafts[%d].%s: %s", i, key, msg)) }
		if !validDate(x.Date) {
			add("Date", "Date is required.")
		}
		if strings.TrimSpace(x.Number) == "" {
			add("Number", "Number is required.")
		}
		if strings.TrimSpace(x.BankAccountID) == "" {
			add("BankAccountId", "BankAccountId is required.")
		}
		if !x.Amount.IsPositive() {
			add("Amount", "Amount must be greater than zero.")
		}
	}
	if len(issues) > 0 {
		return "", &Fault{400, "validation_error", strings.Join(issues, " | ")}
	}
	return s.Store.SaveReceipt(ctx, r, "", "")
}
func (s Service) Confirm(ctx context.Context, q POS, token string) (string, error) {
	pending, e := s.Store.PendingPOS(ctx, q.RequestID, token)
	if e != nil {
		return "", e
	}
	if token != "" && pending == nil {
		return "", &Fault{404, "PosCallbackTokenNotFound", "POS payment callback token was not found or has expired."}
	}
	if pending != nil {
		if pending.Completed {
			return "", nil
		}
		if token == "" && !strings.EqualFold(q.InvoiceID, pending.InvoiceID) {
			return "", &Fault{400, "InvalidInvoiceId", "Invoice does not match pending payment."}
		}
		q.RequestID = pending.RequestID
		q.InvoiceID = pending.InvoiceID
	}
	if !q.IsSuccessful {
		if pending != nil {
			return "", s.Store.FinishPOS(ctx, q.RequestID)
		}
		return "", nil
	}
	if token != "" {
		var a Amount
		if a.UnmarshalJSON([]byte(strings.ReplaceAll(strings.TrimSpace(q.ApprovedAmount), ",", ""))) != nil || !a.IsPositive() {
			return "", &Fault{400, "PosApprovedAmountRequired", "A positive POS approved amount is required."}
		}
		if !a.Equal(pending.Amount.Decimal) {
			return "", &Fault{400, "PosPaidAmountMismatch", "POS approved amount does not match the pending invoice payment amount."}
		}
		q.Amount = &a
		q.TransactionReference = strings.TrimSpace(q.RetrievalReferenceNumber)
		if q.TransactionReference == "" {
			q.TransactionReference = strings.TrimSpace(q.TraceNumber)
		}
	}
	if strings.TrimSpace(q.TransactionReference) == "" {
		return "", &Fault{400, "PosTransactionReferenceRequired", "POS transaction reference is required."}
	}
	v, e := s.Store.FindInvoice(ctx, q.InvoiceID)
	if e != nil {
		return "", e
	}
	if v == nil {
		return "", &Fault{404, "InvoiceNotFound", fmt.Sprintf("Invoice '%s' was not found.", q.InvoiceID)}
	}
	if q.Amount == nil || !q.Amount.IsPositive() || v.Net == nil || !q.Amount.Equal(v.Net.Decimal) {
		return "", &Fault{400, "PosPaidAmountMismatch", fmt.Sprintf("Paid amount does not match invoice '%s'.", q.InvoiceID)}
	}
	if q.PaidAt == "" {
		q.PaidAt = time.Now().UTC().Format(time.RFC3339Nano)
	}
	r := Receipt{InvoiceID: v.ID, Date: q.PaidAt, CustomerID: v.Customer, IdempotencyKey: "pos:" + q.RequestID, Drafts: []Draft{{Number: q.TransactionReference, Date: q.PaidAt, Amount: *q.Amount}}}
	return s.Store.SaveReceipt(ctx, r, q.RequestID, q.TransactionReference)
}
func (r Receipt) Total() Amount {
	total := catalog.Num(0)
	for _, v := range r.Drafts {
		total = Amount{Decimal: total.Add(v.Amount.Decimal)}
	}
	return Amount{Decimal: total.Add(r.Discount.Decimal)}
}
