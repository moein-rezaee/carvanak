package invoice

import (
	"carvanak/internal/shared/quantity"
	"context"
	"fmt"
	"strings"
	"time"

	"carvanak/internal/catalog"
	"github.com/google/uuid"
)

type Amount = quantity.Number
type Line struct {
	ID        string  `json:"id"`
	ItemID    string  `json:"itemId"`
	Title     *string `json:"itemTitle"`
	Tracing   *string `json:"tracingId"`
	Stock     *string `json:"stockId"`
	Quantity  Amount  `json:"quantity"`
	Secondary *Amount `json:"secondaryQuantity"`
	Fee       Amount  `json:"fee"`
	Price     Amount  `json:"price"`
	Discount  Amount  `json:"discount"`
	Tax       *Amount `json:"tax"`
	Duty      *Amount `json:"duty"`
	Addition  *Amount `json:"addition"`
	Net       Amount  `json:"netPrice"`
}
type Document struct {
	ID        string    `json:"id"`
	Number    *int32    `json:"number"`
	Date      *WallDate `json:"date"`
	Quotation *string   `json:"quotationId"`
	Order     *string   `json:"orderId"`
	Customer  string    `json:"customerId"`
	Currency  *string   `json:"currencyId"`
	Rate      *Amount   `json:"rate"`
	Sale      *string   `json:"saleTypeId"`
	Address   *string   `json:"addressId"`
	Price     *Amount   `json:"price"`
	Tax       *Amount   `json:"tax"`
	Duty      *Amount   `json:"duty"`
	Discount  *Amount   `json:"discount"`
	Addition  *Amount   `json:"addition"`
	Net       *Amount   `json:"netPrice"`
	Paid      bool      `json:"isPaid"`
	Status    int       `json:"statusCode"`
	Items     []Line    `json:"items"`
}
type Filter struct {
	Customer, Order string
	Paid            *bool
	From, To        *time.Time
	Page, Size      int
}
type Page[T any] struct {
	Items []T `json:"items"`
	Page  int `json:"pageNumber"`
	Size  int `json:"pageSize"`
	Total int `json:"totalCount"`
}
type Store interface {
	Issuance
	Receipts
	InvoiceForSource(context.Context, string) (*Document, error)
	FindInvoice(context.Context, string) (*Document, error)
	ListInvoices(context.Context, Filter) (Page[Document], error)
	InsertInvoices(context.Context, []Document) ([]Document, error)
	SettleInvoice(context.Context, string, string, string, Amount) error
}
type Orders interface {
	InvoiceSource(context.Context, string) (*Document, error)
}
type Customers interface {
	BasketProfile(context.Context, string) (string, []string, error)
}
type Service struct {
	Store     Store
	Orders    Orders
	Customers Customers
	Products  catalog.Reader
}
type Fault struct {
	Status       int
	Code, Detail string
}

func (f *Fault) Error() string { return f.Detail }
func empty(v *string) bool     { return v == nil || strings.TrimSpace(*v) == "" }
func prepare(d *Document) {
	d.ID = uuid.NewString()
	if d.Date == nil {
		now := time.Now().UTC()
		d.Date = new(WallDate(now))
	}
	d.Paid = false
	d.Status = 0
	for i := range d.Items {
		d.Items[i].ID = uuid.NewString()
		d.Items[i].Title = nil
	}
}
func (s Service) Create(ctx context.Context, docs []Document, batch bool) ([]Document, error) {
	var issues []string
	if len(docs) == 0 {
		issues = append(issues, "Invoices: At least one invoice is required.")
	}
	for i := range docs {
		d := &docs[i]
		prefix := ""
		if batch {
			prefix = fmt.Sprintf("Invoices[%d].", i)
		}
		add := func(key, msg string) { issues = append(issues, prefix+key+": "+msg) }
		if strings.TrimSpace(d.Customer) == "" {
			add("CustomerId", "CustomerId is required.")
		}
		if empty(d.Currency) {
			add("CurrencyId", "CurrencyId is required.")
		}
		if empty(d.Sale) {
			add("SaleTypeId", "SaleTypeId is required.")
		}
		check := func(path, name string, a Amount) {
			if a.IsNegative() {
				add(path+name, name+" must be greater than or equal to zero.")
			}
		}
		if d.Price == nil {
			d.Price = new(Amount)
		}
		if d.Discount == nil {
			d.Discount = new(Amount)
		}
		if d.Net == nil {
			d.Net = new(Amount)
		}
		check("", "Price", *d.Price)
		check("", "Discount", *d.Discount)
		check("", "NetPrice", *d.Net)
		if len(d.Items) == 0 {
			add("Items", "At least one item is required.")
		}
		for j, l := range d.Items {
			path := fmt.Sprintf("Items[%d].", j)
			if strings.TrimSpace(l.ItemID) == "" {
				add(path+"ItemId", "ItemId is required.")
			}
			if !l.Quantity.IsPositive() {
				add(path+"Quantity", "Quantity must be greater than zero.")
			}
			check(path, "Fee", l.Fee)
			check(path, "Price", l.Price)
			check(path, "Discount", l.Discount)
			check(path, "NetPrice", l.Net)
		}
		d.Order = nil
		d.Quotation = nil
		d.Number = nil
		d.Date = nil
		d.Rate = nil
		prepare(d)
	}
	if len(issues) > 0 {
		return nil, &Fault{400, "validation_error", strings.Join(issues, " | ")}
	}
	return s.Store.InsertInvoices(ctx, docs)
}
func (s Service) FromOrder(ctx context.Context, id string, quotation bool) (Document, error) {
	return s.issue(ctx, id, quotation, "")
}
func (s Service) issue(ctx context.Context, id string, quotation bool, existingID string) (Document, error) {
	var zero Document
	if strings.TrimSpace(id) == "" {
		msg := "OrderId: Order ID is required."
		if quotation {
			msg = "QuotationId: Quotation ID is required."
		}
		return zero, &Fault{400, "validation_error", msg}
	}
	old, err := s.Store.InvoiceForSource(ctx, id)
	if err != nil {
		return zero, err
	}
	if old != nil {
		return *old, nil
	}
	d, e := s.Orders.InvoiceSource(ctx, id)
	if e != nil {
		return zero, e
	}
	if d == nil {
		if quotation {
			return zero, &Fault{404, "not_found", fmt.Sprintf("Quotation '%s' not found.", id)}
		}
		return zero, &Fault{404, "not_found", fmt.Sprintf("سفارش با شناسه '%s' یافت نشد", id)}
	}
	if quotation {
		if len(d.Items) == 0 {
			return zero, &Fault{400, "QuotationItemsRequired", "Quotation must contain at least one item."}
		}
		d.Quotation = d.Order
		d.Order = nil
	}
	values, e := s.Store.InvoiceValues(ctx, id)
	if e != nil {
		return zero, e
	}
	if values != nil {
		values.apply(d)
	}
	prepare(d)
	if existingID != "" {
		d.ID = existingID
	}
	rows, e := s.Store.InsertInvoices(ctx, []Document{*d})
	if e != nil {
		return zero, e
	}
	return rows[0], nil
}
func (s Service) CustomerID(ctx context.Context, subject string) (string, error) {
	if strings.TrimSpace(subject) == "" {
		return "", nil
	}
	id, _, e := s.Customers.BasketProfile(ctx, subject)
	return id, e
}
