package web

import (
	"carvanak/internal/catalog"
	"carvanak/internal/customer"
	"carvanak/internal/invoice"
	"carvanak/internal/payment"
	"carvanak/internal/platform/bridge"
	"carvanak/internal/platform/sqlite"
	"context"
	"errors"
	"fmt"
	"github.com/google/uuid"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

type interruptedReceipt struct {
	payment.Documents
	store   payment.Store
	checked bool
}

func (x *interruptedReceipt) Receipt(ctx context.Context, p payment.Record) (string, error) {
	saved, err := x.store.FindPayment(ctx, p.ID)
	x.checked = err == nil && saved != nil && saved.Invoice != nil && p.Invoice != nil && *saved.Invoice == *p.Invoice && saved.Receipt == nil
	return "", errors.New("interrupted")
}

func TestWalletMarketFlow(t *testing.T) {
	for _, provider := range []payment.Provider{payment.Sep, payment.IranTarakonesh} {
		t.Run(fmt.Sprint(provider), func(t *testing.T) {
			ctx := t.Context()
			d, orders := orderFixture(t)
			bank := &recordingBank{}
			stop := &interruptedReceipt{Documents: d, store: d}
			billing := invoice.Service{Store: d, Orders: bridge.Orders{Service: orders}, Customers: orders.Customers, Products: d}
			s := &payment.Service{Store: d, Orders: bridge.Orders{Service: orders}, TopUps: bridge.Orders{Service: orders}, Billing: billing, Documents: stop, WalletEnabled: true, Gateways: map[payment.Provider]payment.Gateway{provider: bank}}
			intent := uuid.NewString()
			h := testPaymentAPI(s).Wrap(http.NotFoundHandler(), d, func(*http.Request) (CustomerIdentity, bool) {
				return CustomerIdentity{Subject: "owner", VerifiedPhone: testPhone, Scopes: []string{"payment.self"}}, true
			})
			start := func(amount int, want int) {
				t.Helper()
				r := httptest.NewRequest("POST", "/v1/api/Payment/WalletTopUps", strings.NewReader(fmt.Sprintf(`{"confirmed":true,"provider":%d,"amount":%d,"topUpIntentId":"%s","orderId":"ignored","invoiceId":"ignored","customerId":"ignored"}`, provider, amount, intent)))
				r.Header.Set("Content-Type", "application/json")
				w := httptest.NewRecorder()
				h.ServeHTTP(w, r)
				if w.Code != want {
					t.Fatalf("%d %s", w.Code, w.Body.String())
				}
			}
			start(12000, 200)
			start(12000, 409)
			start(12001, 409)
			p, e := d.PaymentByToken(ctx, provider, "token-1")
			if e != nil || p == nil || p.Order == nil || p.Invoice != nil || p.Receipt != nil || bank.starts.Load() != 1 {
				t.Fatal(p, e)
			}
			o, e := d.FindOrder(ctx, *p.Order)
			if e != nil || o == nil || o.CustomerID != "customer" || o.Net.String() != "12000" || len(o.Items) != 1 || o.Closed {
				t.Fatal(o, e)
			}
			if _, e = s.Verify(ctx, p.ID, "owner", "ref", provider); e != nil {
				t.Fatal(e)
			}
			if provider == payment.Sep {
				if e = s.Recover(ctx); e != nil {
					t.Fatal(e)
				}
			}
			mid, e := d.FindPayment(ctx, p.ID)
			if e != nil || !stop.checked || mid.Done || mid.Invoice == nil || mid.Receipt != nil {
				t.Fatal(mid, e)
			}
			doc, e := d.FindInvoice(ctx, *mid.Invoice)
			if e != nil || doc == nil || doc.Paid || doc.Order == nil || *doc.Order != o.ID {
				t.Fatal(doc, e)
			}
			var path string
			if e = d.QueryRow("SELECT file FROM pragma_database_list WHERE name='main'").Scan(&path); e != nil {
				t.Fatal(e)
			}
			if e = d.Close(); e != nil {
				t.Fatal(e)
			}
			d, e = sqlite.Open(path)
			if e != nil {
				t.Fatal(e)
			}
			defer d.Close()
			orders.Store, orders.Products, orders.Customers = d, d, customer.Service{Store: d}
			billing = invoice.Service{Store: d, Orders: bridge.Orders{Service: orders}, Customers: orders.Customers, Products: d}
			resumed := payment.Service{Store: d, Documents: d, Orders: bridge.Orders{Service: orders}, TopUps: bridge.Orders{Service: orders}, Billing: billing}
			for range 2 {
				if e = resumed.Recover(ctx); e != nil {
					t.Fatal(e)
				}
			}
			end, e := d.FindPayment(ctx, p.ID)
			if e != nil || !end.Done || end.Receipt == nil || *end.Invoice != doc.ID || bank.checks.Load() != 1 {
				t.Fatal(end, e)
			}
			doc, e = d.FindInvoice(ctx, doc.ID)
			if e != nil || !doc.Paid || doc.Net.String() != "12000" {
				t.Fatal(doc, e)
			}
			var count int
			if e = d.QueryRow("SELECT count(*) FROM invoice_receipts WHERE invoice_id=? AND id=?", doc.ID, *end.Receipt).Scan(&count); e != nil || count != 1 {
				t.Fatal(count, e)
			}
			closed, e := d.FindOrder(ctx, o.ID)
			if e != nil || !closed.Closed || closed.Status != 3 {
				t.Fatal(closed, e)
			}
			resumed.WalletEnabled = true
			resumed.Gateways = s.Gateways
			key := uuid.MustParse(intent)
			_, e = resumed.Start(ctx, "owner", testPhone, payment.Start{Confirmed: true, Amount: p.Amount, Provider: provider, TopUpIntentID: &key}, true)
			if e == nil || e.Error() != "OrderNotPayable" {
				t.Fatal(e)
			}
		})
	}
}

func TestWalletDeclineAndRetry(t *testing.T) {
	ctx := t.Context()
	d, orders := orderFixture(t)
	bank := &recordingBank{failure: errors.New("declined")}
	s := payment.Service{Store: d, Orders: bridge.Orders{Service: orders}, TopUps: bridge.Orders{Service: orders}, Documents: d, Billing: invoice.Service{Store: d, Orders: bridge.Orders{Service: orders}}, WalletEnabled: true, Gateways: map[payment.Provider]payment.Gateway{payment.Sep: bank}}
	id := uuid.New()
	q := payment.Start{Provider: payment.Sep, Amount: catalog.Num(1000), Confirmed: true, TopUpIntentID: &id}
	a, e := s.Start(ctx, "owner", testPhone, q, true)
	if e != nil {
		t.Fatal(e)
	}
	r, e := s.Verify(ctx, a.ID, "owner", "declined", payment.Sep)
	if e != nil || r.Status != payment.Failed || r.Order == nil || r.Invoice != nil || r.Receipt != nil {
		t.Fatal(r, e)
	}
	o, e := d.FindOrder(ctx, *r.Order)
	if e != nil || o.Status != 4 || o.Closed {
		t.Fatal(o, e)
	}
	b, e := s.Start(ctx, "owner", testPhone, q, true)
	if e != nil {
		t.Fatal(e)
	}
	p, e := d.FindPayment(ctx, b.ID)
	if e != nil || *p.Order != o.ID {
		t.Fatal(p, e)
	}
}

func TestWalletConcurrentStarts(t *testing.T) {
	ctx := t.Context()
	d, orders := orderFixture(t)
	bank := &recordingBank{}
	s := payment.Service{Store: d, Orders: bridge.Orders{Service: orders}, TopUps: bridge.Orders{Service: orders}, Documents: d, Billing: invoice.Service{Store: d, Orders: bridge.Orders{Service: orders}}, WalletEnabled: true, Gateways: map[payment.Provider]payment.Gateway{payment.Sep: bank}}
	id := uuid.New()
	q := payment.Start{Provider: payment.Sep, Amount: catalog.Num(500000000000), Confirmed: true, TopUpIntentID: &id}
	results := make(chan error, 12)
	for range cap(results) {
		go func() { _, e := s.Start(ctx, "owner", testPhone, q, true); results <- e }()
	}
	successes := 0
	for range cap(results) {
		e := <-results
		if e == nil {
			successes++
		} else if e.Error() != "PaymentAlreadyInProgress" {
			t.Fatal(e)
		}
	}
	var n int
	if e := d.QueryRow("SELECT count(*) FROM order_orders").Scan(&n); e != nil || n != 1 || successes != 1 || bank.starts.Load() != 1 {
		t.Fatal(e, n, successes, bank.starts.Load())
	}
	if _, e := s.Start(ctx, "another", testPhone, q, true); e == nil || e.Error() != "WalletTopUpIntentConflict" {
		t.Fatal(e)
	}
}
