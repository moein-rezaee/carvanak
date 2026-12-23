package localmedia

import (
	"carvanak/internal/catalog"
	"net/http/httptest"
	"os"
	"testing"
)

func TestLocalMedia(t *testing.T) {
	dir := t.TempDir()
	if err := os.MkdirAll(dir+"/media/product/کد 1", 0700); err != nil {
		t.Fatal(err)
	}
	for _, name := range []string{"private.jpg", "media/product/کد 1/a #.Jpeg", "media/product/کد 1/a.svg"} {
		if err := os.WriteFile(dir+"/"+name, []byte(name), 0600); err != nil {
			t.Fatal(err)
		}
	}
	if err := os.Symlink(dir+"/private.jpg", dir+"/media/link.jpg"); err != nil {
		t.Fatal(err)
	}
	root, err := os.OpenRoot(dir + "/media")
	if err != nil {
		t.Fatal(err)
	}
	defer root.Close()
	f := Files{root}
	m := catalog.NewMedia(f)
	got := m.Resolve(t.Context(), "کد 1")
	if len(got) != 1 {
		t.Fatal(got)
	}
	for url, want := range map[string]int{got[0].Url: 200, "/media/link.jpg": 404, "/media/../private.jpg": 404, "/media/product/کد%201/a.svg": 404, "/media/": 404} {
		w := httptest.NewRecorder()
		f.ServeHTTP(w, httptest.NewRequest("GET", url, nil))
		if w.Code != want || want == 200 && w.Body.String() != "media/product/کد 1/a #.Jpeg" {
			t.Fatal(url, w.Code, w.Body.String())
		}
	}
}
