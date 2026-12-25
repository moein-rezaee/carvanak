package invoice

import (
	"carvanak/internal/shared/quantity"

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
type Receipts interface {
	SaveReceipt(context.Context, Receipt) (string, error)
	ReceiptForQuotation(context.Context, string) (string, error)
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
	return s.Store.SaveReceipt(ctx, r)
}
func (r Receipt) Total() Amount {
	total := quantity.Num(0)
	for _, v := range r.Drafts {
		total = Amount{Decimal: total.Add(v.Amount.Decimal)}
	}
	return Amount{Decimal: total.Add(r.Discount.Decimal)}
}
