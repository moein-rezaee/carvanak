package catalog

import (
	"context"
	"io/fs"
	"net/url"
	"path"
	"slices"
	"strings"
	"sync"
	"time"
)

// ImageSource returns keys relative to a single product's folder.
type ImageSource interface {
	List(context.Context, string) ([]string, error)
}
type mediaEntry struct {
	urls  []ProductMediaDTO
	until time.Time
	ready chan struct{}
}
type MediaResolver struct {
	source  ImageSource
	mu      sync.Mutex
	entries map[string]*mediaEntry
	sweep   time.Time
}

func NewMedia(s ImageSource) *MediaResolver {
	return &MediaResolver{source: s, entries: make(map[string]*mediaEntry)}
}
func ImageKey(key string) bool {
	if !fs.ValidPath(key) || strings.Contains(key, "\\") {
		return false
	}
	switch strings.ToLower(path.Ext(key)) {
	case ".jpg", ".jpeg", ".png", ".webp":
		return true
	}
	return false
}
func (m *MediaResolver) Resolve(ctx context.Context, code string) []ProductMediaDTO {
	code = strings.TrimSpace(code)
	if m == nil || m.source == nil || code == "." || !fs.ValidPath(code) || strings.ContainsAny(code, "/\\") || ctx.Err() != nil {
		return nil
	}
	m.mu.Lock()
	now := time.Now()
	if !now.Before(m.sweep) {
		for k, v := range m.entries {
			if v.ready == nil && !now.Before(v.until) {
				delete(m.entries, k)
			}
		}
		m.sweep = now.Add(time.Hour)
	}
	old := m.entries[code]
	if old != nil && (old.ready != nil || time.Now().Before(old.until)) {
		ready := old.ready
		m.mu.Unlock()
		if ready != nil {
			select {
			case <-ready:
			case <-ctx.Done():
				return nil
			}
		}
		return slices.Clone(old.urls)
	}
	e := &mediaEntry{ready: make(chan struct{})}
	m.entries[code] = e
	m.mu.Unlock()
	keys, err := m.source.List(ctx, code)
	if err == nil && ctx.Err() == nil {
		seen := map[string]bool{}
		for _, k := range keys {
			key := strings.ToLower(k)
			if !ImageKey(k) || seen[key] {
				continue
			}
			seen[key] = true
			e.urls = append(e.urls, ProductMediaDTO{Url: k})
		}
		slices.SortFunc(e.urls, func(a, b ProductMediaDTO) int { return compare(a.Url, b.Url) })
		for i, v := range e.urls {
			parts := strings.Split(code+"/"+v.Url, "/")
			for j := range parts {
				parts[j] = url.PathEscape(parts[j])
			}
			e.urls[i].Url = "/media/product/" + strings.Join(parts, "/") + "?media-v=2"
		}
	}
	m.mu.Lock()
	if err != nil || ctx.Err() != nil {
		delete(m.entries, code)
	} else {
		e.until = time.Now().Add(24 * time.Hour)
	}
	close(e.ready)
	e.ready = nil
	m.mu.Unlock()
	return slices.Clone(e.urls)
}

// Fill only receives the requested page. Details merge, cards prefer existing images.
func (m *MediaResolver) Fill(ctx context.Context, a []ProductDTO, merge bool) {
	if m == nil {
		return
	}
	groups := map[string][]int{}
	for i, p := range a {
		if !blank(p.Code) && (merge || len(p.Media) == 0) {
			key := strings.ToLower(strings.TrimSpace(p.Code))
			groups[key] = append(groups[key], i)
		}
	}
	var wg sync.WaitGroup
	jobs := make(chan []int)
	for range min(8, len(groups)) {
		wg.Go(func() {
			for indexes := range jobs {
				c, cancel := context.WithTimeout(ctx, 4*time.Second)
				urls := m.Resolve(c, a[indexes[0]].Code)
				cancel()
				for _, i := range indexes {
					for _, v := range urls {
						if !slices.ContainsFunc(a[i].Media, func(u ProductMediaDTO) bool { return same(strings.TrimSpace(u.Url), v.Url) }) {
							a[i].Media = append(a[i].Media, v)
						}
					}
				}
			}
		})
	}
	for _, indexes := range groups {
		jobs <- indexes
	}
	close(jobs)
	wg.Wait()
}

type MediaPageReader interface {
	MediaCodes(context.Context, int) ([]string, error)
}

func (m *MediaResolver) WarmPage(ctx context.Context, r MediaPageReader, offset int) (int, error) {
	if m == nil {
		return 0, nil
	}
	codes, err := r.MediaCodes(ctx, offset)
	if err != nil {
		return offset, err
	}
	if len(codes) == 0 {
		return 0, nil
	}
	seen := map[string]bool{}
	for _, code := range codes {
		if ctx.Err() != nil {
			return offset, ctx.Err()
		}
		key := strings.ToLower(strings.TrimSpace(code))
		if !seen[key] {
			seen[key] = true
			m.Resolve(ctx, code)
		}
	}
	return offset + 20, nil
}
