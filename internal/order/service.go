package order

import (
	"carvanak/internal/shared/quantity"
	"context"
	"fmt"
	"strings"
	"time"

	"carvanak/internal/catalog"
	discount "carvanak/internal/discount/contract"
	"github.com/google/uuid"
)

type Amount = quantity.Number
type Line struct {
	ID          string  `json:"id"`
	ItemID      string  `json:"itemId"`
	ItemTitle   *string `json:"itemTitle"`
	TracingID   *string `json:"tracingId"`
	StockID     *string `json:"stockId"`
	SaleTypeID  *string `json:"saleTypeId"`
	UnitID      *string `json:"unitId"`
	Quantity    Amount  `json:"quantity"`
	Secondary   *Amount `json:"secondaryQuantity"`
	Fee         Amount  `json:"fee"`
	Price       Amount  `json:"price"`
	Discount    Amount  `json:"discount"`
	Tax         *Amount `json:"tax"`
	Duty        *Amount `json:"duty"`
	Addition    *Amount `json:"addition"`
	Net         Amount  `json:"netPrice"`
	ProductCode *string `json:"productCode,omitempty"`
}
type Order struct {
	Archived         bool      `json:"archived,omitempty"`
	ReferralCode     string    `json:"referralCode,omitempty"`
	Coupon           string    `json:"couponCode,omitempty"`
	ID               string    `json:"id"`
	Number           *int      `json:"number"`
	Date             time.Time `json:"date"`
	Closed           bool      `json:"closed"`
	CurrencyID       *string   `json:"currencyId"`
	CustomerID       string    `json:"customerId"`
	AddressID        *string   `json:"addressId"`
	SaleTypeID       *string   `json:"saleTypeId"`
	Delivery         *int      `json:"deliveryMethod"`
	Payment          *int      `json:"paymentMethod"`
	CustomerDiscount *Amount   `json:"discountOnCustomer"`
	Price            Amount    `json:"price"`
	Discount         Amount    `json:"discount"`
	Tax              Amount    `json:"tax"`
	Duty             Amount    `json:"duty"`
	Addition         Amount    `json:"addition"`
	Net              Amount    `json:"netPrice"`
	Description      *string   `json:"description"`
	Expires          time.Time `json:"expirationDate"`
	Items            []Line    `json:"items"`
	ProviderID       *string   `json:"providerOrderId"`
	SyncStatus       *string   `json:"sepidarSyncStatus"`
	SyncError        *string   `json:"sepidarSyncError"`
	Status           int       `json:"-"`
}
type Request struct {
	BasketID                                                       *uuid.UUID
	CustomerID, CustomerPhone, CustomerEmail                       string
	CustomerFirstName, CustomerLastName                            string
	CustomerNationalID, CustomerCode                               string
	CustomerLookupFields                                           []string
	BillingAddress, BillingCity, BillingState, BillingPostcode     string
	Notes, Description, StockID, CurrencyID, SaleTypeID, AddressID *string
	DeliveryMethod, PaymentMethod                                  *int
	TotalAmount                                                    Amount
	Items                                                          []Line
}
type TopUp struct {
	TopUpIntentID       uuid.UUID
	UserID, PhoneNumber string
	Amount              Amount
}
type Patch struct {
	AddressID                             *string
	DeliveryMethod, PaymentMethod, Status *int
	TotalAmount                           *Amount
}
type Filter struct {
	Customer   string
	Status     *int
	Page, Size int
}
type Page struct {
	Items []Order `json:"items"`
	Page  int     `json:"pageNumber"`
	Size  int     `json:"pageSize"`
	Total int     `json:"totalCount"`
}
type Claim struct {
	ReferralCode      string
	Coupon            *discount.Use
	Key, Owner, Value string
	BasketVersion     int64
}
type Store interface {
	InsertOrders(context.Context, []PendingOrder) ([]string, error)
	ArchiveOrder(context.Context, string) error
	FindOrder(context.Context, string) (*Order, error)
	ListOrders(context.Context, Filter) (Page, error)
	CheckoutOrderID(context.Context, string) (string, error)
	PreviousOrder(context.Context, Claim) (string, error)
	InsertOrder(context.Context, Order, Claim, bool) (string, error)
	ChangeOrders(context.Context, []string, func(*Order), bool) error
}
type Customers interface {
	BasketProfile(context.Context, string) (string, []string, error)
	ResolveOrderCustomer(context.Context, map[string]string, []string) (string, error)
}
type Service struct {
	Store     Store
	Products  catalog.Reader
	Customers Customers
}
type Fault struct {
	Status       int
	Code, Detail string
}

