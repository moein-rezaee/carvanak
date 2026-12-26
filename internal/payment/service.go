package payment

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"time"

	"carvanak/internal/shared/quantity"
	"github.com/google/uuid"
)

type Amount = quantity.Number
type Provider int

const (
	Sep            Provider = 1
	IranTarakonesh Provider = 2
)
const (
	Created   = 1
	Pending   = 2
	Succeeded = 3
	Failed    = 4
	Cancelled = 5
	Expired   = 6
)
const (
	Checkout = 1
	Wallet   = 2
)

type Payment struct {
	ID                uuid.UUID  `json:"id"`
	Invoice           *string    `json:"invoiceId"`
	Order             *string    `json:"orderId"`
	User              string     `json:"userId"`
	Amount            Amount     `json:"amount"`
	Provider          Provider   `json:"provider"`
	Status            int        `json:"status"`
	Receipt           *string    `json:"receiptId"`
	Notification      int        `json:"successNotificationStatus"`
	Notified          *time.Time `json:"successNotificationAttemptedAt"`
	NotificationError *string    `json:"successNotificationError"`
	Attempt           *time.Time `json:"lastOrchestrationAttemptedAt"`
	Failure           *string    `json:"lastOrchestrationError"`
	Token             *string    `json:"providerPaymentId"`
	Tracking          *string    `json:"providerTrackingCode"`
	ReturnURL         *string    `json:"returnUrl"`
	CallbackURL       string     `json:"callbackUrl"`
	Created           time.Time  `json:"createdAt"`
	Updated           time.Time  `json:"updatedAt"`
}
type Record struct {
	Payment
	Purpose                                 int
	Phone, Reference, Redirect, VerifiedRef string
	Done                                    bool
	Version                                 int64 `json:"-"`
}
type Start struct {
	InvoiceID, OrderID, ReturnURL *string
	CallbackURL                   string
	Provider                      Provider
	Amount                        Amount
	TopUpIntentID                 *uuid.UUID
	Confirmed                     bool
}
type Started struct {
	ID       uuid.UUID `json:"paymentId"`
	Redirect string    `json:"redirectUrl"`
}
type Result struct {
	ID           uuid.UUID `json:"id"`
	Order        *string   `json:"orderId"`
	Invoice      *string   `json:"invoiceId"`
	Receipt      *string   `json:"receiptId"`
	Notification int       `json:"successNotificationStatus"`
	Status       int       `json:"status"`
	Amount       Amount    `json:"amount"`
	Tracking     *string   `json:"transactionRef"`
	Error        *string   `json:"errorMessage"`
}
type Filter struct {
	Purpose                      int
	User, Invoice                string
	Status, Provider, Page, Size int
	From, To                     *time.Time
}
type Page struct {
	Items []Payment `json:"items"`
	Page  int       `json:"pageNumber"`
	Size  int       `json:"pageSize"`
	Total int       `json:"totalCount"`
}
type Store interface {
	OrderPayment(context.Context, string, string) (*Record, error)
	CreatePayment(context.Context, *Record) error
	SavePayment(context.Context, *Record) error
	FindPayment(context.Context, uuid.UUID) (*Record, error)
	PaymentByToken(context.Context, Provider, string) (*Record, error)
	Payments(context.Context, Filter) (Page, error)
	UnfinishedPayments(context.Context) ([]uuid.UUID, error)
}
type Gateway interface {
	Start(context.Context, Payment, string) (token, redirect string, err error)
	Verify(context.Context, Payment, string) (tracking string, err error)
}
type Orders interface {
	CheckPayment(context.Context, string, string, Amount) error
	PaymentStatus(context.Context, string, int) error
	ClosePaid(context.Context, string) error
}
type TopUpOrders interface {
	CreateTopUp(context.Context, uuid.UUID, string, string, Amount) (string, error)
}
type Billing interface {
	IssueForPayment(context.Context, string, Amount) (string, error)
	OrderPayable(context.Context, string, Amount) (bool, error)
	PaymentTarget(context.Context, string, string, Amount) (string, bool, error)
	Settle(context.Context, string, string, string, string, Amount) (string, error)
}
type Documents interface {
	Receipt(context.Context, Record) (string, error)
	Invoice(context.Context, Record) (string, error)
}
type Service struct {
	OnSettled     func(context.Context, string, bool)
	Store         Store
	Orders        Orders
	TopUps        TopUpOrders
	Documents     Documents
	Billing       Billing
	Gateways      map[Provider]Gateway
	Default       Provider
	WalletEnabled bool
}
type Fault struct {
	Status       int
	Code, Detail string
}

