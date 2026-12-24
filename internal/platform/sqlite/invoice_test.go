package sqlite

import (
	"context"
	"database/sql"
	"path/filepath"
	"sync"
	"testing"
	"time"

	"carvanak/internal/catalog"
	"carvanak/internal/invoice"
	"carvanak/internal/order"
	"carvanak/internal/payment"
	"github.com/google/uuid"
)

func TestInvoiceUpgradeFromDraft(t *testing.T) {
	ctx := t.Context()
	path := filepath.Join(t.TempDir(), "shop.sqlite")
	raw, e := sql.Open("sqlite", path)
	if e != nil {
		t.Fatal(e)
	}
	if _, e = raw.Exec(orderSchema + paymentSchema); e != nil {
		t.Fatal(e)
	}
	old := DB{raw}
	oid := uuid.NewString()
	amount := catalog.Num(5000)
	if _, e = old.InsertOrder(ctx, order.Order{ID: oid, CustomerID: "c", Net: amount, Price: amount, Status: 3, Closed: true, Items: []order.Line{{ItemID: "a", Net: amount, Quantity: catalog.Num(1)}}}, order.Claim{}, false); e != nil {
		t.Fatal(e)
	}
	p := payment.Record{Payment: payment.Payment{ID: uuid.New(), Order: &oid, Amount: amount, User: "u", Status: payment.Succeeded, Provider: 1}, Purpose: payment.Checkout, Reference: oid}
	if e = old.CreatePayment(ctx, &p); e != nil {
		t.Fatal(e)
	}
	receipt, e := old.Receipt(ctx, p)
	if e != nil {
		t.Fatal(e)
	}
	draft, e := old.Invoice(ctx, p)
	if e != nil {
		t.Fatal(e)
	}
	p.Receipt = &receipt
	p.Invoice = &draft
	p.Done = true
	if e = old.SavePayment(ctx, &p); e != nil {
		t.Fatal(e)
	}
	if e = raw.Close(); e != nil {
		t.Fatal(e)
	}
	for range 2 {
		d, e := Open(path)
		if e != nil {
			t.Fatal(e)
		}
		orders := order.Service{Store: d}
		s := payment.Service{Store: d, Orders: orders, Documents: d, Billing: invoice.Service{Store: d, Orders: orders}}
		if e = s.Recover(ctx); e != nil {
			t.Fatal(e)
		}
		doc, e := d.FindInvoice(ctx, draft)
		if e != nil || doc == nil || !doc.Paid || *doc.Order != oid || doc.Net.String() != "5000" {
			t.Fatal(e, doc)
		}
		if id, e := d.ReceiptForQuotation(ctx, oid); e != nil || id != receipt {
			t.Fatal(id, e)
		}
		if e = d.Close(); e != nil {
			t.Fatal(e)
		}
	}
}

type invoiceSource struct{}

func (invoiceSource) InvoiceSource(_ context.Context, id string) (*invoice.Document, error) {
	return &invoice.Document{Order: &id, Customer: "c", Items: []invoice.Line{{ItemID: "x"}}}, nil
}
func TestConcurrentInvoice(t *testing.T) {
	d, e := Open(filepath.Join(t.TempDir(), "invoice.sqlite"))
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	ctx := t.Context()
	s := invoice.Service{Store: d, Orders: invoiceSource{}}
	if e = d.SaveInvoiceValues(ctx, "o", invoice.IssueValues{Date: time.Now(), Number: 2147483647, NetPrice: catalog.Num(2000)}); e != nil {
		t.Fatal(e)
	}
	var wg sync.WaitGroup
	ids := make([]string, 12)
	for i := range ids {
		wg.Go(func() {
			v, e := s.FromOrder(ctx, "o", false)
			if e != nil {
				t.Error(e)
				return
			}
			ids[i] = v.ID
		})
	}
	wg.Wait()
	for _, id := range ids {
		if id == "" || id != ids[0] {
			t.Fatal(ids)
		}
	}
	if e = d.SettleInvoice(ctx, ids[0], "pay", "r", catalog.Num(1999)); e == nil {
		t.Fatal("wrong total")
	}
	if e = d.SettleInvoice(ctx, ids[0], "pay", "r", catalog.Num(2000)); e != nil {
		t.Fatal(e)
	}
	if e = d.SettleInvoice(ctx, ids[0], "other", "r2", catalog.Num(2000)); e == nil {
		t.Fatal("second payment")
	}
	if ok, e := s.OrderPayable(ctx, "o", catalog.Num(2000)); ok || e != nil {
		t.Fatal(ok, e)
	}
}