func (f *Fault) Error() string   { return f.Code }
func bad(code, msg string) error { return &Fault{400, code, msg} }
func Missing(id string, update bool) error {
	if update {
		return &Fault{404, "not_found", fmt.Sprintf("سفارش با شناسه '%s' یافت نشد", id)}
	}
	return &Fault{404, "OrderNotFound", fmt.Sprintf("Order '%s' not found.", id)}
}
func (s Service) Update(ctx context.Context, id string, p Patch) error {
	return s.Store.ChangeOrders(ctx, []string{id}, func(o *Order) {
		if p.AddressID != nil && *p.AddressID != "" {
			o.AddressID = p.AddressID
		}
		if p.DeliveryMethod != nil {
			o.Delivery = p.DeliveryMethod
		}
		if p.PaymentMethod != nil {
			o.Payment = p.PaymentMethod
		}
		if p.Status != nil {
			o.Status = *p.Status
		}
		if p.TotalAmount != nil {
			o.Net = *p.TotalAmount
		}
	}, true)
}
func (s Service) Close(ctx context.Context, ids []string, closed bool) error {
	if len(ids) == 0 {
		return bad("EmptyOrderIds", "At least one order ID must be provided.")
	}
	return s.Store.ChangeOrders(ctx, ids, func(o *Order) { o.Closed = closed }, false)
}

func blank(v *string) bool { return v == nil || strings.TrimSpace(*v) == "" }
func (s Service) Create(ctx context.Context, r Request, phone string) (string, error) {
	var claim Claim
	if r.BasketID != nil {
		claim = Claim{Key: "api:" + r.BasketID.String(), Owner: r.CustomerID}
	}
	return s.create(ctx, r, phone, claim, false)
}
func (s Service) create(ctx context.Context, r Request, phone string, claim Claim, reserve bool) (string, error) {
	if claim.Key != "" {
		if id, e := s.Store.PreviousOrder(ctx, claim); e != nil || id != "" {
			return id, e
		}
	}
	if len(r.Items) == 0 {
		return "", bad("EmptyOrder", "Order must have at least one item.")
	}
	if !reserve {
		for _, l := range r.Items {
			if l.ProductCode != nil && blank(l.ProductCode) {
				return "", bad("InvalidProductCode", "ProductCode must not be empty.")
			}
		}
		snap, e := s.Products.Snapshot(ctx)
		if e != nil {
			return "", &Fault{502, "CatalogProductVerificationUnavailable", "Catalog product verification is unavailable; the order was not created."}
		}
		codes := make(map[string]catalog.ItemDTO)
		for _, v := range snap.Items {
			codes[strings.ToLower(v.Code)] = v
		}
		for i := range r.Items {
			l := &r.Items[i]
			code := l.ItemID
			if l.ProductCode != nil {
				code = strings.TrimSpace(*l.ProductCode)
			}
			product, found := codes[strings.ToLower(code)]
			if l.ProductCode != nil {
				if !found {
					return "", bad("ProductCodeNotFound", "The supplied ProductCode does not match a Catalog product.")
				}
				if !product.IsActive {
					return "", bad("ProductCodeInactive", "The supplied ProductCode refers to an inactive Catalog product.")
				}
				if product.Id == "" {
					return "", &Fault{502, "CatalogProductResolutionInvalid", "Catalog returned an incomplete product mapping; the order was not created."}
				}
			}
			if found && product.IsActive && product.Id != "" {
				l.ItemID = product.Id
			}
		}
	}
	if strings.TrimSpace(r.CustomerID) == "" {
		if strings.TrimSpace(r.CustomerPhone) == "" {
			r.CustomerPhone = phone
		}
		if strings.TrimSpace(r.CustomerPhone) == "" && strings.TrimSpace(r.CustomerEmail) == "" {
			return "", bad("InvalidCustomerIdentity", "Customer phone or email is required when CustomerId is missing.")
		}
		if strings.TrimSpace(r.CustomerFirstName) == "" {
			r.CustomerFirstName = "Guest"
		}
		id, e := s.Customers.ResolveOrderCustomer(ctx, map[string]string{"firstName": r.CustomerFirstName, "lastName": r.CustomerLastName, "phoneNumber": r.CustomerPhone, "email": r.CustomerEmail, "nationalId": r.CustomerNationalID, "code": r.CustomerCode, "address": r.BillingAddress, "city": r.BillingCity, "province": r.BillingState, "postalCode": r.BillingPostcode}, r.CustomerLookupFields)
		if e != nil {
			return "", e
		}
		if strings.TrimSpace(id) == "" {
			return "", bad("InvalidCustomerId", "CustomerId could not be resolved for order creation.")
		}
		r.CustomerID = id
	}
	return s.persist(ctx, r, claim, reserve)
}
func (s Service) persist(ctx context.Context, r Request, claim Claim, reserve bool) (string, error) {
	r.Items = append([]Line(nil), r.Items...)
	now := time.Now().UTC()
	if blank(r.Description) {
		r.Description = r.Notes
	}
	o := Order{ReferralCode: claim.ReferralCode, ID: uuid.NewString(), Date: now, Expires: now.AddDate(0, 0, 30), Status: 2, CustomerID: r.CustomerID, AddressID: r.AddressID, SaleTypeID: r.SaleTypeID, CurrencyID: r.CurrencyID, Delivery: r.DeliveryMethod, Payment: r.PaymentMethod, Price: r.TotalAmount, Net: r.TotalAmount, Description: r.Description, Items: r.Items}
	if claim.Coupon != nil {
		if err := o.applyCoupon(*claim.Coupon); err != nil {
			return "", err
		}
	}
	for i := range o.Items {
		l := &o.Items[i]
		l.ID = uuid.NewString()
		l.ProductCode = nil
		l.ItemTitle = nil
		if blank(l.StockID) {
			l.StockID = r.StockID
		}
		if l.Tax != nil {
			o.Tax.Decimal = o.Tax.Add(l.Tax.Decimal)
		}
		if l.Duty != nil {
			o.Duty.Decimal = o.Duty.Add(l.Duty.Decimal)
		}
		if l.Addition != nil {
			o.Addition.Decimal = o.Addition.Add(l.Addition.Decimal)
		}
	}
	return s.Store.InsertOrder(ctx, o, claim, reserve)
}
func (s Service) Wallet(ctx context.Context, q TopUp) (string, error) {
	if q.TopUpIntentID == uuid.Nil {
		return "", bad("InvalidTopUpIntentId", "TopUpIntentId is required.")
	}
	if q.Amount.LessThan(quantity.Num(1000).Decimal) {
		return "", bad("AmountTooSmall", "Amount must be at least 1000 Rials.")
	}
	if q.Amount.GreaterThan(quantity.Num(500000000000).Decimal) {
		return "", bad("AmountTooLarge", "Amount cannot exceed 500000000000 Rials.")
	}
	a := Amount{Decimal: q.Amount.Round(0)}
	claim := Claim{Key: "wallet:" + q.TopUpIntentID.String(), Owner: q.UserID, Value: a.String()}
	if id, e := s.Store.PreviousOrder(ctx, claim); e != nil || id != "" {
		return id, e
	}
	if strings.TrimSpace(q.PhoneNumber) == "" {
		return "", bad("PhoneNumberRequired", "PhoneNumber is required for wallet top-up order creation.")
	}
	id, _, e := s.Customers.BasketProfile(ctx, q.PhoneNumber)
	if e != nil {
		return "", e
	}
	if id == "" {
		return "", bad("InvalidCustomerId", "CustomerId could not be resolved for wallet top-up.")
	}
	snap, e := s.Products.Snapshot(ctx)
	if e != nil {
		return "", e
	}
	d := snap.Defaults()
	if blank(d.DefaultWalletTopUpItemId) || blank(d.DefaultStockId) || blank(d.DefaultCurrencyId) || blank(d.DefaultSaleTypeId) {
		return "", bad("WalletTopUpCatalogDefaultsMissing", "Catalog defaults for wallet top-up could not be resolved.")
	}
	online := 1
	zero := quantity.Num(0)
	return s.persist(ctx, Request{CustomerID: id, CurrencyID: d.DefaultCurrencyId, SaleTypeID: d.DefaultSaleTypeId, PaymentMethod: &online, TotalAmount: a, Items: []Line{{ItemID: *d.DefaultWalletTopUpItemId, StockID: d.DefaultStockId, SaleTypeID: d.DefaultSaleTypeId, Quantity: quantity.Num(1), Fee: a, Price: a, Net: a, Tax: &zero, Duty: &zero, Addition: &zero}}}, claim, false)
}

