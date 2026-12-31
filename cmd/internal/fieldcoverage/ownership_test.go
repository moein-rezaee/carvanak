package fieldcoverage

import (
	"bytes"
	"io"
	"os"
	"strings"
	"testing"
)

func sampleRegistry() Registry {
	return Registry{Version: 1, Packages: []string{"sample"}, Owners: []string{"directory", "sample"}, Rules: []Rule{{
		Domain: "contact", Owner: "directory", Mode: "shared", Read: "contact.read", Write: "contact.update",
		Consumers: []string{"sample"}, Planned: []string{"Directory.name"},
		Bindings: []Binding{{Package: "sample", Current: "sample", Fields: []string{"Item.name"}}},
	}}}
}
func TestOwnershipRejectsAmbiguity(t *testing.T) {
	for label, edit := range map[string]func(*Rule){
		"undeclared owner":    func(r *Rule) { r.Owner = "other" },
		"conflicting binding": func(r *Rule) { r.Bindings = append(r.Bindings, r.Bindings[0]) },
		"missing consumer":    func(r *Rule) { r.Consumers = nil },
		"unknown mode":        func(r *Rule) { r.Mode = "overwrite" },
		"open protocol":       func(r *Rule) { r.Mode = "protocol" },
		"missing access":      func(r *Rule) { r.Write = "" },
		"duplicate plan":      func(r *Rule) { r.Planned = append(r.Planned, r.Planned[0]) },
	} {
		t.Run(label, func(t *testing.T) {
			reg := sampleRegistry()
			edit(&reg.Rules[0])
			if _, err := reg.index(); err == nil {
				t.Fatal("invalid contract accepted")
			}
		})
	}
}
func TestOwnershipGate(t *testing.T) {
	t.Chdir(t.TempDir())
	policy := `{"Groups":{"Item":["get"]},"Evidence":{"test":"fields.json"},"Reviews":[{"Entity":"Item","Fields":["name"],"Owner":"sample","UI":"---+---","Reason":"directory","Test":"test"}]}`
	if err := os.WriteFile("fields.json", []byte(policy), 0600); err != nil {
		t.Fatal(err)
	}
	uses := []Use{{Operation: "get", Location: "response 200", Field: "name"}}
	reg := sampleRegistry()
	run := func(mode string, w io.Writer) error { return reg.CheckPackage("sample", "fields.json", uses, w, mode) }
	var b bytes.Buffer
	if err := run("report", &b); err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(b.String(), "three-way-review") {
		t.Fatal(b.String())
	}
	if err := os.WriteFile("fields.tsv", b.Bytes(), 0600); err != nil {
		t.Fatal(err)
	}
	if err := run("gate", io.Discard); err != nil {
		t.Fatal(err)
	}
	for label, edit := range map[string]func(*Rule){
		"read policy": func(r *Rule) { r.Read = "changed" },
		"target":      func(r *Rule) { r.Owner = "sample" },
		"source":      func(r *Rule) { r.Bindings[0].Current = "directory" },
		"stale field": func(r *Rule) { r.Bindings[0].Fields = []string{"Item.missing"} },
		"future":      func(r *Rule) { r.Planned = nil },
		"outage":      func(r *Rule) { r.Mode = "local" },
	} {
		t.Run(label, func(t *testing.T) {
			reg = sampleRegistry()
			edit(&reg.Rules[0])
			if run("gate", io.Discard) == nil {
				t.Fatal("unreviewed drift accepted")
			}
		})
	}
}
