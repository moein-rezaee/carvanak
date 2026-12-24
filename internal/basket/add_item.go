package basket

import (
	"strings"

	"github.com/google/uuid"
	"github.com/shopspring/decimal"
)

// ValidateAddItem returns invalid command fields in Market validator order.
// A zero quantity requests removal of the line.
func ValidateAddItem(userID string, itemID uuid.UUID, quantity decimal.Decimal) []string {
	var fields []string
	if strings.TrimSpace(userID) == "" {
		fields = append(fields, "UserId")
	}
	if itemID == uuid.Nil {
		fields = append(fields, "ItemId")
	}
	if quantity.Sign() < 0 {
		fields = append(fields, "Quantity")
	}
	return fields
}
