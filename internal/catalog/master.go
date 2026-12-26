package catalog

import (
	"context"
	"errors"
	"github.com/google/uuid"
	"unicode/utf16"
)

var Missing = errors.New("catalog record not found")
var InUse = errors.New("catalog record in use")

type Master struct {
	Title                         string
	Code, Market, PrecisionCount  int32
	IsMain, IsActive, IsAvailable bool
}
type MasterWriter interface {
	WriteMaster(context.Context, string, string, *Master, bool) error
}

func ChangeMaster(c context.Context, store MasterWriter, kind, id string, value *Master) (string, error) {
	create := id == ""
	if create {
		if value == nil {
			return "", Invalid
		}
		id = uuid.NewString()
	}
	if blank(id) {
		return "", Invalid
	}
	if value != nil {
		if blank(value.Title) || len(utf16.Encode([]rune(value.Title))) > 200 {
			return "", Invalid
		}
		switch kind {
		case "unit":
		case "stock":
			if value.Code < 0 {
				return "", Invalid
			}
		case "currency":
			if value.PrecisionCount < 0 {
				return "", Invalid
			}
		case "saletype":
			if value.Market != 1 && value.Market != 2 {
				return "", Invalid
			}
		default:
			return "", Invalid
		}
	}
	return id, store.WriteMaster(c, kind, id, value, create)
}

// ItemWrite and PriceWrite carry only the fields owned by the catalog API.
type ItemWrite struct {
	ItemDTO
	PrimaryUnitId, SecondaryUnitId *string
}
type PriceWrite struct {
	PriceDTO
	SaleTypeId, ItemId, CurrencyId, UnitId string
}
type ListingWriter interface {
	WriteItem(context.Context, string, *ItemWrite) (string, error)
	WritePrice(context.Context, string, *PriceWrite) (string, error)
}
