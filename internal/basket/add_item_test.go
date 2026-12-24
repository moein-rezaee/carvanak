package basket

import (
	"github.com/google/uuid"
	"github.com/shopspring/decimal"
	"slices"
	"testing"
)

func TestValidateAddItem(t *testing.T) {
	validID := uuid.UUID{1}
	for _, tt := range []struct {
		name, user string
		id         uuid.UUID
		quantity   string
		want       []string
	}{
		{"positive", "u1", validID, "1", nil},
		{"zero removal", "u1", validID, "0", nil},
		{"fraction", "u1", validID, "0.01", nil},
		{"blank", "", validID, "1", []string{"UserId"}},
		{"whitespace", " \t\n", validID, "1", []string{"UserId"}},
		{"zero item", "u1", uuid.Nil, "1", []string{"ItemId"}},
		{"negative", "u1", validID, "-0.01", []string{"Quantity"}},
		{"user and quantity", " ", validID, "-1", []string{"UserId", "Quantity"}},
		{"all invalid in order", "", uuid.Nil, "-1", []string{"UserId", "ItemId", "Quantity"}},
	} {
		t.Run(tt.name, func(t *testing.T) {
			got := ValidateAddItem(tt.user, tt.id, decimal.RequireFromString(tt.quantity))
			if (got == nil) != (tt.want == nil) || !slices.Equal(got, tt.want) {
				t.Fatalf("got %#v, want %#v", got, tt.want)
			}
		})
	}
}
