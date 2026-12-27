package catalog

import (
	"fmt"
	"github.com/google/uuid"
	"golang.org/x/text/collate"
	"golang.org/x/text/language"
	"slices"
	"strings"
)

type RequestLine struct {
	ItemId       string
	UnitId       *string
	SaleTypeId   string
	RequestedQty int32
	Quantity     Number
}
type ResultLine struct {
	ItemId       string  `json:"itemId"`
	StockId      *string `json:"stockId"`
	RequestedQty int32   `json:"requestedQty"`
	AvailableQty int64   `json:"availableQty"`
	UnitPrice    Number  `json:"unitPrice"`
	TaxRate      Number  `json:"taxRate"`
	TaxAmount    Number  `json:"taxAmount"`
	TotalPrice   Number  `json:"totalPrice"`
	IsAvailable  bool    `json:"isAvailable"`
	CurrencyId   *string `json:"currencyId"`
}
type CheckoutResult struct {
	IsValid bool         `json:"isValid"`
	Items   []ResultLine `json:"items"`
	Errors  []string     `json:"errors"`
}

func text(p *string) string {
	if p == nil {
		return ""
	}
	return *p
}
func unitID(u *UnitDTO) *string {
	if u == nil {
		return nil
	}
	return &u.Id
}
func (s Snapshot) sellable(id string) *ItemDTO {
	for i := range s.Items {
		v := &s.Items[i]
		if same(v.Id, id) && v.IsActive && v.IsSellable {
			return v
		}
	}
	return nil
}
func (s Snapshot) Availability(q RequestLine) StockAvailabilityDTO {
	out := StockAvailabilityDTO{ItemId: q.ItemId, UnitId: q.UnitId, Quantity: q.Quantity}
	v := s.sellable(q.ItemId)
	if v == nil || blank(q.ItemId) {
		return out
	}
	qty := v.TotalInventory
	if u := text(q.UnitId); !blank(u) && v.PrimaryUnit != nil && !same(u, v.PrimaryUnit.Id) {
		if v.SecondaryUnit == nil || !same(u, v.SecondaryUnit.Id) || v.UnitsRatio == nil || !v.UnitsRatio.IsPositive() {
			return out
		}
		qty = Number{Decimal: qty.Mul(v.UnitsRatio.Decimal)}
	}
	out.AvailableQuantity = &qty
	out.Available = qty.Cmp(q.Quantity.Decimal) >= 0
	return out
}
func (s Snapshot) Resolve(q RequestLine) ResolvedPriceDTO {
	result := ResolvedPriceDTO{ItemId: q.ItemId, SaleTypeId: q.SaleTypeId, UnitId: q.UnitId}
	prices := s.FilterPrices(q.ItemId, q.SaleTypeId, true)
	for _, p := range prices[:min(1000, len(prices))] {
		if !blank(text(q.UnitId)) && text(unitID(p.Unit)) != text(q.UnitId) {
			continue
		}
		result.ItemId = p.Item.Id
		result.SaleTypeId = p.SaleType.Id
		result.UnitId = unitID(p.Unit)
		result.Fee = &p.Fee
		result.Found = true
		if p.Currency != nil {
			result.CurrencyId = &p.Currency.Id
		}
		break
	}
	return result
}
func (s Snapshot) FilterPrices(item, sale string, desc bool) []PriceDTO {
	a := []PriceDTO{}
	for _, p := range s.Prices {
		if !blank(item) && (p.Item == nil || !same(p.Item.Id, item)) {
			continue
		}
		if !blank(sale) && (p.SaleType == nil || !same(p.SaleType.Id, sale)) {
			continue
		}
		a = append(a, p)
	}
	slices.SortStableFunc(a, func(x, y PriceDTO) int {
		n := x.Fee.Cmp(y.Fee.Decimal)
		if desc {
			return -n
		}
		return n
	})
	return a
}
func (s Snapshot) Checkout(lines []RequestLine) (CheckoutResult, error) {
	res := CheckoutResult{true, []ResultLine{}, []string{}}
	if len(lines) == 0 {
		return res, fmt.Errorf("Items list cannot be empty.")
	}
	var stock *StockDTO
	for i := range s.Stocks {
		v := &s.Stocks[i]
		if v.IsActive && (stock == nil || v.Code < stock.Code) {
			stock = v
		}
	}
	if stock == nil || blank(stock.Id) {
		res.IsValid = false
		res.Errors = append(res.Errors, "No active stock found for checkout.")
	}
	for _, q := range lines {
		id, err := uuid.Parse(q.ItemId)
		if err != nil || id == uuid.Nil {
			return res, fmt.Errorf("Item ID is required.")
		}
		if q.RequestedQty <= 0 {
			return res, fmt.Errorf("Requested quantity must be greater than 0.")
		}
		r := ResultLine{ItemId: id.String(), RequestedQty: q.RequestedQty}
		if stock != nil {
			r.StockId = &stock.Id
		}
		if v := s.sellable(r.ItemId); v != nil {
			r.AvailableQty = max(0, v.TotalInventory.IntPart())
			if v.TaxRate != nil {
				r.TaxRate = *v.TaxRate
			}
			// Unlike Resolve, checkout matches the unit case-insensitively before selecting the highest price.
			for _, p := range s.FilterPrices(v.Id, q.SaleTypeId, true) {
				if p.SaleType == nil || !same(p.SaleType.Id, q.SaleTypeId) {
					continue
				}
				if !blank(text(q.UnitId)) && !same(text(unitID(p.Unit)), text(q.UnitId)) {
					continue
				}
				r.UnitPrice = p.Fee
				if p.Currency != nil {
					r.CurrencyId = &p.Currency.Id
				}
				break
			}
			base := r.UnitPrice.Mul(Num(int64(q.RequestedQty)).Decimal)
			r.TaxAmount = Number{Decimal: base.Mul(r.TaxRate.Decimal)}
			r.TotalPrice = Number{Decimal: base.Add(r.TaxAmount.Decimal)}
			r.IsAvailable = !blank(text(r.StockId)) && r.AvailableQty >= int64(q.RequestedQty) && Num(r.AvailableQty).Cmp(s.MinimumStock.Decimal) >= 0 && r.UnitPrice.IsPositive() && !blank(text(r.CurrencyId))
		}
		if !r.IsAvailable {
			res.IsValid = false
			res.Errors = append(res.Errors, fmt.Sprintf("Item %s: requested %d, available %d", r.ItemId, r.RequestedQty, r.AvailableQty))
		}
		res.Items = append(res.Items, r)
	}
	return res, nil
}
func (s Snapshot) Defaults() (d DefaultsDTO) {
	for _, v := range s.Currencies {
		if v.IsMain {
			d.DefaultCurrencyId = &v.Id
			break
		}
	}
	for _, v := range s.SaleTypes {
		if v.IsAvailable {
			d.DefaultSaleTypeId = &v.Id
			break
		}
	}
	for _, v := range s.Stocks {
		if v.IsActive {
			d.DefaultStockId = &v.Id
			break
		}
	}
	items := s.FilterItems("", "", "", "title", false)
	for _, v := range items[:min(len(items), 50)] {
		if d.DefaultWalletTopUpItemId == nil || v.Type == 2 {
			d.DefaultWalletTopUpItemId = &v.Id
		}
		if v.Type == 2 {
			break
		}
	}
	return
}
func (s Snapshot) FilterItems(title, code, barcode, sort string, desc bool) []ItemDTO {
	return s.ListItems(title, code, barcode, sort, desc, false)
}
func (s Snapshot) ListItems(title, code, barcode, sort string, desc, includeInactive bool) []ItemDTO {
	a := []ItemDTO{}
	for _, v := range s.Items {
		if !includeInactive && (!v.IsActive || !v.IsSellable) || !blank(title) && !strings.Contains(strings.ToLower(v.Title), strings.ToLower(title)) || !blank(code) && !same(v.Code, code) || !blank(barcode) && !same(text(v.Barcode), barcode) {
			continue
		}
		a = append(a, v)
	}
	key := func(v ItemDTO) string {
		switch sort {
		case "code":
			return v.Code
		case "barcode":
			return text(v.Barcode)
		}
		return v.Title
	}
	// ItemRepository uses culture-aware OrderBy. Product sorting has
	// separate ordinal rules. Collators are local to each request.
	order := collate.New(language.Und)
	slices.SortStableFunc(a, func(x, y ItemDTO) int {
		n := 0
		switch {
		case sort == "barcode" && x.Barcode == nil && y.Barcode != nil:
			n = -1
		case sort == "barcode" && x.Barcode != nil && y.Barcode == nil:
			n = 1
		default:
			n = order.CompareString(key(x), key(y))
		}
		if desc {
			return -n
		}
		return n
	})
	return a
}
func (s Snapshot) Validate(id string) ItemValidationDTO {
	r := ItemValidationDTO{ItemId: &id}
	key := strings.TrimSpace(id)
	if key == "" {
		return r
	}
	v := s.sellable(key)
	if v == nil {
		matches := s.FilterItems(key, "", "", "title", false)
		if len(matches) > 0 {
			v = &matches[0]
		}
	}
	if v != nil {
		r.Exists = true
		r.Title = &v.Title
	}
	return r
}
