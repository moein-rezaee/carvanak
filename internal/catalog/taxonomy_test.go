package catalog

import "testing"

func TestTaxonomyRules(t *testing.T) {
	d := Directory{{ID: 1, Kind: "category", Name: "سفر", Revision: 1}, {ID: 2, Kind: "category", Name: "کوه", Parent: 1, Revision: 1}, {ID: 3, Kind: "brand", Name: "کاروانک"}, {ID: 4, Kind: "attribute", Type: "number"}, {ID: 5, Kind: "attribute", Type: "text"}, {ID: 6, Kind: "attribute", Type: "boolean"}}
	tree := d.Tree()
	if len(tree) != 1 || len(tree[0].Children) != 1 || tree[0].Children[0].ID != 2 {
		t.Fatal(tree)
	}
	for _, term := range []Term{
		{Kind: "category", Name: " "}, {Kind: "brand", Name: "a", Parent: 1}, {Kind: "attribute", Name: "a", Type: "choice", Options: []string{"كيش", "کیش"}}, {Kind: "attribute", Name: "a", Type: "choice"}, {Kind: "attribute", Name: "a", Type: "money"}, {Kind: "category", Name: "../../", Image: "/x"}, {Kind: "category", Name: "a", Icon: "x.webp"},
	} {
		if term.Prepare() != Invalid {
			t.Fatal(term)
		}
	}
	if d.Check(Term{Kind: "category", Name: "a", Slug: "a", Parent: 3}) != Invalid {
		t.Fatal("brand as parent")
	}
	for _, c := range []Classification{
		{Brand: 1}, {Primary: 2}, {Categories: []int64{1, 1}, Primary: 1}, {Categories: []int64{1}}, {Categories: []int64{3}, Primary: 3},
		{Values: map[int64]string{4: "1e100"}}, {Values: map[int64]string{5: "  "}}, {Values: map[int64]string{6: "1"}}, {Values: map[int64]string{3: "brand"}},
	} {
		if d.Validate(c) != Invalid {
			t.Fatal(c)
		}
	}
	good := Classification{Brand: 3, Categories: []int64{1, 2}, Primary: 2, Values: map[int64]string{4: "-۰۰۱٫۲۰", 5: "  کتاب ", 6: "false"}}
	if d.Validate(good) != nil || good.Values[4] != "-1.2" || good.Values[5] != "کتاب" {
		t.Fatal(good)
	}
}
func TestTaxonomyMoveDepth(t *testing.T) {
	var d Directory
	for i := int64(1); i <= 32; i++ {
		d = append(d, Term{ID: i, Parent: i - 1, Kind: "category", Revision: 1})
	}
	if d.Check(Term{Kind: "category", Parent: 32, Slug: "overflow"}) != Invalid {
		t.Fatal("unbounded depth")
	}
}
