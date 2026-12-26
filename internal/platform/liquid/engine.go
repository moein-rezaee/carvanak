// Package liquid accepts trusted, owner-installed layouts only.
package liquid

import (
	"archive/zip"
	"bytes"
	"carvanak/internal/theme"
	"encoding/json"
	"github.com/osteele/liquid"
	"github.com/osteele/liquid/render"
	"io"
	"regexp"
	"strings"
	"sync"
	"unicode/utf8"
)

type ZIP struct{}

func (ZIP) Decode(data []byte) (b theme.Bundle, err error) {
	z, e := zip.NewReader(bytes.NewReader(data), int64(len(data)))
	if e != nil || len(z.File) != 3 {
		return b, theme.Invalid
	}
	parts := map[string][]byte{}
	for _, f := range z.File {
		limit := map[string]int64{"theme.json": 4096, "layout.liquid": 32768, "style.css": 65536}[f.Name]
		if limit == 0 || !f.Mode().IsRegular() || parts[f.Name] != nil || f.UncompressedSize64 > uint64(limit) {
			return b, theme.Invalid
		}
		r, e := f.Open()
		if e != nil {
			return b, e
		}
		raw, e := io.ReadAll(io.LimitReader(r, limit+1))
		r.Close()
		if e != nil || len(raw) == 0 || int64(len(raw)) > limit || !utf8.Valid(raw) || bytes.IndexByte(raw, 0) >= 0 {
			return b, theme.Invalid
		}
		parts[f.Name] = raw
	}
	dec := json.NewDecoder(bytes.NewReader(parts["theme.json"]))
	dec.DisallowUnknownFields()
	if dec.Decode(&b.Manifest) != nil || dec.Decode(new(any)) != io.EOF {
		return b, theme.Invalid
	}
	b.Layout = string(parts["layout.liquid"])
	b.CSS = strings.ReplaceAll(strings.ReplaceAll(string(parts["style.css"]), "\r\n", "\n"), "\r", "\n")
	return b, nil
}

type Engine struct {
	mu       sync.Mutex
	source   string
	compiled *layout
}

var token = regexp.MustCompile(`\{\{\s*(shop_name|language|unit|page|title)\s*\}\}|\{%\s*(if\s+(language|page|unit)\s*==\s*['"][a-zA-Z]+['"]|else|endif)\s*%\}`)
var forbidden = regexp.MustCompile(`(?i)<\s*/?\s*(script|meta|base|object|embed|iframe|style|link|form|input|svg|math|template|textarea|title|html|head|body)\b|\bon[a-z]+\s*=|javascript:`)

type layout struct{ before, after *liquid.Template }

func (e *Engine) compile(src string) (*layout, error) {
	e.mu.Lock()
	defer e.mu.Unlock()
	if src == e.source && e.compiled != nil {
		return e.compiled, nil
	}
	// Compile each side separately so no condition can hide the native content.
	left, right, ok := strings.Cut(src, "{{ content }}")
	if !ok {
		return nil, theme.Invalid
	}
	plain := token.ReplaceAllString(left, "") + token.ReplaceAllString(right, "")
	if strings.ContainsAny(plain, "{}") || forbidden.MatchString(src) || strings.Count(src, "{%") > 64 || strings.Count(src, "{{") > 128 {
		return nil, theme.Invalid
	}
	engine := liquid.NewEngine()
	engine.SetAutoEscapeReplacer(render.HtmlEscaper)
	engine.StrictVariables()
	t := new(layout)
	var err error
	t.before, err = engine.ParseString(left)
	if err != nil {
		return nil, err
	}
	t.after, err = engine.ParseString(right)
	if err != nil {
		return nil, err
	}
	e.source, e.compiled = src, t
	return t, nil
}
func (e *Engine) Render(b theme.Bundle, v theme.View) (before, after string, err error) {
	defer func() {
		if recover() != nil {
			err = theme.Invalid
		}
	}()
	if strings.Contains(b.CSS, "<") || strings.Contains(strings.ToLower(b.CSS), "@import") {
		return "", "", theme.Invalid
	}
	t, err := e.compile(b.Layout)
	if err != nil {
		return "", "", err
	}
	vars := liquid.Bindings{"shop_name": v.Name, "language": v.Lang, "unit": v.Unit, "page": v.Page, "title": v.Title}
	before, err = t.before.RenderString(vars)
	if err != nil {
		return "", "", err
	}
	if strings.LastIndex(before, "<") > strings.LastIndex(before, ">") {
		return "", "", theme.Invalid
	}
	after, err = t.after.RenderString(vars)
	return
}
