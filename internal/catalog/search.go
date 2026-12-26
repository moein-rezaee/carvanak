package catalog

import (
	"github.com/google/uuid"
	"golang.org/x/text/unicode/norm"
	"slices"
	"strings"
	"unicode"
)

func normalize(s string) string {
	var b strings.Builder
	for _, c := range norm.NFKC.String(s) {
		// The reference iterates UTF-16 chars, dropping surrogate pairs.
		if c > 0xffff {
			continue
		}
		switch c {
		case 'ي', 'ى', 'ئ':
			c = 'ی'
		case 'ك':
			c = 'ک'
		case 'ؤ':
			c = 'و'
		case 'أ', 'إ', 'آ':
			c = 'ا'
		}
		switch {
		case c >= '۰' && c <= '۹':
			c = c - '۰' + '0'
		case c >= '٠' && c <= '٩':
			c = c - '٠' + '0'
		case unicode.IsSpace(c):
			c = ' '
		case unicode.IsLetter(c) || unicode.IsDigit(c):
			if c != 'İ' {
				c = unicode.ToLower(c)
			}
		default:
			continue
		}
		b.WriteRune(c)
	}
	return strings.Join(strings.Fields(b.String()), " ")
}
func compact(s string) string { return strings.ReplaceAll(normalize(s), " ", "") }
func matches(title, q string, all bool) bool {
	if blank(q) {
		return true
	}
	title = normalize(title)
	q = normalize(q)
	if strings.Contains(title, q) || strings.Contains(strings.ReplaceAll(title, " ", ""), strings.ReplaceAll(q, " ", "")) {
		return true
	}
	words := strings.Fields(q)
	initials := len(words) > 1
	for _, v := range words {
		if len([]rune(v)) != 1 {
			initials = false
		}
	}
	all = all || initials
	for _, v := range words {
		if strings.Contains(title, v) != all {
			return !all
		}
	}
	return all
}

type Filter struct {
	Title, Category, Code, Sort string
	Min, Max                    *Number
	Desc, IncludeInactive       bool
	SaleTypes                   []string
}

