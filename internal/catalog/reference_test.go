package catalog

import (
	"context"
	"encoding/json"
	"fmt"
	"github.com/shopspring/decimal"
	"strings"
	"testing"
	"time"
)

const guid1 = "10000000-0000-4000-8000-000000000001"

func ptr[T any](v T) *T { return &v }
func sample() Snapshot {
	i := ItemDTO{Id: guid1, Type: 1, Code: "B-1", Title: "کتاب الف", IsActive: true, IsSellable: true, PrimaryUnit: &UnitDTO{Id: "u1"}, SecondaryUnit: &UnitDTO{Id: "u2"}, UnitsRatio: ptr(Num(12)), TaxRate: ptr(Number{Decimal: decimal.New(1, -1)}), TotalInventory: Num(10)}
	s := Snapshot{Items: []ItemDTO{i}, MinimumStock: Num(5), Stocks: []StockDTO{{Id: "s2", Code: 2, IsActive: true}, {Id: "s1", Code: 1, IsActive: true}, {Id: "off", Code: 0}}}
	for _, fee := range []int64{100, 150, 300} {
		p := PriceDTO{Item: &s.Items[0], SaleType: &SaleTypeDTO{Id: "t1"}, Unit: i.PrimaryUnit, Fee: Num(fee), Currency: &CurrencyDTO{Id: "c1"}}
		if fee == 300 {
			p.Unit = i.SecondaryUnit
		}
		s.Prices = append(s.Prices, p)
	}
	return s
}
func TestCheckoutReference(t *testing.T) {
	s := sample()
	q := RequestLine{ItemId: guid1, SaleTypeId: "T1", UnitId: ptr("U1"), RequestedQty: 2}
	res, e := s.Checkout([]RequestLine{q})
	if e != nil || !res.IsValid {
		t.Fatal(res, e)
	}
	r := res.Items[0]
	if text(r.StockId) != "s1" || text(r.CurrencyId) != "c1" || r.UnitPrice.String() != "150" || r.TaxAmount.String() != "30" || r.TotalPrice.String() != "330" {
		t.Fatal(r)
	}
	raw, _ := json.Marshal(r)
	if !strings.Contains(string(raw), `"taxRate":0.1`) {
		t.Fatal(string(raw))
	}
	for _, test := range []struct {
		name   string
		change func(*Snapshot, *RequestLine)
		valid  bool
	}{
		{"exact", func(s *Snapshot, q *RequestLine) { q.RequestedQty = 10 }, true},
		{"short", func(s *Snapshot, q *RequestLine) { q.RequestedQty = 11 }, false},
		{"threshold", func(s *Snapshot, q *RequestLine) { s.MinimumStock = Num(11) }, false},
		{"inactive", func(s *Snapshot, q *RequestLine) { s.Items[0].IsActive = false }, false},
		{"unsellable", func(s *Snapshot, q *RequestLine) { s.Items[0].IsSellable = false }, false},
		{"no currency", func(s *Snapshot, q *RequestLine) { s.Prices[1].Currency = nil }, false},
		{"zero", func(s *Snapshot, q *RequestLine) { s.Prices = s.Prices[:1]; s.Prices[0].Fee = Num(0) }, false},
		{"wrong sale", func(s *Snapshot, q *RequestLine) { q.SaleTypeId = "other" }, false},
		{"wrong unit", func(s *Snapshot, q *RequestLine) { q.UnitId = ptr("wrong") }, false},
		{"any unit", func(s *Snapshot, q *RequestLine) { q.UnitId = nil }, true},
		{"stock missing", func(s *Snapshot, q *RequestLine) { s.Stocks = nil }, false},
	} {
		t.Run(test.name, func(t *testing.T) {
			v := sample()
			line := q
			test.change(&v, &line)
			got, err := v.Checkout([]RequestLine{line})
			if err != nil || got.IsValid != test.valid || got.Items[0].IsAvailable != test.valid {
				t.Fatal(got, err)
			}
		})
	}
}
func TestBatchUnits(t *testing.T) {
	s := sample()
	for _, tc := range []struct {
		unit string
		qty  int64
		ok   bool
		have string
	}{{"", 5, true, "10"}, {"U1", 11, false, "10"}, {"u2", 100, true, "120"}, {"wrong", 1, false, ""}} {
		a := s.Availability(RequestLine{ItemId: guid1, UnitId: &tc.unit, Quantity: Num(tc.qty)})
		have := ""
		if a.AvailableQuantity != nil {
			have = a.AvailableQuantity.String()
		}
		if a.Available != tc.ok || have != tc.have {
			t.Fatal(a)
		}
	}
	for _, ratio := range []*Number{nil, ptr(Num(0))} {
		s.Items[0].UnitsRatio = ratio
		if s.Availability(RequestLine{ItemId: guid1, UnitId: ptr("u2"), Quantity: Num(1)}).Available {
			t.Fatal("missing ratio")
		}
	}
	q := RequestLine{ItemId: guid1, SaleTypeId: "t1"}
	if s.Resolve(q).Fee.String() != "300" {
		t.Fatal("highest")
	}
	q.UnitId = ptr("u1")
	if s.Resolve(q).Fee.String() != "150" {
		t.Fatal("unit")
	}
	q.UnitId = ptr("U1")
	if s.Resolve(q).Found {
		t.Fatal("case sensitive")
	}
	if !s.Validate(" کتاب ").Exists || !s.Validate(guid1).Exists || s.Validate(" ").Exists {
		t.Fatal("validate")
	}
}
func TestProductsReference(t *testing.T) {
	s := sample()
	base := s.Items[0]
	for i, title := range []string{"کتاب ب", "غیرفعال", "خدمت", "غیرقابل فروش", "مداد"} {
		v := base
		v.Title = title
		v.Id = title
		v.Code = []string{"B-2", "B-3", "S-1", "B-5", "P-1"}[i]
		switch i {
		case 0:
			v.TotalInventory = Num(2)
		case 1:
			v.IsActive = false
		case 2:
			v.Type = 2
		case 3:
			v.IsSellable = false
		}
		s.Items = append(s.Items, v)
	}
	for _, sort := range []string{"title", "code", "pricevalue", "weight", "volume", "taxrate", "dutyrate", "stock"} {
		for _, desc := range []bool{false, true} {
			a := s.Products(Filter{Sort: sort, Desc: desc})
			if len(a) != 3 || a[2].Code != "B-2" {
				t.Fatal(sort, a)
			}
		}
	}
	if len(s.Products(Filter{IncludeInactive: true})) != 4 || len(s.Products(Filter{Category: "کتاب نایاب"})) != 2 || len(s.Products(Filter{Title: "کتاب نایاب"})) != 0 || s.Product("b ۱", true) == nil || s.Product("B-3", true) != nil {
		t.Fatal("visibility")
	}
	if len(s.Products(Filter{Min: ptr(Num(250))})) != 1 || len(s.Products(Filter{Max: ptr(Num(250))})) != 0 {
		t.Fatal("display price")
	}
	if text(s.Defaults().DefaultWalletTopUpItemId) != "خدمت" || text(s.Defaults().DefaultStockId) != "s2" {
		t.Fatal("defaults")
	}
	if !matches("گوشي‌ موبايل ۱۲۳", "موبایل گوشی ١٢٣", true) || !matches("آبی", "ابي", true) {
		t.Fatal("normalization")
	}
	s.Media = map[string][]ProductMediaDTO{"b-1": {{Url: " A "}, {Url: "a"}, {Url: " "}}}
	if len(s.Product("B-1", true).Media) != 1 {
		t.Fatal("merge")
	}
	x := string(s.WithoutImages())
	if strings.Contains(x, "B-1") || strings.Index(x, "B-2") < 0 || strings.Index(x, "P-1") < strings.Index(x, "B-2") {
		t.Fatal(x)
	}
}

