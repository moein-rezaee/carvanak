package referral

import (
	"carvanak/internal/catalog"
	"testing"
)

func TestCommission(t *testing.T) {
	typ := Type{Key: " Partner ", Active: true, Percent: catalog.Num(5)}
	if e := typ.Validate(); e != nil || typ.Key != "partner" {
		t.Fatal(e, typ)
	}
	ref := Member{Owner: "a", Active: true}
	if e := ref.Eligible(typ, "a"); e != Self {
		t.Fatal(e)
	}
	ref.Active = false
	if e := ref.Eligible(typ, "b"); e != Inactive {
		t.Fatal(e)
	}
	ref.Active = true
	a, e := Accrue(ref, typ, Purchase{ID: "i", Customer: "b", Amount: catalog.Num(1001)})
	if e != nil || a.Commission.String() != "50.05" {
		t.Fatal(a, e)
	}
	for range 2 {
		if e = a.Change("settle", "paid-1"); e != nil {
			t.Fatal(e)
		}
	}
	if a.Change("settle", "paid-2") == nil || a.Change("cancel", "") == nil {
		t.Fatal(a)
	}
}

func TestNamespacedMemberCannotReferItself(t *testing.T) {
	m := Member{Owner: "jwt:buyer", Active: true}
	if e := m.Eligible(Type{Active: true}, "buyer"); e != Self {
		t.Fatal(e)
	}
}
