package liquid

import (
	"carvanak/internal/theme"
	"strings"
	"sync"
	"testing"
)

func TestConcurrentLayouts(t *testing.T) {
	engine := new(Engine)
	var wg sync.WaitGroup
	for i := range 32 {
		wg.Go(func() {
			tag := []string{"aside", "section"}[i%2]
			b := theme.Bundle{Layout: "<" + tag + ">{{ shop_name }}{{ content }}{% if unit == 'IRT' %}{{ title }}{% endif %}</" + tag + ">"}
			pre, post, err := engine.Render(b, theme.View{Name: "<img>", Title: "CARVANAK_SLOT_PLACEHOLDER", Unit: "IRT"})
			if err != nil || !strings.HasPrefix(pre, "<"+tag+">") || strings.Contains(pre, "<img>") || post != "CARVANAK_SLOT_PLACEHOLDER</"+tag+">" {
				t.Error(pre, post, err)
			}
		})
	}
	wg.Wait()
}
