package web

import (
	"carvanak/internal/customer"
	"github.com/google/uuid"
	"testing"
)

func TestDirectoryContactIsNotEnrollment(t *testing.T) {
	ctx := t.Context()
	const phone = "09121234567"
	var previous string
	for range 2 {
		db := customerDB(t)
		subject := uuid.NewString()
		s := customer.Service{Store: db}
		directory, err := s.Execute(ctx, customer.Request{Kind: "RealCustomer", Action: "Create", Input: customer.Row{"firstName": "سارا", "phoneNumber": phone, "profileOrigin": "self"}})
		if err != nil {
			t.Fatal(err)
		}
		if id, _, err := s.BasketProfile(ctx, subject); id != "" || err != nil {
			t.Fatalf("unowned profile %q: %v", id, err)
		}
		signup := func() (any, error) {
			return s.Execute(ctx, customer.Request{Kind: "Me", Action: "RegisterProfile", Subject: subject, Phone: phone, Input: customer.Row{"firstName": "مینا", "categoryId": "untrusted"}})
		}
		self, err := signup()
		if err != nil {
			t.Fatal(err)
		}
		id, _, err := s.BasketProfile(ctx, subject)
		if err != nil || id == "" || id == previous || id == directory.(customer.Row).Text("id") || id != self.(customer.Row).Text("id") {
			t.Fatalf("unexpected binding %q: %v", id, err)
		}
		previous = id
		if _, err := s.Execute(ctx, customer.Request{Kind: "Customer", Action: "ByPhone", ID: phone}); err == nil {
			t.Fatal("ambiguous contact resolved")
		}
		if _, err := signup(); err == nil {
			t.Fatal("duplicate enrollment")
		}
		if err := db.CustomerTransaction(ctx, func(r customer.Repository) error {
			rows, e := r.Find("Customer", "id", id)
			if e != nil {
				return e
			}
			if rows[0].Text("categoryId") != "" {
				t.Fatal("self-assigned business category")
			}
			delete(rows[0], "profileOrigin")
			return r.Save("Customer", rows[0])
		}); err != nil {
			t.Fatal(err)
		}
		if id, _, err := s.BasketProfile(ctx, subject); err == nil || id != "" {
			t.Fatal("unclassified profile resolved")
		}
	}
}
