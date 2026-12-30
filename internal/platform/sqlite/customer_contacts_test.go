package sqlite

import (
	"carvanak/internal/customer"
	"fmt"
	"github.com/google/uuid"
	"path/filepath"
	"testing"
)

func TestCustomerContactDefaults(t *testing.T) {
	db, err := Open(filepath.Join(t.TempDir(), "contacts.db"))
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	ctx := t.Context()
	svc := customer.Service{Store: db}
	run := func(q customer.Request) any {
		t.Helper()
		q.SinglePrimary = true
		out, e := svc.Execute(ctx, q)
		if e != nil {
			t.Fatal(q.Kind, q.Action, e)
		}
		return out
	}
	create := func(name string) string {
		return run(customer.Request{Kind: "RealCustomer", Action: "Create", Input: customer.Row{"firstName": name}}).(customer.Row).Text("id")
	}
	a, b := create("سارا"), create("امین")
	for _, spec := range []struct{ kind, flag string }{{"Phone", "isPrimary"}, {"Address", "isMain"}} {
		t.Run(spec.kind, func(t *testing.T) {
			makeInput := func(owner string, n int, primary bool) customer.Row {
				return customer.Row{"customerId": owner, spec.flag: primary, "number": fmt.Sprintf("091212345%02d", n), "title": "خانه", "address": "خیابان اول", "cityId": uuid.NewString()}
			}
			add := func(owner string, n int, primary bool) string {
				return run(customer.Request{Kind: spec.kind, Action: "Create", Input: makeInput(owner, n, primary)}).(customer.Row).Text("id")
			}
			verify := func(owner, selected string, count int) {
				t.Helper()
				err := db.CustomerTransaction(ctx, func(repo customer.Repository) error {
					rows, e := repo.Find(spec.kind, "customerId", owner)
					if e != nil {
						return e
					}
					if len(rows) != count {
						return fmt.Errorf("got %d, want %d", len(rows), count)
					}
					found := 0
					for _, r := range rows {
						if r[spec.flag] == true {
							found++
							if r.Text("id") != selected {
								return fmt.Errorf("unexpected primary %s", r.Text("id"))
							}
						}
					}
					if found != min(count, 1) {
						return fmt.Errorf("got %d primary records", found)
					}
					return nil
				})
				if err != nil {
					t.Fatal(err)
				}
			}
			other := add(b, 9, false)
			one := add(a, 1, false)
			verify(a, one, 1)
			two := add(a, 2, false)
			verify(a, one, 2)
			three := add(a, 3, true)
			verify(a, three, 3)
			run(customer.Request{Kind: spec.kind, ID: two, Action: "Update", Input: makeInput(a, 2, true)})
			verify(a, two, 3)
			if _, err := svc.Execute(ctx, customer.Request{SinglePrimary: true, Kind: spec.kind, ID: two, Action: "Update", Input: makeInput(b, 2, true)}); err == nil {
				t.Fatal("cross-customer reassignment")
			}
			verify(a, two, 3)
			verify(b, other, 1)
			for i, id := range []string{two, three, one} {
				run(customer.Request{Kind: spec.kind, ID: id, Action: "Delete"})
				verify(a, one, 2-i)
			}
			verify(b, other, 1)
		})
	}
}
