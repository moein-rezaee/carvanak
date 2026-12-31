package main

import (
	"carvanak/cmd/internal/fieldcoverage"
	"carvanak/cmd/internal/plugindev"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/web"
	"encoding/json"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"slices"
)

func inventory(p plugindev.Project) ([]fieldcoverage.Use, error) {
	raw := p.API
	if slices.Contains(sqlite.ReferenceConsumers(), p.Package.ID) {
		var err error
		raw, err = web.WithReferenceAPI(raw, p.Package.ID)
		if err != nil {
			return nil, err
		}
	}
	if p.FieldCoverage {
		return fieldcoverage.ScanTyped(raw)
	}
	return fieldcoverage.Scan(raw)
}
func fields(p plugindev.Project, mode string, out io.Writer) error {
	dir := p.Dir
	policy := filepath.Join(dir, "fields.json")
	if mode == "scan" {
		uses, err := inventory(p)
		if err != nil {
			return err
		}
		return json.NewEncoder(out).Encode(uses)
	}
	registry, err := fieldcoverage.LoadRegistry("packaging/ownership.json")
	if err != nil {
		return err
	}
	if mode == "gate" && !registry.Covers(p.Package.ID) {
		if _, err := os.Stat(policy); os.IsNotExist(err) && !p.FieldCoverage {
			return nil
		}
	}
	uses, err := inventory(p)
	if err != nil {
		return err
	}
	return registry.CheckPackage(p.Package.ID, policy, uses, out, mode)
}

func auditOwnership(out io.Writer) error {
	r, err := fieldcoverage.LoadRegistry("packaging/ownership.json")
	if err != nil {
		return err
	}
	for _, id := range r.Packages {
		p, err := plugindev.Load(filepath.Join("packaging", id))
		if err != nil {
			return err
		}
		if p.Package.ID != id || !p.FieldCoverage {
			return fmt.Errorf("ownership enrollment mismatch: %s", id)
		}
		uses, err := inventory(p)
		if err != nil {
			return err
		}
		if err = r.CheckPackage(id, filepath.Join(p.Dir, "fields.json"), uses, out, "audit"); err != nil {
			return err
		}
	}
	_, err = fmt.Fprintf(out, "%d ownership domains verified\n", len(r.Rules))
	return err
}
