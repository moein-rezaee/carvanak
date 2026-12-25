package bridge

import (
	"carvanak/internal/invoice"
	"carvanak/internal/order"
	"context"
)

type Orders struct{ order.Service }

// InvoiceSource exports a snapshot of the amounts captured by the order.
// Never substitute an order number for an invoice number.
func (s Orders) InvoiceSource(ctx context.Context, id string) (*invoice.Document, error) {
	o, e := s.Store.FindOrder(ctx, id)
	if e != nil || o == nil {
		return nil, e
	}
	d := invoice.Document{Order: &o.ID, Customer: o.CustomerID, Currency: o.CurrencyID, Sale: o.SaleTypeID, Address: o.AddressID, Price: &o.Price, Tax: &o.Tax, Duty: &o.Duty, Discount: &o.Discount, Addition: &o.Addition, Net: &o.Net, Items: []invoice.Line{}}
	for _, l := range o.Items {
		d.Items = append(d.Items, invoice.Line{ItemID: l.ItemID, Tracing: l.TracingID, Stock: l.StockID, Quantity: l.Quantity, Secondary: l.Secondary, Fee: l.Fee, Price: l.Price, Discount: l.Discount, Tax: l.Tax, Duty: l.Duty, Addition: l.Addition, Net: l.Net})
	}
	return &d, nil
}
