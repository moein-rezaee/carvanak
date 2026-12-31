// Package fieldcoverage inventories API field occurrences without reading store data.
package fieldcoverage

import (
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"slices"
	"strings"
)

type object = map[string]any
type Use struct {
	Operation, Route, Permission, Location, Path, Field, Type string
	Required                                                  bool
	Rules                                                     string
}
type scanner struct {
	typed  bool
	doc    object
	uses   []Use
	active map[string]bool
}

func obj(v any) object  { m, _ := v.(object); return m }
func str(v any) string  { s, _ := v.(string); return s }
func array(v any) []any { a, _ := v.([]any); return a }
func (s *scanner) resolve(ref string) (object, error) {
	if !strings.HasPrefix(ref, "#/") {
		return nil, fmt.Errorf("unsupported reference %q", ref)
	}
	node := s.doc
	for _, key := range strings.Split(ref[2:], "/") {
		node = obj(node[strings.NewReplacer("~1", "/", "~0", "~").Replace(key)])
		if node == nil {
			return nil, fmt.Errorf("missing reference %s", ref)
		}
	}
	return node, nil
}
func (s *scanner) unwrap(node object) (object, error) {
	seen := map[string]bool{}
	for node["$ref"] != nil {
		ref := str(node["$ref"])
		if seen[ref] {
			return nil, fmt.Errorf("cyclic reference %s", ref)
		}
		seen[ref] = true
		var err error
		node, err = s.resolve(ref)
		if err != nil {
			return nil, err
		}
	}
	return node, nil
}
func (s *scanner) walk(m object, u Use, depth int) error {
	if depth > 64 || len(s.uses) > 100000 {
		return fmt.Errorf("schema complexity limit")
	}
	if m == nil {
		return fmt.Errorf("missing schema at %s %s", u.Operation, u.Path)
	}
	if m["$ref"] != nil {
		ref := str(m["$ref"])
		if s.active[ref] {
			return fmt.Errorf("recursive schema %s", ref)
		}
		target, err := s.resolve(ref)
		if err != nil {
			return err
		}
		s.active[ref] = true
		defer delete(s.active, ref)
		if err = s.walk(target, u, depth+1); err != nil {
			return err
		}
		if len(m) == 1 {
			return nil
		}
	}
	if s.typed && m["$ref"] == nil {
		if m["type"] == "array" && obj(m["items"]) == nil {
			return fmt.Errorf("%s %s array has no item schema", u.Operation, u.Path)
		}
		if m["type"] == nil && len(obj(m["properties"])) == 0 && len(array(m["oneOf"]))+len(array(m["anyOf"]))+len(array(m["allOf"])) == 0 {
			return fmt.Errorf("%s %s untyped schema", u.Operation, u.Path)
		}
	}
	if u.Field == "" && depth == 0 && m["type"] != nil && m["type"] != "object" && m["type"] != "array" {
		u.Field = "$"
	}
	if u.Field != "" {
		u.Type = str(m["type"])
		if u.Type == "" {
			u.Type = "schema"
		}
		rules := object{}
		for k, v := range m {
			switch k {
			case "properties", "example", "examples", "description", "title", "oneOf", "anyOf", "allOf", "$ref":
				continue
			}
			if k == "items" || k == "additionalProperties" {
				if schema := obj(v); schema != nil {
					rules[k] = schema["type"]
					continue
				}
			}
			rules[k] = v
		}
		b, _ := json.Marshal(rules)
		u.Rules = string(b)
		s.uses = append(s.uses, u)
	}
	for k, v := range obj(m["properties"]) {
		child := u
		child.Field = k
		child.Path += "/" + strings.NewReplacer("~", "~0", "/", "~1").Replace(k)
		child.Required = false
		for _, req := range array(m["required"]) {
			if str(req) == k {
				child.Required = true
			}
		}
		if err := s.walk(obj(v), child, depth+1); err != nil {
			return err
		}
	}
	for _, key := range []string{"items", "additionalProperties"} {
		if sub := obj(m[key]); sub != nil {
			child := u
			child.Path += "/" + key + "[]"
			if sub["properties"] != nil || sub["$ref"] != nil {
				child.Field = ""
			}
			if err := s.walk(sub, child, depth+1); err != nil {
				return err
			}
		}
	}
	for _, key := range []string{"allOf", "oneOf", "anyOf"} {
		for i, sub := range array(m[key]) {
			child := u
			child.Path += fmt.Sprintf("/%s:%d", key, i)
			if obj(sub)["properties"] != nil {
				child.Field = ""
			}
			if err := s.walk(obj(sub), child, depth+1); err != nil {
				return err
			}
		}
	}
	return nil
}
func (s *scanner) content(v any, u Use) error {
	block, err := s.unwrap(obj(v))
	if err != nil {
		return err
	}
	for media, item := range obj(block["content"]) {
		entry := u
		entry.Location += " " + media
		if err := s.walk(obj(obj(item)["schema"]), entry, 0); err != nil {
			return err
		}
	}
	return nil
}
func Scan(raw []byte) ([]Use, error) {
	return scan(raw, false)
}

