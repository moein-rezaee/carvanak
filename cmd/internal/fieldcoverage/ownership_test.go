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

func TestProjectionGate(t *testing.T) {
	t.Chdir(t.TempDir())
	reg := sampleRegistry()
	r := &reg.Rules[0]
	r.Mode, r.Write, r.Planned = "projection", "none", nil
	run := func(loc, ui string) error {
		policy := `{"Groups":{"Item":["get"]},"Evidence":{"test":"fields.json"},"Reviews":[{"Entity":"Item","Fields":["name"],"Owner":"sample","UI":"` + ui + `","Reason":"directory","Test":"test"}]}`
		if err := os.WriteFile("fields.json", []byte(policy), 0600); err != nil {
			t.Fatal(err)
		}
		return reg.CheckPackage("sample", "fields.json", []Use{{Operation: "get", Location: loc, Field: "name"}}, io.Discard, "report")
	}
	if err := run("response 200", "--+----"); err != nil {
		t.Fatal(err)
	}
	for _, test := range [][2]string{{"request", "-------"}, {"query", "-------"}, {"response 200", "+------"}, {"response 200", "-?-----"}} {
		if err := run(test[0], test[1]); err == nil || !strings.Contains(err.Error(), "projection") {
			t.Fatalf("%v: %v", test, err)
		}
	}
	r.Write = "item.write"
	if _, err := reg.index(); err == nil {
		t.Fatal("writable projection")
	}
	r.Mode = "reference"
	if _, err := reg.index(); err != nil {
		t.Fatal(err)
	}
	r.Bindings[0].Current = r.Owner
	if _, err := reg.index(); err == nil {
		t.Fatal("premature handover")
	}
}

// Pin the approved boundaries separately from generated reports. Regenerating
// the TSV must not silently approve moving a field into a writable domain.
func TestApprovedBoundaries(t *testing.T) {
	r, err := LoadRegistry("../../../packaging/ownership.json")
	if err != nil {
		t.Fatal(err)
	}
	idx, err := r.index()
	if err != nil {
		t.Fatal(err)
	}
	check := func(pkg, key, current, target, mode string) {
		t.Helper()
		o := idx[pkg][key]
		if o.current != current || o.rule.Owner != target || o.rule.Mode != mode {
			t.Errorf("%s/%s: unexpected %s -> %s (%s)", pkg, key, o.current, o.rule.Owner, o.rule.Mode)
		}
	}
	check("users", "Member.phone", "IAM", "users", "local")
	check("users", "Member.email", "IAM", "IAM", "authority")
	for _, key := range []string{"phones", "addresses", "primaryPhoneId", "primaryAddressId", "contactEmail"} {
		check("party", "Party."+key, "party", "party", "shared")
	}
	for key := range idx["customer"] {
		entity, _, _ := strings.Cut(key, ".")
		switch entity {
		case "Country", "Province", "City":
			check("customer", key, "geography", "geography", "authority")
		case "Phone", "CustomerCategory":
			check("customer", key, "customer", "customer", "local")
		}
	}
	for _, key := range []string{"Address.address", "Address.isMain", "Address.cityId", "RealCustomer.phoneNumber", "RealCustomer.address"} {
		check("customer", key, "customer", "customer", "local")
	}
	for _, entity := range []string{"Customer", "LegalCustomer", "RealCustomer", "Me"} {
		check("customer", entity+".discountRate", "customer", "discount", "projection")
		for _, field := range []string{"accountingRemainder", "creditRemainder", "quantityCreditRemainder", "remainderWithoutCheque"} {
			check("customer", entity+"."+field, "customer", "finance", "projection")
		}
	}
}

func TestDistinctUses(t *testing.T) {
	r := sampleRegistry()
	r.Packages = append(r.Packages, "directory")
	r.Rules = append(r.Rules, Rule{Domain: "staff", Owner: "directory", Mode: "local", Read: "staff.read", Write: "staff.write", Consumers: []string{"directory"}, Bindings: []Binding{{Package: "directory", Current: "directory", Fields: []string{"Staff.name"}}}})
	if _, err := r.index(); err == nil {
		t.Fatal("unreviewed name collision")
	}
	r.DistinctUses = []DistinctUse{{Reason: "Display name and official name", Fields: map[string][]string{"name": {"staff", "contact"}}}}
	if _, err := r.index(); err != nil {
		t.Fatal(err)
	}
	r.DistinctUses[0].Fields["name"][0] = "contact"
	if _, err := r.index(); err == nil {
		t.Fatal("duplicate domain")
	}
	r.DistinctUses[0].Reason = ""
	if _, err := r.index(); err == nil {
		t.Fatal("missing rationale")
	}
}
