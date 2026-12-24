package invoice_test

import (
	"carvanak/internal/catalog"
	"carvanak/internal/invoice"
	"carvanak/internal/platform/sqlite"
	"context"
	"encoding/json"
	"github.com/google/uuid"
	"os"
	"path/filepath"
	"reflect"
	"testing"
	"time"
)

type sample struct{ input invoice.Document }

func (s sample) InvoiceSource(_ context.Context, id string) (*invoice.Document, error) {
	d := s.input
	d.Items = append([]invoice.Line(nil), d.Items...)
	d.Order = &id
	return &d, nil
}
func (sample) Snapshot(context.Context) (catalog.Snapshot, error) {
	return catalog.Snapshot{Prices: []catalog.PriceDTO{{Item: &catalog.ItemDTO{Id: "product", Title: "sample"}, Fee: catalog.Num(3000)}}}, nil
}
func TestMarketHandlers(t *testing.T) {
	raw, e := os.ReadFile("testdata/market.json")
	if e != nil {
		t.Fatal(e)
	}
	var cases map[string]json.RawMessage
	if e = json.Unmarshal(raw, &cases); e != nil {
		t.Fatal(e)
	}
	ctx := t.Context()
	d, e := sqlite.Open(filepath.Join(t.TempDir(), "shop.sqlite"))
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	input := func() invoice.Document {
		var doc invoice.Document
		if e := json.Unmarshal(cases["input"], &doc); e != nil {
			t.Fatal(e)
		}
		return doc
	}
	source := sample{input()}
	s := invoice.Service{Store: d, Orders: source, Products: source}
	match := func(name string, v any) {
		t.Helper()
		var got, want any
		b, e := json.Marshal(v)
		if e != nil {
			t.Fatal(e)
		}
		if json.Unmarshal(b, &got) != nil || json.Unmarshal(cases[name], &want) != nil {
			t.Fatal(name)
		}
		var norm func(any, bool)
		norm = func(data any, local bool) {
			switch x := data.(type) {
			case []any:
				for _, row := range x {
					norm(row, local)
				}
			case map[string]any:
				for k, val := range x {
					switch k {
					case "id", "invoiceId":
						if local {
							if _, e := uuid.Parse(val.(string)); e != nil {
								t.Fatal(e)
							}
						}
						x[k] = "generated"
					case "date", "purchasedDate":
						if name != "order" {
							if val == nil {
								t.Fatal(name)
							}
							x[k] = "date"
						}
					default:
						norm(val, local)
					}
				}
			}
		}
		norm(got, true)
		norm(want, false)
		if !reflect.DeepEqual(got, want) {
			t.Fatalf("%s got %v want %v", name, got, want)
		}
	}
	docs, e := s.Create(ctx, []invoice.Document{input()}, false)
	if e != nil {
		t.Fatal(e)
	}
	match("created", docs[0])
	v, e := d.FindInvoice(ctx, docs[0].ID)
	if e != nil {
		t.Fatal(e)
	}
	match("detail", v)
	f := invoice.Filter{Customer: "customer", Page: 1, Size: 20}
	page, e := d.ListInvoices(ctx, f)
	if e != nil {
		t.Fatal(e)
	}
	match("paged", page)
	match("analysis", s.Analysis(ctx, f, 1, time.Now()))
	docs, e = s.Create(ctx, []invoice.Document{input(), input()}, true)
	if e != nil {
		t.Fatal(e)
	}
	match("batch", docs)
	q, e := s.FromOrder(ctx, "quotation", true)
	if e != nil {
		t.Fatal(e)
	}
	match("quotation", q)
	date, _ := time.Parse(time.RFC3339, "2026-01-02T03:04:05+03:30")
	values := invoice.IssueValues{Date: date, Number: 44, Price: catalog.Num(5000), NetPrice: catalog.Num(4975), Discount: catalog.Num(25)}
	if e = values.Rate.UnmarshalJSON([]byte("1.5")); e != nil {
		t.Fatal(e)
	}
	if e = d.SaveInvoiceValues(ctx, "order", values); e != nil {
		t.Fatal(e)
	}
	o, e := s.FromOrder(ctx, "order", false)
	if e != nil {
		t.Fatal(e)
	}
	match("order", o)
	if d.SaveInvoiceValues(ctx, "order", values) == nil {
		t.Fatal("rewrote issued terms")
	}
}
