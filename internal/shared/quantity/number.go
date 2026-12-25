package quantity

import (
	"bytes"
	"errors"
	"github.com/shopspring/decimal"
)

// Number keeps monetary values in base ten and serializes them as JSON numbers.
type Number struct{ decimal.Decimal }

func (n Number) MarshalJSON() ([]byte, error) { return []byte(n.String()), nil }
func (n *Number) UnmarshalJSON(b []byte) error {
	if len(b) > 40 || bytes.ContainsAny(b, "eE") || string(b) == "null" {
		return errors.New("invalid decimal")
	}
	return n.Decimal.UnmarshalJSON(b)
}
func Num(x int64) Number { return Number{decimal.NewFromInt(x)} }
