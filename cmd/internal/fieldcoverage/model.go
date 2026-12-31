package fieldcoverage

import (
	"fmt"
	"go/ast"
	"go/parser"
	"go/token"
	"go/types"
	"path/filepath"
	"reflect"
	"strconv"
	"strings"
)

// Extract exported JSON projections and literal field maps without running a plugin.
func (m Model) read() ([]Use, error) {
	if !filepath.IsLocal(m.Path) {
		return nil, fmt.Errorf("unsafe model path")
	}
	f, err := parser.ParseFile(token.NewFileSet(), m.Path, nil, 0)
	if err != nil {
		return nil, err
	}
	if len(m.Keys) > 0 {
		if m.Entity == "" || m.Name == "" {
			return nil, fmt.Errorf("missing map binding")
		}
		found := map[string]bool{}
		ast.Inspect(f, func(node ast.Node) bool {
			if a, ok := node.(*ast.AssignStmt); ok {
				for _, lhs := range a.Lhs {
					if idx, ok := lhs.(*ast.IndexExpr); ok && types.ExprString(idx.X) == m.Name {
						if key, err := strconv.Unquote(types.ExprString(idx.Index)); err == nil {
							found[key] = true
						}
					}
				}
			}
			return true
		})
		var result []Use
		for _, key := range m.Keys {
			if !found[key] {
				return nil, fmt.Errorf("missing map write %s.%s", m.Name, key)
			}
			result = append(result, Use{Operation: m.Entity, Route: m.Path, Location: "model", Path: m.Name, Field: key, Type: "map write"})
		}
		return result, nil
	}
	return m.extract(f, 0)
}
func (m Model) extract(f *ast.File, depth int) ([]Use, error) {
	if depth > 8 {
		return nil, fmt.Errorf("recursive model")
	}
	var rows []Use
	add := func(entity, name, kind string) {
		rows = append(rows, Use{Operation: entity, Route: m.Path, Location: "model", Path: m.Name, Field: name, Type: kind})
	}
	for _, decl := range f.Decls {
		g, ok := decl.(*ast.GenDecl)
		if !ok {
			continue
		}
		for _, s := range g.Specs {
			switch spec := s.(type) {
			case *ast.TypeSpec:
				if spec.Name.Name != m.Name {
					continue
				}
				t, ok := spec.Type.(*ast.StructType)
				if !ok || m.Entity == "" {
					return nil, fmt.Errorf("expected struct %s", m.Name)
				}
				for _, field := range t.Fields.List {
					if len(field.Names) == 0 {
						id, ok := field.Type.(*ast.Ident)
						if !ok || id.Name == m.Name {
							return nil, fmt.Errorf("unsupported embedded type %s", m.Name)
						}
						nested := m
						nested.Name = id.Name
						extra, err := nested.extract(f, depth+1)
						if err != nil {
							return nil, err
						}
						rows = append(rows, extra...)
						continue
					}
					tag := ""
					if field.Tag != nil {
						raw, _ := strconv.Unquote(field.Tag.Value)
						tag = reflect.StructTag(raw).Get("json")
					}
					for _, ident := range field.Names {
						if !ident.IsExported() {
							continue
						}
						name, _, _ := strings.Cut(tag, ",")
						if name == "-" {
							continue
						}
						if name == "" {
							name = ident.Name
						}
						add(m.Entity, name, types.ExprString(field.Type)+":"+tag)
					}
				}
			case *ast.ValueSpec:
				if len(spec.Names) != 1 || spec.Names[0].Name != m.Name || len(spec.Values) != 1 {
					continue
				}
				mapping, ok := spec.Values[0].(*ast.CompositeLit)
				if !ok {
					return nil, fmt.Errorf("expected literal map")
				}
				for _, item := range mapping.Elts {
					pair, ok := item.(*ast.KeyValueExpr)
					if !ok {
						return nil, fmt.Errorf("expected key/value")
					}
					entity, e := strconv.Unquote(types.ExprString(pair.Key))
					names, e2 := strconv.Unquote(types.ExprString(pair.Value))
					if e != nil || e2 != nil {
						return nil, fmt.Errorf("expected literal strings")
					}
					for _, name := range strings.Fields(names) {
						add(entity, name, "projection")
					}
				}
			}
		}
	}
	if len(rows) == 0 {
		return nil, fmt.Errorf("empty or missing model %s", m.Name)
	}
	return rows, nil
}
