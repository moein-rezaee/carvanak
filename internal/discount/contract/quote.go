// Package contract contains only the values exchanged during coupon checkout.
package contract

import (
	"carvanak/internal/shared/quantity"
	"errors"
	"strings"
)

type Amount = quantity.Number

var Conflict = errors.New("coupon_conflict")

func Normalize(code string) string { return strings.ToUpper(strings.TrimSpace(code)) }

type Line struct {
	ItemID string
	Gross  Amount
}
type Input struct {
	Code, Customer string
	Lines          []Line
}
type Quote struct {
	Valid    bool   `json:"valid"`
	Reason   string `json:"reason,omitempty"`
	Subtotal Amount `json:"subtotal"`
	Discount Amount `json:"discountAmount"`
	Net      Amount `json:"totalPrice"`
	ItemID   string `json:"itemId,omitempty"`
}
type Use struct {
	Input Input
	Quote Quote
}