func (f *Fault) Error() string   { return f.Code }
func bad(code, msg string) error { return &Fault{400, code, msg} }
func Missing(id uuid.UUID) error {
	return &Fault{404, "PaymentNotFound", fmt.Sprintf("Payment '%s' not found.", id)}
}
func Duplicate(order bool) error {
	key := "reference"
	if order {
		key = "order"
	}
	return &Fault{409, "PaymentAlreadyInProgress", "A payment is already in progress for this " + key + "."}
}

var ErrUncertain = errors.New("unconfirmed bank outcome")
var Conflict = &Fault{409, "PaymentInProgress", "Payment is being processed."}

func text(p *string) string {
	if p == nil {
		return ""
	}
	return strings.TrimSpace(*p)
}
func ptr(v string) *string { return &v }
func amount(a Amount) error {
	if a.LessThan(quantity.Num(1000).Decimal) {
		return bad("AmountTooSmall", "Amount must be at least 1000 Rials.")
	}
	if a.GreaterThan(quantity.Num(500000000000).Decimal) {
		return bad("AmountTooLarge", "Amount cannot exceed 500000000000 Rials.")
	}
	return nil
}
func (s *Service) Start(ctx context.Context, user, phone string, q Start, wallet bool) (Started, error) {
	var empty Started
	now := time.Now().UTC()
	p := &Record{Payment: Payment{ID: uuid.New(), User: user, Provider: q.Provider, Amount: q.Amount, ReturnURL: q.ReturnURL, CallbackURL: q.CallbackURL, Status: Created, Notification: 1, Created: now, Updated: now}, Phone: phone, Purpose: Checkout}
	if wallet {
		if !s.WalletEnabled {
			return empty, &Fault{404, "WalletDisabled", "Wallet top-up is not available for this deployment"}
		}
		if q.TopUpIntentID == nil {
			id := uuid.New()
			q.TopUpIntentID = &id
		}
		if *q.TopUpIntentID == uuid.Nil {
			return empty, bad("InvalidTopUpIntentId", "TopUpIntentId is required.")
		}
		if strings.TrimSpace(phone) == "" {
			return empty, bad("PhoneNumberRequired", "PhoneNumber is required for wallet top-up.")
		}
		if !q.Confirmed {
			return empty, bad("TopUpConfirmationRequired", "Wallet top-up must be confirmed before payment starts.")
		}
		if e := amount(q.Amount); e != nil {
			return empty, e
		}
		p.Purpose = Wallet
		p.Reference = q.TopUpIntentID.String()
	}
	if q.Provider != Sep && q.Provider != IranTarakonesh {
		return empty, bad("InvalidPaymentProvider", "Invalid payment provider.")
	}
	if wallet && s.TopUps != nil {
		if s.Billing == nil || s.Orders == nil || s.Gateways[q.Provider] == nil {
			return empty, &Fault{503, "PaymentServiceUnavailable", "Payment service is not configured."}
		}
		if !q.Amount.IsInteger() {
			return empty, bad("InvalidAmount", "Amount must be in whole Rials.")
		}
		id, e := s.TopUps.CreateTopUp(ctx, *q.TopUpIntentID, user, phone, q.Amount)
		if e != nil {
			return empty, e
		}
		// Only the order module can select the source document for a top-up.
		q.OrderID, q.InvoiceID = &id, nil
	}
	if !wallet || s.TopUps != nil {
		p.Order = q.OrderID
		p.Invoice = q.InvoiceID
		p.Reference = text(q.OrderID)
		if p.Reference == "" {
			p.Reference = text(q.InvoiceID)
		}
		if p.Reference == "" {
			return empty, bad("InvoiceOrOrderRequired", "InvoiceId or OrderId is required.")
		}
		if text(p.Invoice) != "" {
			invalid := bad("InvalidInvoiceId", "InvoiceId must be a valid Sepidar invoice business ID.")
			id, err := uuid.Parse(text(p.Invoice))
			if err != nil || s.Billing == nil {
				return empty, invalid
			}
			p.Invoice = ptr(id.String())
			order, ok, err := s.Billing.PaymentTarget(ctx, *p.Invoice, phone, p.Amount)
			if err != nil {
				return empty, err
			}
			if !ok || text(p.Order) != "" && !strings.EqualFold(text(p.Order), order) {
				return empty, invalid
			}
			p.Reference = *p.Invoice
			if order != "" {
				p.Order = ptr(order)
			} else {
				p.Order = nil
			}
		} else {
			p.Invoice = nil
		}
		if text(p.Order) != "" {
			id, e := uuid.Parse(text(p.Order))
			if e != nil {
				return empty, bad("InvalidOrderId", "OrderId must be a valid OrderService local id or Sepidar quotation business ID.")
			}
			p.Order = ptr(id.String())
			p.Reference = *p.Order
		}
		if e := amount(q.Amount); e != nil {
			return empty, e
		}
		if text(p.Order) != "" {
			if !p.Amount.IsInteger() {
				return empty, bad("InvalidAmount", "Amount must be in whole Rials.")
			}
			if e := s.Orders.CheckPayment(ctx, *p.Order, phone, p.Amount); e != nil {
				return empty, e
			}
			if s.Billing != nil {
				ok, e := s.Billing.OrderPayable(ctx, *p.Order, p.Amount)
				if e != nil {
					return empty, e
				}
				if !ok {
					return empty, &Fault{409, "InvoiceNotPayable", "Invoice is not payable."}
				}
			}
		}

	}
	gateway := s.Gateways[q.Provider]
	if gateway == nil {
		return empty, &Fault{503, "PaymentServiceUnavailable", "Payment service is not configured."}
	}
	if e := s.Store.CreatePayment(ctx, p); e != nil {
		return empty, e
	}
	token, link, err := gateway.Start(ctx, p.Payment, phone)
	finish, cancel := context.WithTimeout(context.WithoutCancel(ctx), 5*time.Second)
	defer cancel()
	if err == nil && token == "" {
		err = errors.New("Invalid gateway response")
	}
	if err != nil {
		p.Status = Failed
		if e := s.Store.SavePayment(finish, p); e != nil {
			return empty, e
		}
		return empty, &Fault{502, "PaymentStartFailed", "Payment initialization failed: " + err.Error()}
	}
	p.Status = Pending
	p.Token = &token
	p.Redirect = link
	if e := s.Store.SavePayment(finish, p); e != nil {
		return empty, e
	}
	return Started{p.ID, link}, nil
}
func result(p *Record, msg *string) Result {
	return Result{p.ID, p.Order, p.Invoice, p.Receipt, p.Notification, p.Status, p.Amount, p.Tracking, msg}
}
func (s *Service) Verify(ctx context.Context, id uuid.UUID, user, ref string, callback Provider) (Result, error) {
	p, e := s.Store.FindPayment(ctx, id)
	if e != nil {
		return Result{}, e
	}
	if p == nil || user != "" && p.User != user || callback != 0 && callback != p.Provider {
		return Result{}, Missing(id)
	}
	if p.Status == Succeeded {
		if callback != Sep && !p.Done {
			if e = s.complete(ctx, p); e != nil {
				return Result{}, e
			}
		}
		return result(p, nil), nil
	}
	if p.Status != Pending {
		msg := map[int]string{Created: "Payment is not ready for verification.", Failed: "Payment already failed.", Cancelled: "Payment was cancelled.", Expired: "Payment expired."}[p.Status]
		return result(p, &msg), nil
	}
	if strings.TrimSpace(ref) == "" {
		return Result{}, bad("ReferenceNumberRequired", "ReferenceNumber is required.")
	}
	if p.Provider == IranTarakonesh && callback != IranTarakonesh {
		return Result{}, &Fault{403, "AuthenticatedCallbackRequired", "Authenticated callback required."}
	}
	g := s.Gateways[p.Provider]
	if g == nil {
		return Result{}, &Fault{503, "PaymentServiceUnavailable", "Payment service is not configured."}
	}
	// Persist the reference before contacting the bank. A competing writer cannot
	// verify another reference or reuse this one for a different payment.
	if p.VerifiedRef != "" {
		return Result{}, Conflict
	}
	p.VerifiedRef = ref
	if e = s.Store.SavePayment(ctx, p); e != nil {
		return Result{}, e
	}
	p.Notification = 0
	tracking, err := g.Verify(ctx, p.Payment, ref)
	if errors.Is(err, ErrUncertain) {
		return Result{}, &Fault{503, "VerificationUncertain", "Bank reconciliation required."}
	}
	finish, cancel := context.WithTimeout(context.WithoutCancel(ctx), 10*time.Second)
	defer cancel()
	if err != nil {
		p.Status = Failed
		if e = s.Store.SavePayment(finish, p); e != nil {
			return Result{}, e
		}
		if p.Order != nil {
			_ = s.Orders.PaymentStatus(finish, *p.Order, 4)
		}
		return result(p, ptr(err.Error())), nil
	}
	p.Status = Succeeded
	p.Tracking = &tracking
	if e = s.Store.SavePayment(finish, p); e != nil {
		return Result{}, e
	}
	if callback != Sep {
		if e = s.complete(finish, p); e != nil {
			return Result{}, e
		}
	}
	return result(p, nil), nil
}
func (s *Service) complete(ctx context.Context, p *Record) error {
	now := time.Now().UTC()
	p.Attempt = &now
	p.Failure = nil
	fail := func(code string) error { p.Failure = &code; return s.Store.SavePayment(ctx, p) }
	if p.Purpose == Wallet && p.Order == nil && (!s.WalletEnabled || s.TopUps != nil) {
		return fail("WalletTopUpDisabled")
	}
	if p.Order != nil {
		if e := s.Orders.PaymentStatus(ctx, *p.Order, 3); e != nil {
			return fail("OrderNotFound")
		}
	}
	// A confirmed top-up must be resumable even if new starts are disabled.
	if p.Purpose == Wallet && p.Order != nil {
		if s.Billing == nil {
			return fail("InvoiceCreationFailed")
		}
		if p.Invoice == nil {
			id, e := s.Billing.IssueForPayment(ctx, *p.Order, p.Amount)
			if e != nil {
				return fail("InvoiceCreationFailed")
			}
			p.Invoice = &id
			if e = s.Store.SavePayment(ctx, p); e != nil {
				return e
			}
		}
	}
	if p.Receipt == nil {
		id, e := s.Documents.Receipt(ctx, *p)
		if e != nil {
			return fail("ReceiptCreationFailed")
		}
		p.Receipt = &id
	}
	if s.Billing != nil && (p.Purpose == Checkout || p.Order != nil) {
		id, e := s.Billing.Settle(ctx, text(p.Order), text(p.Invoice), p.ID.String(), *p.Receipt, p.Amount)
		if e != nil {
			return fail("InvoiceCreationFailed")
		}
		p.Invoice = &id
	}
	if p.Order != nil {
		if p.Invoice == nil {
			id, e := s.Documents.Invoice(ctx, *p)
			if e != nil {
				return fail("InvoiceCreationFailed")
			}
			p.Invoice = &id
		}
		if e := s.Orders.ClosePaid(ctx, *p.Order); e != nil {
			return fail("OrderCloseFailed")
		}
	}
	p.Done = true
	if e := s.Store.SavePayment(ctx, p); e != nil {
		return e
	}
	if s.OnSettled != nil && p.Phone != "" {
		s.OnSettled(ctx, p.Phone, p.Purpose == Wallet)
	}
	return nil
}
func (s *Service) Recover(ctx context.Context) error {
	ids, e := s.Store.UnfinishedPayments(ctx)
	if e != nil {
		return e
	}
	var last error
	for _, id := range ids {
		if _, e = s.Verify(ctx, id, "", "", 0); e != nil {
			last = e
		}
	}
	return last
}
func (s *Service) FailCallback(ctx context.Context, id uuid.UUID, provider Provider, state string) error {
	p, e := s.Store.FindPayment(ctx, id)
	if e != nil || p == nil || p.Provider != provider || p.Status > Pending || p.VerifiedRef != "" {
		return e
	}
	p.Notification = 0
	p.Status = Failed
	if strings.EqualFold(state, "Canceled") || strings.EqualFold(state, "Cancelled") {
		p.Status = Cancelled
	}
	if e = s.Store.SavePayment(ctx, p); e != nil {
		return e
	}
	if p.Purpose == Wallet && p.Order != nil {
		return s.Orders.PaymentStatus(ctx, *p.Order, 4)
	}
	return nil
}
func (s *Service) Refund(ctx context.Context, id uuid.UUID) error {
	p, e := s.Store.FindPayment(ctx, id)
	if e != nil {
		return e
	}
	if p == nil {
		return &Fault{404, "not_found", "Payment not found."}
	}
	if p.Status != Succeeded {
		return &Fault{409, "refund_not_allowed", fmt.Sprintf("Refund is only allowed for succeeded payments. Current status: %s.", []string{"", "Created", "PendingVerification", "Succeeded", "Failed", "Cancelled", "Expired"}[p.Status])}
	}
	return &Fault{409, "refund_not_supported", "Refund is not supported for Sep gateway yet. Please refund manually from the gateway panel."}
}
