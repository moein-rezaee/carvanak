package plugins

import (
	"strings"
	"testing"
)

func TestAdditiveContract(t *testing.T) {
	old := `{"security":["a"],"paths":{"/a":{"post":{"permission":"owner"}}}}`
	next := `{"security":["a"],"paths":{"/a":{"post":{"permission":"owner"}},"/b":{}}}`
	if !additiveContract([]byte(old), []byte(next)) {
		t.Fatal("addition rejected")
	}
	for _, bad := range []string{old, strings.Replace(next, "owner", "staff", 1), strings.Replace(next, "/a", "/c", 1), strings.Replace(next, "security", "other", 1)} {
		if additiveContract([]byte(old), []byte(bad)) {
			t.Fatal("accepted", bad)
		}
	}
}
