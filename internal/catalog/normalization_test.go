package catalog

import (
	"encoding/json"
	"fmt"
	"os"
	"slices"
	"testing"
)

func TestNormalizationFromReference(t *testing.T) {
	b, e := os.ReadFile("testdata/normalization.json")
	if e != nil {
		t.Fatal(e)
	}
	var cases [][3]string
	if e = json.Unmarshal(b, &cases); e != nil || len(cases) != 24 {
		t.Fatal(e, len(cases))
	}
	for _, v := range cases {
		t.Run(v[0], func(t *testing.T) {
			if normalize(v[0]) != v[1] || compact(v[0]) != v[2] {
				t.Errorf("got %q / %q want %q / %q", normalize(v[0]), compact(v[0]), v[1], v[2])
			}
		})
	}
}

func TestSearchFromReference(t *testing.T) {
	b, e := os.ReadFile("testdata/search.json")
	if e != nil {
		t.Fatal(e)
	}
	var cases []struct {
		Sort, Title string
		Desc        bool
		IDs         []string
	}
	if e = json.Unmarshal(b, &cases); e != nil || len(cases) != 96 {
		t.Fatal(e, len(cases))
	}
	s := Snapshot{MinimumStock: Num(5)}
	add := func(id, code, title string, stock, value int64) {
		i := ItemDTO{Id: id, Code: code, Title: title, Type: 1, IsActive: true, IsSellable: true, TotalInventory: Num(stock)}
		if value > 0 {
			n := Num(value)
			i.Weight = &n
			i.Volume = &n
			i.TaxRate = &n
			i.DutyRate = &n
			s.Prices = append(s.Prices, PriceDTO{Item: &i, Fee: n})
		}
		s.Items = append(s.Items, i)
	}
	add("01", "X-۱", "كتاب آبی", 5, 15)
	add("02", "X-۱", "کتاب آبی", 7, 20)
	add("03", "a", "A", 4, 10)
	add("04", "Z", "Z", 10, 0)
	add("05", "_", "_کالا", 11, 20)
	add("06", "B", "گوشی ۱۲", 5, 15)
	for _, v := range cases {
		t.Run(fmt.Sprintf("%s/%t/%s", v.Sort, v.Desc, v.Title), func(t *testing.T) {
			var got []string
			for _, p := range s.Products(Filter{Sort: v.Sort, Desc: v.Desc, Title: v.Title}) {
				got = append(got, p.Id)
			}
			if !slices.Equal(got, v.IDs) {
				t.Errorf("got %v want %v", got, v.IDs)
			}
		})
	}
}
