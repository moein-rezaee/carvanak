package main

import (
	"carvanak/cmd/internal/fieldcoverage"
	"carvanak/cmd/internal/plugindev"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/web"
	"encoding/json"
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
	return fieldcoverage.Scan(raw)
}
func fields(p plugindev.Project, mode string, out io.Writer) error {
	dir := p.Dir
	policy := filepath.Join(dir, "fields.json")
	if mode == "gate" {
		if _, err := os.Stat(policy); os.IsNotExist(err) && !p.FieldCoverage {
			return nil
		}
	}
	uses, err := inventory(p)
	if err != nil {
		return err
	}
	if mode == "scan" {
		return json.NewEncoder(out).Encode(uses)
	}
	return fieldcoverage.Check(policy, uses, out, mode)
}
