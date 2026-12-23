package catalog

import (
	"encoding/json"
	"fmt"
	"os"
	"reflect"
	"testing"
)

// Synthetic results emitted by the original QueryHandlerTests helpers at 71716fd.
func TestDotNetReference(t *testing.T) {
	raw, e := os.ReadFile("testdata/reference.json")
	if e != nil {
		t.Fatal(e)
	}
	var a struct {
		Checks []struct {
			Items  []RequestLine
			Result json.RawMessage
		}
		Availability, Resolved []json.RawMessage
	}
	if e = json.Unmarshal(raw, &a); e != nil {
		t.Fatal(e)
	}
	if len(a.Checks) != 80 || len(a.Availability) != 4 || len(a.Resolved) != 4 {
		t.Fatal("incomplete reference")
	}
	compare := func(t *testing.T, expected []byte, out any) {
		t.Helper()
		actual, e := json.Marshal(out)
		if e != nil {
			t.Fatal(e)
		}
		var x, y any
		if json.Unmarshal(expected, &x) != nil || json.Unmarshal(actual, &y) != nil || !reflect.DeepEqual(x, y) {
			t.Fatalf("expected %s got %s", expected, actual)
		}
	}
	s := sample()
	for i, c := range a.Checks {
		t.Run(fmt.Sprintf("checkout-%d", i), func(t *testing.T) {
			res, e := s.Checkout(c.Items)
			if e != nil {
				t.Fatal(e)
			}
			compare(t, c.Result, res)
		})
	}
	for i, raw := range a.Availability {
		t.Run(fmt.Sprintf("stock-%d", i), func(t *testing.T) {
			var q RequestLine
			if e := json.Unmarshal(raw, &q); e != nil {
				t.Fatal(e)
			}
			compare(t, raw, s.Availability(q))
		})
	}
	for i, unit := range []*string{nil, ptr("u1"), ptr("U1"), ptr("missing")} {
		t.Run(fmt.Sprintf("price-%d", i), func(t *testing.T) {
			compare(t, a.Resolved[i], s.Resolve(RequestLine{ItemId: guid1, SaleTypeId: "t1", UnitId: unit}))
		})
	}
}
