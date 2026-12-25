package main

import (
	"bytes"
	"strings"
	"sync"
	"testing"
)

func TestSharedRenderer(t *testing.T) {
	for _, p := range []page{fixture("home", 12), fixture("category", 48), fixture("product", 4)} {
		f := compile(p.src)
		var expected bytes.Buffer
		if err := f(&expected, p.values); err != nil {
			t.Fatal(err)
		}
		if strings.Count(expected.String(), "کفش روزمره &amp; مدل") != 2*len(p.values["Items"].([]data)) {
			t.Fatal("missing or unescaped name")
		}
		var wg sync.WaitGroup
		for range 16 {
			wg.Go(func() {
				var b bytes.Buffer
				if err := f(&b, p.values); err != nil || !bytes.Equal(b.Bytes(), expected.Bytes()) {
					t.Errorf("%s: inconsistent render: %v", p.name, err)
				}
			})
		}
		wg.Wait()
	}
}
