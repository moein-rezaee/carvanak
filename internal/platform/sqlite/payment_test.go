package sqlite

import (
	"carvanak/internal/catalog"
	"carvanak/internal/payment"
	"github.com/google/uuid"
	"path/filepath"
	"testing"
)

func TestPaymentReopen(t *testing.T) {
	path := filepath.Join(t.TempDir(), "shop.sqlite")
	d, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	ctx := t.Context()
	p := payment.Record{Payment: payment.Payment{ID: uuid.New(), Status: payment.Pending, Amount: catalog.Num(3000), User: "owner", Provider: payment.Sep}, Purpose: payment.Wallet, Reference: uuid.NewString()}
	if e = d.CreatePayment(ctx, &p); e != nil {
		t.Fatal(e)
	}
	other := p
	other.ID = uuid.New()
	if d.CreatePayment(ctx, &other) == nil {
		t.Fatal("duplicate payment")
	}
	stale := p
	p.Status = payment.Succeeded
	if e = d.SavePayment(ctx, &p); e != nil {
		t.Fatal(e)
	}
	if d.SavePayment(ctx, &stale) == nil {
		t.Fatal("stale update")
	}
	id, e := d.Receipt(ctx, p)
	if e != nil {
		t.Fatal(e)
	}
	if e = d.Close(); e != nil {
		t.Fatal(e)
	}
	d, e = Open(path)
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	s := payment.Service{Store: d, Documents: d, WalletEnabled: true}
	for range 2 {
		if e = s.Recover(ctx); e != nil {
			t.Fatal(e)
		}
	}
	got, e := d.FindPayment(ctx, p.ID)
	if e != nil || got == nil || !got.Done || got.Receipt == nil || *got.Receipt != id {
		t.Fatal(got, e)
	}
}
