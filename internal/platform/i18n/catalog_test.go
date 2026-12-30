package i18n

import (
	"testing"
	"testing/fstest"
)

func TestSiteNegotiation(t *testing.T) {
	files := fstest.MapFS{}
	for _, name := range []string{"fa", "en", "fr"} {
		files["messages/"+name+".json"] = &fstest.MapFile{Data: []byte(`{"hello":"` + name + ` {name}","files.count.one":"one {count}","files.count.other":"other {count}"}`)}
	}
	c, err := Load(files, "messages", "fa")
	if err != nil {
		t.Fatal(err)
	}
	for _, tc := range []struct{ header, site, want string }{
		{"fr-CA;q=0.6,en-GB;q=0.9", "fa", "en"}, {"fr;q=0,en;q=0.2", "fa", "en"}, {"fr-CA", "fa", "fr"}, {"zzzz", "en", "en"}, {"ja", "fa", "fa"}, {"", "fr", "fr"}, {"fa-IR", "en", "fa"},
	} {
		t.Run(tc.header, func(t *testing.T) {
			t.Parallel()
			l := c.Resolve(tc.header, tc.site, []string{"fa", "en", "fr"})
			got, e := l.Format("hello", map[string]string{"name": "{name}"})
			if e != nil || got != tc.want+" {name}" {
				t.Fatalf("%s %v", got, e)
			}
			if c.Resolve(tc.header, "fa", []string{"fa"}).Tag.String() != "fa" {
				t.Fatal("disabled language leaked")
			}
		})
	}
	en := c.Resolve("en", "fa", []string{"en", "fa"})
	for n, want := range map[int]string{1: "one 1", 2: "other 2"} {
		if got, e := en.Count("files.count", n); e != nil || got != want {
			t.Fatal(got, e)
		}
	}
	if _, err := en.Format("hello", nil); err == nil {
		t.Fatal("missing argument")
	}
}

func TestRejectInvalidCatalog(t *testing.T) {
	for _, bad := range []string{`{}`, `{"x":"1","x":"2"}`, `{"x":"{missing}"}`, `{"x":"{id}"}{}`, `{"x":""}`, `{"x":"{"}`} {
		_, err := Load(fstest.MapFS{"m/fa.json": {Data: []byte(`{"x":"{id}"}`)}, "m/en.json": {Data: []byte(bad)}}, "m", "fa")
		if err == nil {
			t.Fatal(bad)
		}
	}
}

func TestInvalidPlural(t *testing.T) {
	_, err := Load(fstest.MapFS{"m/fa.json": {Data: []byte(`{"files.count.one":"{count}"}`)}}, "m", "fa")
	if err == nil {
		t.Fatal("missing plural fallback")
	}
}