// ScanTyped guards reviewed packages against empty array items and nullable-only schemas.
func ScanTyped(raw []byte) ([]Use, error) { return scan(raw, true) }
func scan(raw []byte, typed bool) ([]Use, error) {
	s := scanner{typed: typed, active: map[string]bool{}}
	if err := json.Unmarshal(raw, &s.doc); err != nil {
		return nil, err
	}
	ids := map[string]bool{}
	for path, entry := range obj(s.doc["paths"]) {
		methods, err := s.unwrap(obj(entry))
		if err != nil {
			return nil, err
		}
		for method, v := range methods {
			if !slices.Contains([]string{"get", "post", "put", "patch", "delete", "options", "head", "trace"}, method) {
				continue
			}
			op := obj(v)
			u := Use{Operation: str(op["operationId"]), Route: strings.ToUpper(method) + " " + path, Permission: str(op["x-permission"])}
			if u.Operation == "" || ids[u.Operation] {
				return nil, fmt.Errorf("missing or duplicate operationId on %s", u.Route)
			}
			ids[u.Operation] = true
			start := len(s.uses)
			if len(obj(op["responses"])) == 0 {
				return nil, fmt.Errorf("missing responses for %s", u.Operation)
			}
			if u.Permission == "" {
				sec, ok := op["security"]
				if !ok {
					sec = s.doc["security"]
				}
				b, _ := json.Marshal(sec)
				u.Permission = string(b)
			}
			for _, item := range slices.Concat(array(methods["parameters"]), array(op["parameters"])) {
				param, err := s.unwrap(obj(item))
				if err != nil {
					return nil, err
				}
				p := u
				p.Location = str(param["in"])
				p.Field = str(param["name"])
				p.Path = "/" + p.Field
				p.Required = param["required"] == true
				if err = s.walk(obj(param["schema"]), p, 0); err != nil {
					return nil, err
				}
			}
			u.Location = "request"
			if err = s.content(op["requestBody"], u); err != nil {
				return nil, err
			}
			for code, r := range obj(op["responses"]) {
				u.Location = "response " + code
				if err = s.content(r, u); err != nil {
					return nil, err
				}
			}
			if len(s.uses) == start {
				u.Field = "$operation"
				u.Location = "operation"
				u.Type = "no named fields"
				s.uses = append(s.uses, u)
			}
		}
	}
	if len(ids) == 0 {
		return nil, fmt.Errorf("no operations")
	}
	slices.SortFunc(s.uses, func(a, b Use) int {
		return strings.Compare(a.Operation+" "+a.Location+a.Path, b.Operation+" "+b.Location+b.Path)
	})
	return s.uses, nil
}
func Fingerprint(uses []Use) string {
	b, _ := json.Marshal(uses)
	return fmt.Sprintf("%x", sha256.Sum256(b))
}