// PendingOrder keeps the validated document and its idempotency claim together.
type PendingOrder struct {
	Order Order
	Claim Claim
}
type batchReader struct{ data catalog.Snapshot }

func (r batchReader) Snapshot(context.Context) (catalog.Snapshot, error) { return r.data, nil }

type batchStore struct {
	Store
	rows []PendingOrder
}

func (b *batchStore) InsertOrder(_ context.Context, o Order, c Claim, _ bool) (string, error) {
	b.rows = append(b.rows, PendingOrder{o, c})
	return o.ID, nil
}
func (s Service) CreateBatch(ctx context.Context, requests []Request, phone string) ([]string, error) {
	if len(requests) == 0 || len(requests) > 50 {
		return nil, bad("InvalidBatch", "Expected 1 to 50 orders.")
	}
	// Apply exactly the single-order rules before the short write transaction.
	snap, err := s.Products.Snapshot(ctx)
	if err != nil {
		return nil, &Fault{502, "CatalogProductVerificationUnavailable", "Catalog product verification is unavailable."}
	}
	s.Products = batchReader{data: snap}
	pending := &batchStore{Store: s.Store}
	s.Store = pending
	ids := make([]string, len(requests))
	positions := []int{}
	for i, r := range requests {
		if strings.TrimSpace(r.CustomerID) == "" {
			return nil, bad("InvalidCustomerId", "Batch orders require a customer ID.")
		}
		n := len(pending.rows)
		id, e := s.Create(ctx, r, phone)
		if e != nil {
			return nil, e
		}
		ids[i] = id
		if n != len(pending.rows) {
			positions = append(positions, i)
		}
	}
	if len(positions) > 0 {
		stored, e := pending.Store.InsertOrders(ctx, pending.rows)
		if e != nil {
			return nil, e
		}
		for i, index := range positions {
			ids[index] = stored[i]
		}
	}
	return ids, nil
}