type testReader struct {
	calls int
	fail  bool
}

func (r *testReader) Snapshot(ctx context.Context) (Snapshot, error) {
	r.calls++
	if r.fail {
		return Snapshot{}, Invalid
	}
	return sample(), nil
}
func TestFallback(t *testing.T) {
	for _, tc := range []struct {
		liveFail, cacheFail, cancel bool
		expected                    int
		valid                       bool
	}{{false, false, false, 0, true}, {true, false, false, 1, true}, {true, true, false, 1, false}, {true, false, true, 0, false}} {
		live := &testReader{fail: tc.liveFail}
		cache := &testReader{fail: tc.cacheFail}
		ctx, cancel := context.WithCancel(t.Context())
		if tc.cancel {
			cancel()
		}
		res, e := ValidateCheckout(ctx, live, cache, []RequestLine{{ItemId: guid1, SaleTypeId: "t1", RequestedQty: 1}})
		cancel()
		if e != nil || res.IsValid != tc.valid || cache.calls != tc.expected || !tc.valid && len(res.Items) != 0 {
			t.Fatal(tc, res, e)
		}
	}
}

func TestReportLifecycle(t *testing.T) {
	r := NewReports(&testReader{fail: true})
	first, _ := r.Get("", true)
	if first.Status != "pending" {
		t.Fatal(first)
	}
	for i := 0; i < 200; i++ {
		v, ok := r.Get(first.TrackID, false)
		if !ok {
			t.Fatal("missing job")
		}
		if v.Status == "failed" {
			if v.URL != nil || v.Completed == nil || len(v.Content) != 0 {
				t.Fatal(v)
			}
			expired := time.Now().UTC().Add(-3 * time.Hour)
			r.mu.Lock()
			v.Completed = &expired
			r.jobs[v.TrackID] = v
			r.mu.Unlock()
			if _, ok = r.Get(v.TrackID, false); ok {
				t.Fatal("expired job returned")
			}
			return
		}
		time.Sleep(5 * time.Millisecond)
	}
	t.Fatal("job pending")
}
func TestDefaultsAndPriceLimit(t *testing.T) {
	s := sample()
	if d := (Snapshot{}).Defaults(); d.DefaultWalletTopUpItemId != nil || d.DefaultCurrencyId != nil || d.DefaultStockId != nil || d.DefaultSaleTypeId != nil {
		t.Fatal(d)
	}
	s.Items = nil
	for i := 0; i < 51; i++ {
		v := ItemDTO{Id: fmt.Sprintf("%02d", i), Title: fmt.Sprintf("%02d", i), Type: 1, IsActive: true, IsSellable: true}
		if i == 50 {
			v.Type = 2
		}
		s.Items = append(s.Items, v)
	}
	if text(s.Defaults().DefaultWalletTopUpItemId) != "00" {
		t.Fatal("service after position 50")
	}
	s = sample()
	p := s.Prices[2]
	s.Prices = s.Prices[:1]
	for i := 0; i < 1000; i++ {
		s.Prices = append(s.Prices, p)
	}
	q := RequestLine{ItemId: guid1, UnitId: ptr("u1"), SaleTypeId: "t1", RequestedQty: 1}
	if s.Resolve(q).Found {
		t.Fatal("only 1000 highest prices should be searched")
	}
	if v, e := s.Checkout([]RequestLine{q}); e != nil || !v.IsValid {
		t.Fatal("checkout must search all prices")
	}
}
