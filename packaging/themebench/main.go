package main

import (
	"bytes"
	"crypto/sha256"
	"fmt"
	"io"
	"os"
	"runtime"
	"strings"
	"sync"
	"time"
)

type data = map[string]any
type renderFunc func(io.Writer, data) error
type page struct {
	name, src string
	values    data
}

// Expand the same markup into the two native template syntaxes before timing.
func fixture(name string, n int) page {
	var items []data
	for j := 0; j < n; j++ {
		items = append(items, data{"Name": fmt.Sprintf("کفش روزمره & مدل %d", j), "URL": fmt.Sprintf("/products/%d", j), "Image": fmt.Sprintf("/media/%d.webp", j), "Price": fmt.Sprintf("%d٬۰۰۰", j+320), "Stock": j%4 != 0})
	}
	body := map[string]string{
		"home":     `<header>کاروانک</header><section><h2>پیشنهاد هفته</h2><img src="/hero.webp" alt="بهار"></section>`,
		"category": `<nav>خانه / کفش</nav><form><input name="search" aria-label="جستجو"></form>`,
		"product":  `<article><img src="/shoe.webp" alt="@Title"><p>@Description</p><strong>@Price تومان</strong><button>افزودن به سبد</button></article><h2>کالاهای مشابه</h2>`,
	}[name]
	src := `<!doctype html><html lang="fa" dir="rtl"><head><title>@Title</title></head><body><main><h1>@Title</h1>` + body + `<section>@loop<article><a href="@URL"><img src="@Image" alt="@Name"><h3>@Name</h3></a>@if<strong>@PriceItem تومان</strong>@else<span>ناموجود</span>@end</article>@done</section></main></body></html>`
	tokens := []string{"@loop", "@if", "@else", "@end", "@done", "@PriceItem", "@Price", "@Title", "@Description", "@Name", "@URL", "@Image"}
	syntax := []string{"{{range .Items}}", "{{if .Stock}}", "{{else}}", "{{end}}", "{{end}}", "{{.Price}}", "{{.Price}}", "{{.Title}}", "{{.Description}}", "{{.Name}}", "{{.URL}}", "{{.Image}}"}
	if engine == "liquid" {
		syntax = []string{"{% for item in Items %}", "{% if item.Stock %}", "{% else %}", "{% endif %}", "{% endfor %}", "{{item.Price}}", "{{Price}}", "{{Title}}", "{{Description}}", "{{item.Name}}", "{{item.URL}}", "{{item.Image}}"}
	}
	for i, t := range tokens {
		src = strings.ReplaceAll(src, t, syntax[i])
	}
	return page{name, src, data{"Title": map[string]string{"home": "فروشگاه", "category": "کفش", "product": "کفش روزمره"}[name], "Price": "۴۵۰٬۰۰۰", "Description": "رویه پارچه‌ای & زیره نرم", "Items": items}}
}
func check(err error) {
	if err != nil {
		panic(err)
	}
}
func measure(p page, workers int, cold bool) {
	f := compile(p.src)
	var expected bytes.Buffer
	check(f(&expected, p.values))
	hash := sha256.Sum256(expected.Bytes())
	runtime.GC()
	var before, after runtime.MemStats
	runtime.ReadMemStats(&before)
	start := time.Now()
	deadline := start.Add(400 * time.Millisecond)
	var wg sync.WaitGroup
	counts := make([]int, workers)
	for i := range workers {
		wg.Go(func() {
			var b bytes.Buffer
			for time.Now().Before(deadline) {
				fn := f
				if cold {
					fn = compile(p.src)
				}
				b.Reset()
				check(fn(&b, p.values))
				if !bytes.Equal(b.Bytes(), expected.Bytes()) {
					panic("output changed")
				}
				counts[i]++
			}
		})
	}
	wg.Wait()
	elapsed := time.Since(start)
	runtime.ReadMemStats(&after)
	var total int
	for _, c := range counts {
		total += c
	}
	if total == 0 {
		panic("no samples")
	}
	fmt.Printf("%s,%s,%t,%d,%d,%.3f,%d,%d,%d,%x\n", engine, p.name, cold, workers, total, float64(elapsed.Nanoseconds())/1e3/float64(total), (after.TotalAlloc-before.TotalAlloc)/uint64(total), (after.Mallocs-before.Mallocs)/uint64(total), expected.Len(), hash)
}
func main() {
	fmt.Fprintf(os.Stderr, "%s %s/%s %s procs=%d\n", runtime.Version(), runtime.GOOS, runtime.GOARCH, engine, runtime.GOMAXPROCS(0))
	for _, p := range []page{fixture("home", 12), fixture("category", 48), fixture("product", 4)} {
		measure(p, 1, true)
		measure(p, 1, false)
		measure(p, 16, false)
	}
	status, err := os.ReadFile("/proc/self/status")
	check(err)
	for _, line := range strings.Split(string(status), "\n") {
		if strings.HasPrefix(line, "VmHWM:") {
			fmt.Fprintln(os.Stderr, engine, line)
		}
	}
}
