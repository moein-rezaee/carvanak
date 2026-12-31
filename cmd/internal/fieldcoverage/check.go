package fieldcoverage

import (
	"bytes"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"slices"
	"sort"
	"strings"
)

// Operation IDs belong to the plugin, never to the scanner.
type Policy struct {
	Sources  []string
	Groups   map[string][]string
	Reviews  []Review
	Models   []Model
	Evidence map[string]string
}
type Review struct {
	Entity, Owner, UI, Reason, Test string
	Fields                          []string
}
type Model struct {
	Path, Name, Entity string
	Keys               []string
}

func key(u Use, entity string) string {
	switch {
	case strings.HasPrefix(u.Location, "response ") && !strings.HasPrefix(u.Location, "response 2"):
		entity = "Problem"
	case u.Location == "header" || u.Location == "cookie":
		entity = "Transport"
	}
	return entity + "." + u.Field
}
func Check(path string, uses []Use, w io.Writer, mode string) error {
	return check(path, uses, w, mode, nil)
}
func check(path string, uses []Use, w io.Writer, mode string, owners map[string]ownership, plans ...string) error {
	raw, err := os.ReadFile(path)
	if err != nil {
		return err
	}
	var p Policy
	d := json.NewDecoder(bytes.NewReader(raw))
	d.DisallowUnknownFields()
	if err = d.Decode(&p); err != nil {
		return err
	}
	if d.Decode(new(any)) != io.EOF {
		return fmt.Errorf("trailing policy data")
	}
	ops := map[string]string{}
	for group, ids := range p.Groups {
		for _, id := range ids {
			if group == "" || ops[id] != "" {
				return fmt.Errorf("invalid or duplicate operation %s", id)
			}
			ops[id] = group
		}
	}
	seen := map[string]bool{}
	fields := map[string][]Use{}
	for _, u := range uses {
		if ops[u.Operation] == "" {
			return fmt.Errorf("unmapped operation %s", u.Operation)
		}
		seen[u.Operation] = true
		k := key(u, ops[u.Operation])
		fields[k] = append(fields[k], u)
	}
	for op := range ops {
		if !seen[op] {
			return fmt.Errorf("stale operation %s", op)
		}
	}
	for _, model := range p.Models {
		entries, e := model.read()
		if e != nil {
			return e
		}
		for _, entry := range entries {
			k := entry.Operation + "." + entry.Field
			fields[k] = append(fields[k], entry)
		}
	}
	keys := make([]string, 0, len(fields))
	for k := range fields {
		keys = append(keys, k)
	}
	sort.Strings(keys)
	reviews := map[string]Review{}
	for _, r := range p.Reviews {
		if strings.TrimSpace(r.Owner) == "" || strings.TrimSpace(r.Reason) == "" || len(r.Fields) == 0 || r.Entity == "" || p.Evidence[r.Test] == "" {
			return fmt.Errorf("missing owner, reason, fields or evidence for %s", r.Entity)
		}
		// Each position means used, intentionally omitted, or unresolved.
		if len(r.UI) != 7 || strings.Trim(r.UI, "+-?") != "" {
			return fmt.Errorf("invalid UI mask for %s", r.Entity)
		}
		for _, name := range r.Fields {
			k := r.Entity + "." + name
			if len(fields[k]) == 0 || reviews[k].Entity != "" {
				return fmt.Errorf("stale or duplicate field %s", k)
			}
			reviews[k] = r
		}
	}
	if mode == "inventory" {
		for _, k := range keys {
			fmt.Fprintln(w, k)
		}
		return nil
	}
	for label, file := range p.Evidence {
		if !filepath.IsLocal(file) {
			return fmt.Errorf("invalid evidence path %s", label)
		}
		info, e := os.Stat(file)
		if e != nil || !info.Mode().IsRegular() {
			return fmt.Errorf("missing evidence %s: %s", label, file)
		}
	}
	var buf bytes.Buffer
	for _, file := range p.Sources {
		if !filepath.IsLocal(file) || strings.ContainsAny(file, "\t\r\n") {
			return fmt.Errorf("invalid source %q", file)
		}
		content, err := os.ReadFile(file)
		if err != nil {
			return err
		}
		fmt.Fprintf(&buf, "# source\t%s\t%x\n", file, sha256.Sum256(content))
	}
	if owners != nil {
		for _, plan := range plans {
			fmt.Fprintln(&buf, plan)
		}
		for k := range owners {
			if len(fields[k]) == 0 {
				return fmt.Errorf("stale ownership binding %s", k)
			}
		}
	}
	fmt.Fprint(&buf, "entity.field\towner\tcreate/edit/detail/list/filter/sort/search\treason\tevidence\tcontexts\tcontract")
	if owners != nil {
		fmt.Fprint(&buf, "\tdomain\ttarget\tconsumers\tmode\tread-policy\twrite-policy\toutage\tconflict")
	}
	fmt.Fprintln(&buf)
	gaps := 0
	for _, k := range keys {
		r, ok := reviews[k]
		if !ok {
			return fmt.Errorf("unreviewed field %s", k)
		}
		if strings.ContainsAny(k+r.Reason+r.Owner+r.Test, "\t\r\n") {
			return fmt.Errorf("invalid review %s", k)
		}
		if strings.Contains(r.UI, "?") {
			gaps++
		}
		var contexts []string
		for _, u := range fields[k] {
			contexts = append(contexts, strings.Fields(u.Location)[0])
		}
		sort.Strings(contexts)
		contexts = slices.Compact(contexts)
		fmt.Fprintf(&buf, "%s\t%s\t%s\t%s\t%s\t%s\t%s", k, r.Owner, r.UI, r.Reason, r.Test, strings.Join(contexts, ","), Fingerprint(fields[k]))
		if owners != nil {
			o, ok := owners[k]
			if !ok || o.current != r.Owner {
				return fmt.Errorf("missing or inconsistent current ownership for %s", k)
			}
			if o.rule.Mode == "projection" {
				if r.UI[:2] != "--" {
					return fmt.Errorf("projection %s cannot be created or edited", k)
				}
				for _, context := range contexts {
					if context != "response" && context != "model" {
						return fmt.Errorf("projection %s cannot accept %s input", k, context)
					}
				}
			}
			fmt.Fprint(&buf, "\t", o.columns())
		}
		fmt.Fprintln(&buf)
	}
	if mode == "report" {
		_, err = w.Write(buf.Bytes())
		return err
	}
	expected, err := os.ReadFile(filepath.Join(filepath.Dir(path), "fields.tsv"))
	if err != nil {
		return err
	}
	if !bytes.Equal(expected, buf.Bytes()) {
		return fmt.Errorf("field coverage changed: review fields report against %s", path)
	}
	fmt.Fprintf(w, "%s: %d operations, %d fields, %d open UI decisions\n", path, len(seen), len(keys), gaps)
	if mode == "strict" && gaps > 0 {
		return fmt.Errorf("unresolved field coverage")
	}
	return nil
}
