package order

import (
	"carvanak/internal/catalog"
	"carvanak/internal/discount"
	"testing"
	"time"
)

func TestDiscountLines(t *testing.T) {
	for _, item := range []string{"", "b"} {
		c := discount.Coupon{Code: "ALL", ItemID: item, Kind: "fixed", Value: catalog.Num(1)}
		in := discount.Input{Code: c.Code, Lines: []discount.Line{{ItemID: "a", Gross: catalog.Num(100)}, {ItemID: "b", Gross: catalog.Num(200)}}}
		q := discount.Evaluate(&c, in, 0, 0, time.Now())
		o := Order{Net: q.Net, Items: []Line{{ItemID: "a", Price: catalog.Num(100), Net: catalog.Num(100)}, {ItemID: "b", Price: catalog.Num(200), Net: catalog.Num(200)}}}
		if e := o.applyCoupon(discount.Use{Input: in, Quote: q}); e != nil {
			t.Fatal(e)
		}
		if !o.Items[0].Net.Add(o.Items[1].Net.Decimal).Equal(o.Net.Decimal) || o.Net.String() != "299" {
			t.Fatal(o)
		}
		if item == "" && o.Items[0].Discount.String() != "0.33" || item == "b" && !o.Items[0].Discount.IsZero() {
			t.Fatal(o)
		}
	}
}
