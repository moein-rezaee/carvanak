package sqlite

import (
	"carvanak/internal/customer"
	"context"
	"database/sql"
	"encoding/json"
	"fmt"
	"path/filepath"
	"testing"
)

type countedSQL struct {
	*sql.Tx
	calls int
}

func (c *countedSQL) QueryContext(ctx context.Context, s string, args ...any) (*sql.Rows, error) {
	c.calls++
	return c.Tx.QueryContext(ctx, s, args...)
}
func (c *countedSQL) QueryRowContext(ctx context.Context, s string, args ...any) *sql.Row {
	c.calls++
	return c.Tx.QueryRowContext(ctx, s, args...)
}

type referenceStore struct{ DB }
type fallback struct{ customer.Repository }

func (s referenceStore) CustomerTransaction(ctx context.Context, f func(customer.Repository) error) error {
	return s.DB.CustomerTransaction(ctx, func(r customer.Repository) error { return f(fallback{r}) })
}
func TestCustomerPageParityAndQueryBudget(t *testing.T) {
	db, err := Open(filepath.Join(t.TempDir(), "shop.db"))
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	ctx := t.Context()
	check := func(e error) {
		t.Helper()
		if e != nil {
			t.Fatal(e)
		}
	}
	check(db.CustomerTransaction(ctx, func(r customer.Repository) error {
		for i := 0; i < 1200; i++ {
			id := fmt.Sprint(i)
			check(r.Save("Customer", customer.Row{"id": id, "customerType": 1 + i%2, "firstName": []string{" ؤ ", "آوا", "Éva", "%_"}[i%4], "code": i, "phoneNumber": "998" + id, "categoryId": "abc"}))
			for j := 0; j < 2; j++ {
				check(r.Save("Phone", customer.Row{"id": fmt.Sprint(i, "-", j), "customerId": id, "number": fmt.Sprintf("0912%06d%d", i, j), "isPrimary": j == 0}))
			}
			check(r.Save("Address", customer.Row{"id": id, "customerId": id, "cityId": "c", "isMain": true}))
		}
		for k, v := range map[string]customer.Row{"City": {"id": "c", "provinceId": "p"}, "Province": {"id": "p", "countryId": "x"}, "Country": {"id": "x"}, "CustomerCategory": {"id": "abc"}} {
			check(r.Save(k, v))
		}
		return nil
	}))
	for _, q := range []customer.Request{
		{Kind: "Customer", Page: 1, Size: 10, IncludePhone: true, Filters: map[string]string{"search": "09120000011", "customerType": "2"}},
		{Kind: "Customer", Page: 1, Size: 10, Filters: map[string]string{"search": "%_"}},
		{Kind: "Customer", Page: 2, Size: 100, Sort: "firstName", Desc: true, Filters: map[string]string{"phone": "0912"}},
		{Kind: "Customer", Page: 1, Size: 20, Exact: true, Filters: map[string]string{"phone": "09120000011"}},
		{Kind: "LegalCustomer", Page: 1, Size: 10, Filters: map[string]string{"firstName": "%_"}},
		{Kind: "RealCustomer", Page: 1, Size: 12, Sort: "code", Filters: map[string]string{"firstName": "éva"}},
		{Kind: "Customer", Page: 10000, Size: 100}, {Kind: "Address", Page: 3, Size: 5}, {Kind: "Phone", Page: 1, Size: 7},
	} {
		q.Action = "Paged"
		run := func(s customer.Store) string {
			x, e := (customer.Service{Store: s}).Execute(ctx, q)
			check(e)
			b, e := json.Marshal(x)
			check(e)
			return string(b)
		}
		if run(db) != run(referenceStore{db}) {
			t.Fatalf("page parity: %+v", q)
		}
	}
	for _, size := range []int{1, 20, 100} {
		tx, e := db.Begin()
		check(e)
		counter := &countedSQL{Tx: tx}
		page, e := (pageReader{ctx, counter}).ReadPage(customer.Request{Kind: "Customer", Filters: map[string]string{"phone": "0912"}, Page: 1, Size: size})
		check(e)
		check(tx.Rollback())
		t.Logf("1200 customers, 2400 phones, size %d: %d queries", size, counter.calls)
		if counter.calls != 8 || page.Total != 1200 || len(page.Related["Phone"]) != 2*size {
			t.Fatal("query budget or row count")
		}
	}
}
