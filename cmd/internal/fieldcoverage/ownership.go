package fieldcoverage

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"os"
	"regexp"
	"slices"
	"strings"
)

// The registry is development metadata only. It never grants runtime access.
type Registry struct {
	Version          int
	Packages, Owners []string
	Rules            []Rule
}
type Rule struct {
	Domain, Owner, Mode, Read, Write string
	Consumers, Planned               []string
	Bindings                         []Binding
}
type Binding struct {
	Package, Current string
	Fields           []string
}
type ownership struct {
	rule    Rule
	current string
}

var tokenName = regexp.MustCompile(`^[a-zA-Z][a-zA-Z0-9._-]*$`)

func (r Registry) index() (map[string]map[string]ownership, error) {
	if r.Version != 1 || len(r.Packages) == 0 {
		return nil, fmt.Errorf("invalid ownership registry version or packages")
	}
	result := map[string]map[string]ownership{}
	for _, id := range r.Packages {
		if !tokenName.MatchString(id) || result[id] != nil {
			return nil, fmt.Errorf("invalid or duplicate package %q", id)
		}
		result[id] = map[string]ownership{}
	}
	known := map[string]bool{}
	for _, owner := range r.Owners {
		if !tokenName.MatchString(owner) || known[owner] {
			return nil, fmt.Errorf("invalid owner %s", owner)
		}
		known[owner] = true
	}
	domains := map[string]bool{}
	future := map[string]bool{}
	for _, rule := range r.Rules {
		if !tokenName.MatchString(rule.Domain) || domains[rule.Domain] || !known[rule.Owner] || len(rule.Consumers) == 0 || !tokenName.MatchString(rule.Read) || !tokenName.MatchString(rule.Write) || len(rule.Bindings)+len(rule.Planned) == 0 {
			return nil, fmt.Errorf("invalid or repeated ownership domain %q", rule.Domain)
		}
		domains[rule.Domain] = true
		switch rule.Mode {
		case "shared", "local", "authority", "protocol":
		default:
			return nil, fmt.Errorf("unknown mode for %s", rule.Domain)
		}
		if rule.Mode == "protocol" && (rule.Read != "protocol" || rule.Write != "none") {
			return nil, fmt.Errorf("invalid protocol access for %s", rule.Domain)
		}
		if rule.Mode == "shared" && (rule.Write == "none" || rule.Read == "none") {
			return nil, fmt.Errorf("missing shared access policy for %s", rule.Domain)
		}
		seen := map[string]bool{}
		for _, id := range rule.Consumers {
			if result[id] == nil || seen[id] {
				return nil, fmt.Errorf("unknown or duplicate consumer %q", id)
			}
			seen[id] = true
		}
		for _, field := range rule.Planned {
			if !tokenName.MatchString(field) || future[field] {
				return nil, fmt.Errorf("invalid or duplicate planned field %q", field)
			}
			future[field] = true
		}
		for _, b := range rule.Bindings {
			if !seen[b.Package] || !known[b.Current] || len(b.Fields) == 0 {
				return nil, fmt.Errorf("invalid binding for %s in %s", rule.Domain, b.Package)
			}
			for _, field := range b.Fields {
				if !tokenName.MatchString(field) || !strings.Contains(field, ".") || result[b.Package][field].current != "" {
					return nil, fmt.Errorf("invalid or conflicting ownership of %s/%s", b.Package, field)
				}
				result[b.Package][field] = ownership{rule, b.Current}
			}
		}
	}
	for id, fields := range result {
		if len(fields) == 0 {
			return nil, fmt.Errorf("no ownership bindings for %s", id)
		}
	}
	return result, nil
}

func LoadRegistry(path string) (Registry, error) {
	var r Registry
	b, err := os.ReadFile(path)
	if err != nil {
		return r, err
	}
	d := json.NewDecoder(bytes.NewReader(b))
	d.DisallowUnknownFields()
	if err = d.Decode(&r); err != nil {
		return r, err
	}
	if d.Decode(new(any)) != io.EOF {
		return r, fmt.Errorf("trailing ownership data")
	}
	_, err = r.index()
	return r, err
}

func (r Registry) Covers(id string) bool { return slices.Contains(r.Packages, id) }
func (r Registry) CheckPackage(id, path string, uses []Use, w io.Writer, mode string) error {
	index, err := r.index()
	if err != nil {
		return err
	}
	var plans []string
	for _, rule := range r.Rules {
		if len(rule.Planned) > 0 && slices.Contains(rule.Consumers, id) {
			plans = append(plans, "# planned\t"+(ownership{rule: rule}).columns()+"\t"+strings.Join(rule.Planned, ","))
		}
	}
	return check(path, uses, w, mode, index[id], plans...)
}

func (o ownership) columns() string {
	rule := o.rule
	fallback, conflict := "local", "local-version"
	switch rule.Mode {
	case "shared":
		fallback, conflict = "local-or-queue", "three-way-review"
	case "authority":
		fallback, conflict = "fail-closed", "owner-only"
	case "protocol":
		fallback, conflict = "none", "none"
	}
	return strings.Join([]string{rule.Domain, rule.Owner, strings.Join(rule.Consumers, ","), rule.Mode, rule.Read, rule.Write, fallback, conflict}, "\t")
}
