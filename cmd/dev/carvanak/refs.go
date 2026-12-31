package main

import (
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/shared/plugins"
	"encoding/json"
	"fmt"
	"go/ast"
	"go/parser"
	"go/token"
	"io/fs"
	"os"
	"slices"
	"strconv"
	"strings"
)

func auditRefs(root fs.FS, ids []string) error {
	raw, err := fs.ReadFile(root, "internal/web/packages.json")
	if err != nil {
		return err
	}
	var catalog []plugins.Package
	if err = json.Unmarshal(raw, &catalog); err != nil {
		return err
	}
	if len(ids) == 0 {
		return fmt.Errorf("empty reference registry")
	}
	for _, p := range catalog {
		if !p.ValidCapabilities() || (p.PartyPolicy() != nil) != slices.Contains(ids, p.ID) {
			return fmt.Errorf("invalid Party declaration or missing owner adapter %q", p.ID)
		}
	}
	for i, id := range ids {
		matches := 0
		for _, p := range catalog {
			if p.ID != id {
				continue
			}
			matches++
			if !slices.Contains(p.Modules, id) || slices.Contains(p.Requires, "party") {
				return fmt.Errorf("invalid optional reference binding %q", id)
			}
		}
		if id == "" || id == "party" || matches != 1 || slices.Contains(ids[:i], id) {
			return fmt.Errorf("unknown or duplicate reference owner %q", id)
		}
	}
	for _, name := range []string{"internal/web/module_party.go", "internal/platform/sqlite/module_party.go", "internal/shared/partyref/ref.go", "internal/shared/partyref/reconcile.go"} {
		raw, err := fs.ReadFile(root, name)
		if err != nil {
			return err
		}
		if err = checkBoundary(name, raw, ids); err != nil {
			return err
		}
	}
	return nil
}

// Scan parsed literals, ignoring comments and handling raw and escaped strings.
func checkBoundary(name string, src []byte, ids []string) error {
	set := token.NewFileSet()
	file, err := parser.ParseFile(set, name, src, 0)
	if err != nil {
		return err
	}
	ast.Inspect(file, func(n ast.Node) bool {
		if err != nil {
			return false
		}
		lit, ok := n.(*ast.BasicLit)
		if !ok || lit.Kind != token.STRING {
			return true
		}
		value, _ := strconv.Unquote(lit.Value)
		value = strings.ToLower(value)
		if slices.Contains(ids, value) || value == "party" || strings.Contains(value, "identity_members") || strings.Contains(value, "customer_customers") || strings.Contains(value, "/extensions/party/") || strings.HasPrefix(value, "carvanak/internal/") && !strings.HasPrefix(value, "carvanak/internal/shared/") && value != "carvanak/internal/identity" {
			err = fmt.Errorf("%s: direct owner/provider dependency, use a registered port", set.Position(n.Pos()))
		}
		return true
	})
	return err
}
func auditHost() error { return auditRefs(os.DirFS("."), sqlite.ReferenceConsumers()) }
