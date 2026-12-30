package web

import (
	"encoding/json"
	"os"
	"path/filepath"
	"regexp"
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
	namePattern := regexp.MustCompile("^[A-Z][A-Za-z0-9]{0,30}$")
	var gaps []string
	type response struct {
		Ref         string `json:"$ref"`
		Description string
		StatusOnly  bool `json:"x-status-only"`
		Content     map[string]struct{ Schema, Example, Examples json.RawMessage }
	}
	for _, file := range files {
		raw, err := os.ReadFile(file)
		if err != nil {
			t.Fatal(err)
		}
		var spec struct {
			Paths      map[string]map[string]json.RawMessage
			Components struct{ Responses map[string]response }
		}
		if err := json.Unmarshal(raw, &spec); err != nil {
			t.Fatal(file, err)
		}
		for path, methods := range spec.Paths {
			for method, data := range methods {
				switch method {
				case "get", "post", "put", "patch", "delete", "head", "options", "trace":
				default:
					continue
				}
				key := strings.TrimSuffix(file, ".openapi.json") + " " + method + " " + path
				var op struct {
					Summary, OperationID string
					Responses            map[string]response
				}
				if json.Unmarshal(data, &op) != nil || len(op.Responses) == 0 {
					t.Error(key, "missing responses")
					continue
				}
				if file == "plugin-api.json" && (!namePattern.MatchString(op.Summary) || op.Summary != op.OperationID) {
					t.Error(key, "expected a short PascalCase summary")
				}
				var missing []string
				for code, r := range op.Responses {
					if r.Ref != "" {
						name, ok := strings.CutPrefix(r.Ref, "#/components/responses/")
						if !ok {
							t.Error(key, code, "unsupported response ref")
							continue
						}
						r = spec.Components.Responses[name]
					}
					if strings.TrimSpace(r.Description) == "" {
						t.Error(key, code, "missing description or unresolved reference")
					}
					if code == "204" || code == "304" || method == "head" || r.StatusOnly {
						if len(r.Content) > 0 {
							t.Error(key, code, "body forbidden")
						}
						continue
					}
					if len(r.Content) == 0 {
						missing = append(missing, code)
					}
					for mime, media := range r.Content {
						if len(media.Schema)+len(media.Example)+len(media.Examples) == 0 {
							t.Error(key, code, mime, "missing schema or example")
						}
					}
				}
				if len(missing) > 0 {
					sort.Strings(missing)
					gaps = append(gaps, key+" "+strings.Join(missing, " "))
				}
			}
		}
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
