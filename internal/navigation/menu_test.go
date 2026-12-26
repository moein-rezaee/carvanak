package navigation

import "testing"

func TestMenuVisibilityAndPlacement(t *testing.T) {
	items := []Item{
		{ID: "a", Location: "header", Kind: "group", Title: "g", Published: true},
		{ID: "b", Location: "header", Kind: "link", Parent: "a", Target: "/blog", Published: true},
		{ID: "c", Location: "footer", Kind: "link", Target: "/", Published: true},
		{ID: "d", Location: "header", Kind: "article", Target: "missing", Published: true},
		{ID: "e", Location: "header", Kind: "group", Published: true},
	}
	resolve := func(i Item) (string, []Node) {
		if i.Kind == "link" {
			return i.Target, nil
		}
		return "", nil
	}
	tree := Tree(items, "header", resolve)
	if len(tree) != 1 || len(tree[0].Children) != 1 || tree[0].Children[0].URL != "/blog" {
		t.Fatal(tree)
	}
	items[0].Published = false
	if len(Tree(items, "header", resolve)) != 0 || len(Tree(items, "footer", resolve)) != 1 {
		t.Fatal("hidden parent or wrong placement")
	}
}
func TestMenuLinkRules(t *testing.T) {
	for link, ok := range map[string]bool{"/blog": true, "https://example.org/help": true, "//example.org": false, "javascript:void(0)": false, "http://example.org": false, "/\\example.org": false} {
		v := Item{Location: "mobile", Kind: "link", Title: "help", Target: link}
		if v.valid() != ok {
			t.Error(link)
		}
	}
}
