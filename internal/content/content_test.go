package content

import (
	"testing"
	"time"
)

func TestWindow(t *testing.T) {
	start := time.Date(2026, 1, 1, 0, 0, 0, 0, time.UTC)
	end := start.Add(time.Hour)
	a := Entry{ID: "a", Kind: "category", Published: true, Start: &start, End: &end}
	b := Entry{ID: "b", Kind: "article", Parent: "a", Published: true}
	for at, want := range map[time.Time]int{start.Add(-time.Nanosecond): 0, start: 2, end.Add(-time.Nanosecond): 2, end: 0} {
		if got := Visible([]Entry{b, a}, at); len(got) != want {
			t.Fatal(at, got)
		}
	}
}
