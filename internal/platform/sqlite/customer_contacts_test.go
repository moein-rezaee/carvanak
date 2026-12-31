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

func TestCustomerContactSnapshot(t *testing.T) {
	type row = customer.Row
	ctx := t.Context()
	open := func() customer.Service {
		db, e := Open(filepath.Join(t.TempDir(), "shop.db"))
		if e != nil {
			t.Fatal(e)
		}
		t.Cleanup(func() { db.Close() })
		return customer.Service{Store: db}
	}
	a, b := open(), open()
	draft := uuid.NewString()
	phone := func(id, n string) row { return row{"id": id, "number": n, "primary": true} }
	change := func(before, after []row) row { return row{"before": before, "after": after} }
	req := customer.Request{Kind: "RealCustomer", Action: "Create", Input: row{"firstName": "سارا", "contacts": row{"phones": change([]row{}, []row{phone(draft, "09121111111")})}}}
	res, e := a.Execute(ctx, req)
	if e != nil {
		t.Fatal(e)
	}
	id := res.(row).Text("id")
	read := customer.Request{Kind: "RealCustomer", Action: "Get", ID: id}
	if foreign, e := b.Execute(ctx, read); e != nil || foreign != nil {
		t.Fatal("cross-shop read", e)
	}
	get := func() row {
		v, e := a.Execute(ctx, read)
		if e != nil {
			t.Fatal(e)
		}
		return v.(row)
	}
	original := get()["phones"].([]row)[0].Text("id")
	if original == draft {
		t.Fatal("external ID became storage key")
	}
	before := []row{phone(original, "09121111111")}
	changes := row{"phones": change(before, []row{phone(original, "09122222222")}), "addresses": change([]row{}, []row{{"id": uuid.NewString(), "address": "تهران", "primary": true, "billing": false}})}
	update := customer.Request{Kind: "RealCustomer", Action: "Update", ID: id, Input: row{"firstName": "مینا", "contacts": changes}}
	if _, e = a.Execute(ctx, update); e == nil {
		t.Fatal("missing billing primary accepted")
	}
	if current := get(); current.Text("firstName") != "سارا" || current["phones"].([]row)[0].Text("number") != "09121111111" || len(current["addresses"].([]row)) != 0 {
		t.Fatal("partial save")
	}
	delete(changes, "addresses")
	if _, e = a.Execute(ctx, update); e != nil {
		t.Fatal(e)
	}
	if _, e = a.Execute(ctx, update); e == nil || e.(customer.Fault).Status != 409 {
		t.Fatal("stale edit", e)
	}
	if v := get()["phones"].([]row)[0]; v.Text("id") != original || v.Text("number") != "09122222222" {
		t.Fatal("lost phone")
	}
}

func TestOperationalPhoneAuthority(t *testing.T) {
	db, err := Open(filepath.Join(t.TempDir(), "phones.db"))
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	svc := customer.Service{Store: db}
	run := func(q customer.Request) customer.Row {
		t.Helper()
		q.SinglePrimary = true
		out, e := svc.Execute(t.Context(), q)
		if e != nil {
			t.Fatal(q.Kind, q.Action, e)
		}
		if out == nil {
			return nil
		}
		return out.(customer.Row)
	}
	create := customer.Request{Kind: "RealCustomer", Action: "Create", Input: customer.Row{"firstName": "سارا", "phoneNumber": "09121111111"}}
	owner := run(create).Text("id")
	check := func(want string) {
		t.Helper()
		rows := run(customer.Request{Kind: "Customer", Action: "Paged", Page: 1, Size: 10, IncludePhone: true})["items"].([]customer.Row)
		if got := rows[0].Text("phoneNumber"); got != want {
			t.Fatalf("got %q want %q", got, want)
		}
	}
	check("09121111111")
	q := customer.Request{Kind: "Phone", Action: "Create", SinglePrimary: true, Input: customer.Row{"customerId": owner, "number": "09122222222", "isPrimary": true}}
	id := run(q).Text("id")
	check("09122222222")
	q.Input["number"] = "+989122222222"
	if _, e := svc.Execute(t.Context(), q); e == nil {
		t.Fatal("duplicate accepted")
	}
	q.ID = id
	q.Action = "Update"
	run(q)
	run(customer.Request{Kind: "Phone", Action: "Delete", ID: id})
	check("09121111111")
	q.Action, q.ID = "Create", ""
	run(q)
	second := run(customer.Request{Kind: "RealCustomer", Action: "Create", Input: customer.Row{"firstName": "آرش"}})
	q.Input["customerId"] = second.Text("id")
	run(q) // A shared contact number must not identify or merge customers.
}
