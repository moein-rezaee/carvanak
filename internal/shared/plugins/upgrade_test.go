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

func TestOptionalContract(t *testing.T) {
	const prior = `{"paths":{"/a":{"post":{"x-permission":"owner","requestBody":{"content":{"application/json":{"schema":{"type":"object","properties":{"name":{"type":"string"}},"required":["name"]}}}}}}}}`
	next := strings.Replace(prior, `"properties":{`, `"properties":{"extra":{"type":"string"},`, 1)
	if !additiveContract([]byte(prior), []byte(next)) {
		t.Fatal("optional field rejected")
	}
	for _, bad := range []string{strings.Replace(next, "owner", "staff", 1), strings.Replace(next, `["name"]`, `["name","extra"]`, 1), strings.Replace(next, `"name":{"type":"string"`, `"name":{"type":"number"`, 1)} {
		if additiveContract([]byte(prior), []byte(bad)) {
			t.Fatal(bad)
		}
	}
}
