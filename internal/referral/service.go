package referral

import (
	"carvanak/internal/shared/quantity"
	"context"
	"github.com/google/uuid"
	"regexp"
	"strings"
	"time"
)

type Amount = quantity.Number
type Fault string

func (f Fault) Error() string { return string(f) }

const (
	Missing   Fault = "referral_not_found"
	Unknown   Fault = "unknown_referral_code"
	Self      Fault = "self_referral"
	Inactive  Fault = "referrer_inactive"
	Duplicate Fault = "already_registered"
	Conflict  Fault = "referral_conflict"
	Invalid   Fault = "invalid_referral"
	Unpaid    Fault = "paid_invoice_required"
)

type Type struct {
	Name    string     `json:"name,omitempty"`
	Reward  int        `json:"reward,omitempty"`
	Created *time.Time `json:"createdAtUtc,omitempty"`
	Updated *time.Time `json:"updatedAtUtc,omitempty"`
	ID      string     `json:"id"`
	Key     string     `json:"key"`
	Percent Amount     `json:"commissionPercent"`
	Active  bool       `json:"active"`
}

var keyPattern = regexp.MustCompile("^[a-z0-9-]{2,40}$")

func (t *Type) Validate() error {
	t.Key = strings.ToLower(strings.TrimSpace(t.Key))
	if !keyPattern.MatchString(t.Key) || t.Percent.IsNegative() || t.Percent.GreaterThan(quantity.Num(100).Decimal) {
		return Invalid
	}
	return nil
}

type Member struct {
	DisplayName string     `json:"displayName,omitempty"`
	Updated     *time.Time `json:"updatedAtUtc,omitempty"`
	ID          string     `json:"id"`
	Owner       string     `json:"ownerId"`
	TypeID      string     `json:"typeId"`
	Code        string     `json:"code"`
	Active      bool       `json:"active"`
	Created     time.Time  `json:"createdAt"`
}

func Code(v string) string { return strings.ToUpper(strings.TrimSpace(v)) }
func (m Member) Eligible(t Type, customer string) error {
	if customer != "" && (strings.EqualFold(m.Owner, customer) || strings.EqualFold(strings.TrimPrefix(m.Owner, "jwt:"), customer)) {
		return Self
	}
	if !m.Active || !t.Active {
		return Inactive
	}
	return nil
}

type Purchase struct {
	ID, Customer, Order string
	Amount              Amount
}
type Attribution struct {
	Reward     int       `json:"reward,omitempty"`
	ID         string    `json:"id"`
	PurchaseID string    `json:"purchaseId"`
	OrderID    string    `json:"orderId,omitempty"`
	Customer   string    `json:"customerId,omitempty"`
	MemberID   string    `json:"referrerId"`
	Amount     Amount    `json:"amount"`
	Percent    Amount    `json:"commissionPercent"`
	Commission Amount    `json:"commission"`
	Status     string    `json:"status"`
	Reference  string    `json:"settlementRef,omitempty"`
	Created    time.Time `json:"createdAt"`
	Updated    time.Time `json:"updatedAt"`
}

func Accrue(m Member, t Type, p Purchase) (Attribution, error) {
	if !p.Amount.IsPositive() || p.Customer == "" || p.ID == "" {
		return Attribution{}, Invalid
	}
	if e := m.Eligible(t, p.Customer); e != nil {
		return Attribution{}, e
	}
	now := time.Now().UTC()
	return Attribution{Reward: t.Reward, ID: uuid.NewString(), PurchaseID: p.ID, OrderID: p.Order, Customer: p.Customer, MemberID: m.ID, Amount: p.Amount, Percent: t.Percent, Commission: Amount{Decimal: p.Amount.Mul(t.Percent.Decimal).Shift(-2).Round(2)}, Status: "accrued", Created: now, Updated: now}, nil
}
func (a *Attribution) Change(action, reference string) error {
	reference = strings.TrimSpace(reference)
	switch action {
	case "settle":
		if reference == "" || len(reference) > 200 {
			return Invalid
		}
		if a.Status == "settled" && a.Reference == reference {
			return nil
		}
		if a.Status != "accrued" {
			return Conflict
		}
		a.Status = "settled"
		a.Reference = reference
	case "cancel":
		if a.Status == "cancelled" {
			return nil
		}
		if a.Status != "accrued" {
			return Conflict
		}
		a.Status = "cancelled"
	default:
		return Invalid
	}
	a.Updated = time.Now().UTC()
	return nil
}

type Filter struct {
	Owner, MemberID, Status string
	Page, Size              int
}
type Summary struct {
	Accrued   Amount `json:"accrued"`
	Settled   Amount `json:"settled"`
	Cancelled Amount `json:"cancelled"`
	Count     int    `json:"count"`
}
type Page[T any] struct {
	Items []T `json:"items"`
	Total int `json:"totalCount"`
	Page  int `json:"pageNumber"`
	Size  int `json:"pageSize"`
}
type Store interface {
	SaveReferralType(context.Context, Type, bool) error
	ReferralType(context.Context, string) (Type, error)
	ReferralTypes(context.Context, Filter) (Page[Type], error)
	RegisterNamedMember(context.Context, string, string, string) (Member, error)
	SetMemberActive(context.Context, string, bool) (Member, error)
	Members(context.Context, Filter) (Page[Member], error)
	ResolveMember(context.Context, string, string) (Member, error)
	RecordAttribution(context.Context, string, Purchase) (Attribution, error)
	ChangeAttribution(context.Context, string, string, string) (Attribution, error)
	Attributions(context.Context, Filter) (Page[Attribution], error)
	ReferralSummary(context.Context, Filter) (Summary, error)
}
type Purchases interface {
	PaidPurchase(context.Context, string) (Purchase, error)
}
type Service struct {
	Store     Store
	Purchases Purchases
}

func (s Service) Record(ctx context.Context, id, code string) (Attribution, error) {
	p, e := s.Purchases.PaidPurchase(ctx, id)
	if e != nil {
		return Attribution{}, e
	}
	return s.Store.RecordAttribution(ctx, Code(code), p)
}

// RecordVerified accepts a purchase reference only when it matches the local
// paid invoice. A caller cannot choose the commission base or the buyer.
func (s Service) RecordVerified(ctx context.Context, id, code, customer string, amount Amount) (Attribution, error) {
	p, err := s.Purchases.PaidPurchase(ctx, id)
	if err != nil {
		return Attribution{}, err
	}
	if customer != p.Customer || !amount.Equal(p.Amount.Decimal) {
		return Attribution{}, Invalid
	}
	return s.Store.RecordAttribution(ctx, Code(code), p)
}
