package catalog

import (
	"context"
	"errors"
	"os"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

type fakeImages struct{ calls atomic.Int32 }

func (f *fakeImages) List(ctx context.Context, code string) ([]string, error) {
	if f.calls.Add(1) == 1 {
		return nil, errors.New("offline")
	}
	return []string{"z.PNG", "A b.jpg", "a B.JPG", "bad.svg", "sub/2.webp", "../x.jpg"}, nil
}
func TestMediaParity(t *testing.T) {
	f := new(fakeImages)
	m := NewMedia(f)
	ctx := t.Context()
	if len(m.Resolve(ctx, " ")) != 0 || len(m.Resolve(ctx, " B-1 ")) != 0 {
		t.Fatal("blank or failed lookup")
	}
	var wg sync.WaitGroup
	for range 20 {
		wg.Go(func() {
			a := m.Resolve(ctx, "B-1")
			if len(a) != 3 || a[0].Url != "/media/product/B-1/A%20b.jpg?media-v=2" || !strings.Contains(a[1].Url, "sub/2.webp") {
				t.Error(a)
			}
		})
	}
	wg.Wait()
	if f.calls.Load() != 2 {
		t.Fatal(f.calls.Load())
	}
	a := []ProductDTO{{Code: "B-1", Media: []ProductMediaDTO{{Url: "/media/product/B-1/Z.png?media-v=2"}}}}
	m.Fill(ctx, a, false)
	if len(a[0].Media) != 1 {
		t.Fatal("list must prefer embedded")
	}
	m.Fill(ctx, a, true)
	if len(a[0].Media) != 3 {
		t.Fatal(a)
	}
	s := sample()
	if strings.Contains(string(s.workbook(ctx, m)), "B-1") {
		t.Fatal("resolved image missing from report lookup")
	}
	r := NewReports(&testReader{})
	now := time.Now()
	r.jobs["abc"] = Report{Completed: &now}
	if _, ok := r.Get(" ABC ", false); !ok {
		t.Fatal("track id")
	}
}
func TestCodeCollisionBeforeVisibility(t *testing.T) {
	s := sample()
	hidden := s.Items[0]
	hidden.Id = "hidden"
	hidden.IsActive = false
	s.Items = append([]ItemDTO{hidden}, s.Items...)
	if s.Product("B-1", true) != nil {
		t.Fatal("skipped hidden first match")
	}
}

func TestWorkbookFromOriginalBuilder(t *testing.T) {
	want, err := os.ReadFile("testdata/without-images.xml")
	if err != nil {
		t.Fatal(err)
	}
	s := sample()
	s.Items[0].Title = `کتاب <الف> & "ب" 'ج'`
	if err = s.Items[0].TotalInventory.UnmarshalJSON([]byte("12.34565")); err != nil {
		t.Fatal(err)
	}
	if got := s.WithoutImages(); string(got) != string(want) {
		t.Fatalf("workbook mismatch\n%s", got)
	}
}
