package web

import (
	"carvanak/internal/shared/scalarcheck"
	"os"
	"path/filepath"

	"sort"
	"strings"
	"testing"
)

// An undocumented payload is different from an intentionally empty response.
// Keep exceptions at method/path/status granularity until legacy contracts migrate.
func TestScalarResponseContracts(t *testing.T) {
	files, err := filepath.Glob("*.openapi.json")
	if err != nil || len(files) == 0 {
		t.Fatal("missing OpenAPI contracts", err)
	}
	files = append(files, "plugin-api.json")
	var gaps []string
	for _, file := range files {
		raw, err := os.ReadFile(file)
		if err != nil {
			t.Fatal(err)
		}
		missing, err := scalarcheck.Responses(file, raw)
		if err != nil {
			t.Error(err)
		}
		gaps = append(gaps, missing...)
	}
	allowed, err := os.ReadFile("testdata/legacy-response-gaps.txt")
	if err != nil {
		t.Fatal(err)
	}
	sort.Strings(gaps)
	for _, gap := range gaps {
		if !strings.Contains("\n"+string(allowed), "\n"+gap+"\n") {
			t.Error("undocumented response; add payload or verified x-status-only", gap)
		}
	}
	if strings.Join(gaps, "\n") != strings.TrimSpace(string(allowed)) {
		t.Error("legacy response gaps changed; remove resolved exceptions, never expand the baseline")
	}
}
