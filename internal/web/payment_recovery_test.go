package web

import (
	"carvanak/internal/platform/bridge"
	"context"
	"errors"
	"fmt"
	"os"
	"os/exec"
	"strings"
	"testing"

	"carvanak/internal/customer"
	"carvanak/internal/invoice"
	"carvanak/internal/order"
	"carvanak/internal/payment"
	"carvanak/internal/platform/sqlite"
)

// Interrupt only the child process after a durable write, before the
// caller can record that step in the payment.
type interruptReceipt struct{ sqlite.DB }

func (d interruptReceipt) Receipt(ctx context.Context, p payment.Record) (string, error) {
	id, err := d.DB.Receipt(ctx, p)
	if err == nil {
		os.Exit(83)
	}
	return id, err
}

type interruptSettlement struct{ invoice.Service }

func (s interruptSettlement) Settle(ctx context.Context, o, i, p, r string, total invoice.Amount) (string, error) {
	id, err := s.Service.Settle(ctx, o, i, p, r, total)
	if err == nil {
		os.Exit(84)
	}
	return id, err
}

func recoveryService(db sqlite.DB) *payment.Service {
	customers := customer.Service{Store: db}
	orders := order.Service{Store: db, Products: db, Customers: customers}
	billing := invoice.Service{Store: db, Orders: bridge.Orders{Service: orders}, Customers: customers, Products: db}
	return &payment.Service{Store: db, Orders: bridge.Orders{Service: orders}, Billing: billing, Documents: db, Default: payment.Sep}
}

func TestPaymentCrashRecovery(t *testing.T) {
	ctx := t.Context()
	if path := os.Getenv("CARVANAK_TEST_PAYMENT_DB"); path != "" {
		db, err := sqlite.Open(path)
		if err != nil {
			t.Fatal(err)
		}
		s := recoveryService(db)
		switch os.Getenv("CARVANAK_TEST_PAYMENT_STEP") {
		case "receipt":
			s.Documents = interruptReceipt{db}
		case "settlement":
			s.Billing = interruptSettlement{s.Billing.(invoice.Service)}
		default:
			t.Fatal("unknown interruption")
		}
		t.Fatal("missing crash point", s.Recover(ctx))
	}
	db, b, form, _ := discountFixture(t)
	s := recoveryService(db)
	bank := &recordingBank{}
	s.Gateways = map[payment.Provider]payment.Gateway{payment.Sep: bank}
	b.Payments = bridge.Payments{Service: s}
	h := basketHandler(b, "owner", "basket.self")
	callBasket(t, h, "POST", selfPath+"/Items", fmt.Sprintf(form, "2"), 200)
	out := callBasket(t, h, "POST", selfPath+"/Checkout", strings.Replace(validCheckout, `"paymentMethod":2`, `"paymentMethod":1`, 1), 200)
	p, err := db.PaymentByToken(ctx, payment.Sep, "token-1")
	if err != nil || p == nil {
		t.Fatal(err)
	}
	if _, err = s.Verify(ctx, p.ID, "", "ref-1", payment.Sep); err != nil || bank.checks.Load() != 1 {
		t.Fatal(err)
	}
	var path string
	if err = db.QueryRow("SELECT file FROM pragma_database_list WHERE name='main'").Scan(&path); err != nil {
		t.Fatal(err)
	}
	if err = db.Close(); err != nil {
		t.Fatal(err)
	}
	for i, step := range []string{"receipt", "settlement"} {
		cmd := exec.CommandContext(ctx, os.Args[0], "-test.run=^TestPaymentCrashRecovery$")
		cmd.Env = append(os.Environ(), "CARVANAK_TEST_PAYMENT_DB="+path, "CARVANAK_TEST_PAYMENT_STEP="+step)
		data, err := cmd.CombinedOutput()
		var exit *exec.ExitError
		if !errors.As(err, &exit) || exit.ExitCode() != 83+i {
			t.Fatalf("%s: %v %s", step, err, data)
		}
	}
	db, err = sqlite.Open(path)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	// No gateway configured after restart. A verified payment must resume locally.
	s = recoveryService(db)
	for range 2 {
		if err = s.Recover(ctx); err != nil {
			t.Fatal(err)
		}
	}
	after, err := db.FindPayment(ctx, p.ID)
	if err != nil || after == nil || !after.Done || after.Status != payment.Succeeded || after.Invoice == nil || after.Receipt == nil {
		t.Fatal(err, after)
	}
	o, err := db.FindOrder(ctx, out["orderId"].(string))
	if err != nil || o == nil || !o.Closed || o.Status != 3 {
		t.Fatal(err, o)
	}
	doc, err := db.FindInvoice(ctx, *after.Invoice)
	if err != nil || doc == nil || !doc.Paid || doc.Order == nil || *doc.Order != out["orderId"] || doc.Net == nil || doc.Net.String() != "300000" {
		t.Fatal(err, doc)
	}
	for _, table := range []string{"payment_documents", "payment_payments", "invoice_invoices", "invoice_receipts", "order_orders"} {
		var count int
		if err = db.QueryRow("SELECT count(*) FROM " + table).Scan(&count); err != nil || count != 1 {
			t.Fatal(table, count, err)
		}
	}
	var check string
	if err = db.QueryRow("PRAGMA integrity_check").Scan(&check); err != nil || check != "ok" {
		t.Fatal(check, err)
	}
}
