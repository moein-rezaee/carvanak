package localmedia

import (
	"carvanak/internal/catalog"
	"context"
	"errors"
	"io/fs"
	"net/http"
	"os"
	"strings"
)

type Files struct{ Root *os.Root }

func (f Files) List(ctx context.Context, code string) ([]string, error) {
	var keys []string
	dir := "product/" + code
	err := fs.WalkDir(f.Root.FS(), dir, func(name string, d fs.DirEntry, err error) error {
		if err != nil {
			return err
		}
		if d.Type().IsRegular() {
			keys = append(keys, strings.TrimPrefix(name, dir+"/"))
		}
		return ctx.Err()
	})
	if errors.Is(err, fs.ErrNotExist) {
		return nil, nil
	}
	return keys, err
}
func (f Files) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	key := strings.TrimPrefix(r.URL.Path, "/media/")
	if !catalog.ImageKey(key) {
		http.NotFound(w, r)
		return
	}
	file, err := f.Root.Open(key)
	if err != nil {
		http.NotFound(w, r)
		return
	}
	defer file.Close()
	info, err := file.Stat()
	if err != nil || !info.Mode().IsRegular() {
		http.NotFound(w, r)
		return
	}
	w.Header().Set("X-Content-Type-Options", "nosniff")
	http.ServeContent(w, r, key, info.ModTime(), file)
}
