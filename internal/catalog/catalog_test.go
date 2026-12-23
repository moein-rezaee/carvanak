package catalog

import "testing"

func TestCheckout(t *testing.T) {
	v := Item{Price: 10, Stock: 3}
	if !v.Available(true, true, "1", "IRR", 3, 3) || v.Available(true, true, "1", "IRR", 4, 3) || v.Available(true, true, "", "IRR", 2, 3) || v.Available(true, true, "1", "", 1, 3) || v.Available(true, true, "1", "IRR", 1, 4) {
		t.Fatal("checkout boundary")
	}
}