func guid(s string) *string {
	v, e := uuid.Parse(s)
	if e != nil {
		return nil
	}
	id := v.String()
	return &id
}
func (s Snapshot) Products(f Filter) []ProductDTO {
	prices := map[string][]ProductPriceDTO{}
	for _, p := range s.Prices {
		if p.Item == nil {
			continue
		}
		v := ProductPriceDTO{Value: p.Fee, UnitId: guid(text(unitID(p.Unit)))}
		if p.SaleType != nil {
			v.SaleType = p.SaleType.Title
			v.SaleTypeId = guid(p.SaleType.Id)
		}
		if p.Currency != nil {
			v.Currency = p.Currency.Title
		}
		key := strings.ToLower(p.Item.Id)
		prices[key] = append(prices[key], v)
	}
	out := []ProductDTO{}
	for _, v := range s.Items {
		if v.Type != 1 || !v.IsSellable || !f.IncludeInactive && !v.IsActive || !matches(v.Title, f.Title, true) || !matches(v.Title, f.Category, false) || !blank(f.Code) && (compact(v.Code) == "" || !strings.Contains(compact(v.Code), compact(f.Code))) {
			continue
		}
		pp := prices[strings.ToLower(v.Id)]
		if pp == nil {
			pp = []ProductPriceDTO{}
		}
		slices.SortStableFunc(pp, func(a, b ProductPriceDTO) int { return b.Value.Cmp(a.Value.Decimal) })
		// CatalogDataCache uses the maximum fee for BOTH display price bounds.
		if f.Min != nil && (len(pp) == 0 || pp[0].Value.Cmp(f.Min.Decimal) < 0) || f.Max != nil && (len(pp) == 0 || pp[0].Value.Cmp(f.Max.Decimal) > 0) {
			continue
		}
		if len(f.SaleTypes) > 0 && !slices.ContainsFunc(pp, func(p ProductPriceDTO) bool {
			return p.SaleTypeId != nil && slices.Contains(f.SaleTypes, *p.SaleTypeId)
		}) {
			continue
		}
		p := ProductDTO{Id: v.Id, Code: v.Code, Title: v.Title, IsActive: v.IsActive, Prices: pp, Stock: v.TotalInventory, Weight: v.Weight, Volume: v.Volume, ConsumerFee: v.ConsumerFee, IsTaxExempt: v.IsTaxExempt, TaxRate: v.TaxRate, DutyRate: v.DutyRate, BrokerSellable: v.BrokerSellable, HasStockSourceValue: true, Media: []ProductMediaDTO{}}
		if v.PrimaryUnit != nil {
			p.Unit = v.PrimaryUnit.Title
		}
		seen := map[string]bool{}
		for _, m := range s.Media[strings.ToLower(strings.TrimSpace(v.Code))] {
			u := strings.TrimSpace(m.Url)
			if u != "" && !seen[strings.ToLower(u)] {
				p.Media = append(p.Media, ProductMediaDTO{Url: u})
				seen[strings.ToLower(u)] = true
			}
		}
		out = append(out, p)
	}
	threshold := s.MinimumStock
	if threshold.IsNegative() {
		threshold = Num(0)
	}
	slices.SortStableFunc(out, func(a, b ProductDTO) int {
		low := a.Stock.Cmp(threshold.Decimal) < 0
		if low != (b.Stock.Cmp(threshold.Decimal) < 0) {
			if low {
				return 1
			}
			return -1
		}
		var n int
		switch f.Sort {
		case "title", "":
			n = compare(a.Title, b.Title)
		case "code":
			n = compare(a.Code, b.Code)
			if n == 0 && f.Desc {
				n = a.Stock.Cmp(b.Stock.Decimal)
			}
		default:
			x, y := sortValue(a, f.Sort), sortValue(b, f.Sort)
			if x == nil && y != nil {
				return 1
			}
			if x != nil && y == nil {
				return -1
			}
			if x != nil {
				n = x.Cmp(y.Decimal)
			}
		}
		if n == 0 {
			n = compare(a.Id, b.Id)
		}
		if f.Desc {
			return -n
		}
		return n
	})
	return out
}
func compare(a, b string) int { return strings.Compare(strings.ToUpper(a), strings.ToUpper(b)) }
func sortValue(p ProductDTO, k string) *Number {
	switch k {
	case "weight":
		return p.Weight
	case "volume":
		return p.Volume
	case "taxrate":
		return p.TaxRate
	case "dutyrate":
		return p.DutyRate
	case "stock":
		return &p.Stock
	}
	if len(p.Prices) == 0 {
		return nil
	}
	return &p.Prices[0].Value
}
func (s Snapshot) Product(key string, byCode bool) *ProductDTO {
	if byCode && compact(key) == "" {
		return nil
	}
	normalized := compact(key)
	for i, v := range s.Items {
		if byCode && compact(v.Code) == normalized || !byCode && same(v.Id, key) {
			s.Items = s.Items[i : i+1]
			if a := s.Products(Filter{}); len(a) > 0 {
				return &a[0]
			}
			return nil
		}
	}
	return nil
}

// Storefront groups the legacy per-SKU projection without changing its visibility rules.
func (s Snapshot) Storefront() []Product                 { return s.StorefrontFiltered(Filter{}) }
func (s Snapshot) StorefrontFiltered(f Filter) []Product { return s.group(s.Products(f)) }
func (s Snapshot) Group(id string) []Product {
	var group int64
	for _, i := range s.Items {
		if i.Id == id {
			group = i.GroupID
			break
		}
	}
	s.Items = slices.DeleteFunc(slices.Clone(s.Items), func(i ItemDTO) bool { return i.GroupID != group })
	return s.Storefront()
}
func (s Snapshot) group(products []ProductDTO) []Product {
	groups := map[int64]int{}
	items := map[string]*ItemDTO{}
	for i := range s.Items {
		v := &s.Items[i]
		items[v.Id] = v
	}
	out := []Product{}
	for _, p := range products {
		v := items[p.Id]
		idx, ok := groups[v.GroupID]
		if !ok {
			idx = len(out)
			groups[v.GroupID] = idx
			out = append(out, Product{ID: v.GroupID, BusinessID: v.GroupPublicID, Name: v.GroupName})
		}
		line := Item{Media: p.Media, Code: v.Code, PublicID: v.Id, Color: v.Color, Size: v.Size, Stock: p.Stock.IntPart(), Unavailable: !p.Stock.IsPositive() || p.Stock.LessThan(s.MinimumStock.Decimal) || len(p.Prices) == 0}
		if len(p.Prices) > 0 {
			line.DisplayPrice = &p.Prices[0].Value
			line.Price = line.DisplayPrice.IntPart()
		}
		out[idx].Items = append(out[idx].Items, line)
	}
	return out
}
