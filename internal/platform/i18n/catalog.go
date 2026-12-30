// Package i18n loads immutable, owner-scoped message catalogs. Content locales
// are deliberately independent of the language selected for this request.
package i18n

import (
	"bytes"
	"encoding/json"
	"fmt"
	"golang.org/x/text/feature/plural"
	"golang.org/x/text/language"
	"golang.org/x/text/message"
	"io"
	"io/fs"
	"regexp"
	"slices"
	"strings"
)

type Catalog struct {
	bundles map[string]map[string]string
	base    string
}
type Locale struct {
	Tag     language.Tag
	strings map[string]string
}

var slot = regexp.MustCompile(`\{([A-Za-z][A-Za-z0-9_]*)\}`)

func placeholders(s string) []string {
	a := slot.FindAllString(s, -1)
	slices.Sort(a)
	return a
}

func Load(files fs.FS, dir, base string) (*Catalog, error) {
	paths, err := fs.Glob(files, dir+"/*.json")
	if err != nil {
		return nil, err
	}
	c := &Catalog{map[string]map[string]string{}, base}
	for _, path := range paths {
		name := strings.TrimSuffix(strings.TrimPrefix(path, dir+"/"), ".json")
		tag, err := language.Parse(name)
		if err != nil || tag.String() != name {
			return nil, fmt.Errorf("invalid language %s", path)
		}
		data, err := fs.ReadFile(files, path)
		if err != nil {
			return nil, err
		}
		d := json.NewDecoder(bytes.NewReader(data))
		if t, e := d.Token(); e != nil || t != json.Delim('{') {
			return nil, fmt.Errorf("expected message object in %s", path)
		}
		m := map[string]string{}
		for d.More() {
			k, e := d.Token()
			key, _ := k.(string)
			var v string
			if e != nil || key == "" || m[key] != "" || d.Decode(&v) != nil || strings.TrimSpace(v) == "" || strings.ContainsAny(slot.ReplaceAllString(v, ""), "{}") {
				return nil, fmt.Errorf("invalid or duplicate message %s in %s", key, path)
			}
			m[key] = v
		}
		if t, e := d.Token(); e != nil || t != json.Delim('}') || d.Decode(new(any)) != io.EOF {
			return nil, fmt.Errorf("invalid catalog %s", path)
		}
		c.bundles[name] = m
	}
	ref := c.bundles[base]
	if len(ref) == 0 {
		return nil, fmt.Errorf("missing base catalog %s/%s", dir, base)
	}
	for name, m := range c.bundles {
		for key, v := range m {
			prefix, suffix, ok := strings.Cut(key, ".count.")
			if !ok {
				continue
			}
			other := m[prefix+".count.other"]
			if !slices.Contains([]string{"zero", "one", "two", "few", "many", "other"}, suffix) || other == "" || !slices.Equal(placeholders(v), []string{"{count}"}) {
				return nil, fmt.Errorf("invalid plural %s/%s/%s", dir, name, key)
			}
		}
		if len(m) != len(ref) {
			return nil, fmt.Errorf("key count mismatch %s/%s", dir, name)
		}
		for key, v := range ref {
			if m[key] == "" || !slices.Equal(placeholders(v), placeholders(m[key])) {
				return nil, fmt.Errorf("missing or incompatible message %s/%s/%s", dir, name, key)
			}
		}
	}
	return c, nil
}

// Resolve restricts matching to the current site's allowlist. The base language
// is the final fallback if the site has no available catalog.
func (c *Catalog) Resolve(header, preferred string, enabled []string) Locale {
	var tags []language.Tag
	for _, id := range append([]string{preferred}, enabled...) {
		if c.bundles[id] != nil && slices.Contains(enabled, id) {
			t := language.Make(id)
			if !slices.Contains(tags, t) {
				tags = append(tags, t)
			}
		}
	}
	if len(tags) == 0 {
		tags = []language.Tag{language.Make(c.base)}
	}
	idx := 0
	if len(tags) > 1 {
		if requested, _, err := language.ParseAcceptLanguage(header); err == nil {
			_, i, confidence := language.NewMatcher(tags).Match(requested...)
			if confidence != language.No {
				idx = i
			}
		}
	}
	return Locale{tags[idx], c.bundles[tags[idx].String()]}
}
func (l Locale) Text(key string) string { return l.strings[key] }
func (l Locale) Format(key string, args map[string]string) (string, error) {
	missing := l.Text(key) == ""
	text := slot.ReplaceAllStringFunc(l.Text(key), func(token string) string {
		v, ok := args[token[1:len(token)-1]]
		if !ok {
			missing = true
		}
		return v
	})
	if missing {
		return "", fmt.Errorf("missing message or argument for %s", key)
	}
	return text, nil
}

// Count uses the named family (e.g. "files.count") and integer CLDR rules.
func (l Locale) Count(key string, n int) (string, error) {
	if n < 0 {
		return "", fmt.Errorf("negative count for %s", key)
	}
	forms := map[plural.Form]string{plural.Zero: "zero", plural.One: "one", plural.Two: "two", plural.Few: "few", plural.Many: "many", plural.Other: "other"}
	form := forms[plural.Cardinal.MatchPlural(l.Tag, n, 0, 0, 0, 0)]
	if l.Text(key+"."+form) == "" {
		form = "other"
	}
	return l.Format(key+"."+form, map[string]string{"count": message.NewPrinter(l.Tag).Sprint(n)})
}
