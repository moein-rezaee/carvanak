package discount

import (
	"carvanak/internal/catalog"
	"testing"
	"time"
)

func TestRules(t *testing.T) {
	now := time.Now()
	later := now.Add(time.Hour)
	one := 1
	c := Coupon{Code: " abc ", Kind: "percent", Value: catalog.Num(25), Starts: &now, Ends: &later, MaxUses: &one, PerCustomer: &one}
	if e := c.Validate(); e != nil || c.Code != "ABC" {
		t.Fatal(e, c)
	}
	data := Input{Code: c.Code, Customer: "c", Lines: []Line{{ItemID: "a", Gross: catalog.Num(101)}}}
	check := func(at time.Time, total, mine int, want string) {
		t.Helper()
		q := Evaluate(&c, data, total, mine, at)
		if q.Reason != want {
			t.Fatal(q, want)
		}
	}
	check(now.Add(-time.Second), 0, 0, "not_started")
	check(later, 0, 0, "expired")
	check(now, 1, 1, "exhausted")
	check(now, 0, 1, "customer_limit")
	q := Evaluate(&c, data, 0, 0, now)
	if !q.Valid || q.Discount.String() != "25.25" {
		t.Fatal(q)
	}
	c.Disabled = true
	check(later, 1, 1, "disabled")
	c.Disabled = false
	c.ItemID = "b"
	check(now, 0, 0, "product_mismatch")
	c.ItemID = ""
	min := catalog.Num(102)
	c.Minimum = &min
	check(now, 0, 0, "below_minimum")
	c.Minimum = nil
	cap := catalog.Num(20)
	c.Cap = &cap
	if q = Evaluate(&c, data, 0, 0, now); q.Discount.String() != "20" {
		t.Fatal(q)
	}
	c.Kind = "fixed"
	c.Value = catalog.Num(200)
	if q = Evaluate(&c, data, 0, 0, now); !q.Net.IsZero() {
		t.Fatal(q)
	}
	if q = Evaluate(nil, data, 0, 0, now); q.Reason != "unknown_code" || q.Net.String() != "101" {
		t.Fatal(q)
	}
}
