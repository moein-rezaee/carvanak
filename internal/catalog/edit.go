package catalog

import (
	"context"
	"github.com/google/uuid"
	"strings"
	"unicode/utf16"
)

// VariantEdit is the native shop command. It never replaces a legacy Item/Price command.
type VariantEdit struct {
	Revision                                                   int64
	Code                                                       string
	Barcode                                                    *string
	IsActive, IsSellable                                       bool
	Stock                                                      int64
	Price                                                      int64
	TaxRate, DutyRate, Weight, Volume, ConsumerFee, UnitsRatio *Number
	PrimaryUnitId, SecondaryUnitId                             *string
	Media                                                      []string
}
type Editor interface {
	UpdateVariant(context.Context, string, VariantEdit) error
}

func (s Service) Edit(ctx context.Context, id string, v VariantEdit) error {
	v.Code = strings.TrimSpace(v.Code)
	if uuid.Validate(id) != nil || v.Revision < 1 || blank(v.Code) || len(utf16.Encode([]rune(v.Code))) > 128 || v.Barcode != nil && len(utf16.Encode([]rune(*v.Barcode))) > 128 || v.Stock < 0 || v.Stock > 2147483647 || v.Price <= 0 || v.Price > 9007199254740991 {
		return Invalid
	}
	if v.UnitsRatio != nil && !v.UnitsRatio.IsPositive() {
		return Invalid
	}
	for _, n := range []*Number{v.Weight, v.Volume, v.ConsumerFee, v.TaxRate, v.DutyRate} {
		if n != nil && n.IsNegative() {
			return Invalid
		}
	}
	for _, n := range []*Number{v.TaxRate, v.DutyRate} {
		if n != nil && n.GreaterThan(Num(100).Decimal) {
			return Invalid
		}
	}
	if len(v.Media) > 32 {
		return Invalid
	}
	for _, u := range v.Media {
		if len(u) > 2048 || !strings.HasPrefix(u, "/media/") || strings.ContainsAny(u, "\\?#") || strings.Contains(u, "..") {
			return Invalid
		}
	}
	return s.Store.UpdateVariant(ctx, id, v)
}
