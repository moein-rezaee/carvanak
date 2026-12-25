package catalog

import "github.com/shopspring/decimal"

// AdjustStock preserves fractional quantities already reserved by checkout.
func AdjustStock(current Number, delta int64) (Number, error) {
	n := current.Add(decimal.NewFromInt(delta))
	if n.IsNegative() || n.GreaterThan(decimal.NewFromInt(2147483647)) {
		return Number{}, Invalid
	}
	return Number{Decimal: n}, nil
}
func ValidNativePrice(price int64) bool { return price > 0 && price <= 9007199254740991 }
