// Package scalarcheck checks response documentation shared by CI and the development CLI.
package scalarcheck

import (
	"encoding/json"
	"errors"
	"fmt"
	"regexp"
	"sort"
	"strings"
)

// Responses returns legacy gaps separately so only the historical CI test
// can allowlist them. New releases must have zero gaps.
func Responses(file string, raw []byte) ([]string, error) {
	var failures []error
	report := func(parts ...any) { failures = append(failures, errors.New(strings.TrimSpace(fmt.Sprintln(parts...)))) }
	var gaps []string
	namePattern := regexp.MustCompile("^[A-Z][A-Za-z0-9]{0,30}$")
	type response struct {
		Ref         string `json:"$ref"`
		Description string
		StatusOnly  bool `json:"x-status-only"`
		Content     map[string]struct{ Schema, Example, Examples json.RawMessage }
	}
	var spec struct {
		Paths      map[string]map[string]json.RawMessage
		Components struct{ Responses map[string]response }
	}
	if err := json.Unmarshal(raw, &spec); err != nil {
		return nil, err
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
				report(key, "missing responses")
				continue
			}
			if file == "plugin-api.json" && (!namePattern.MatchString(op.Summary) || op.Summary != op.OperationID) {
				report(key, "expected a short PascalCase summary")
			}
			var missing []string
			for code, r := range op.Responses {
				if r.Ref != "" {
					name, ok := strings.CutPrefix(r.Ref, "#/components/responses/")
					if !ok {
						report(key, code, "unsupported response ref")
						continue
					}
					r = spec.Components.Responses[name]
				}
				if strings.TrimSpace(r.Description) == "" {
					report(key, code, "missing description or unresolved reference")
				}
				if code == "204" || code == "304" || method == "head" || r.StatusOnly {
					if len(r.Content) > 0 {
						report(key, code, "body forbidden")
					}
					continue
				}
				if len(r.Content) == 0 {
					missing = append(missing, code)
				}
				for mime, media := range r.Content {
					if len(media.Schema)+len(media.Example)+len(media.Examples) == 0 {
						report(key, code, mime, "missing schema or example")
					}
				}
			}
			if len(missing) > 0 {
				sort.Strings(missing)
				gaps = append(gaps, key+" "+strings.Join(missing, " "))
			}
		}
	}
	sort.Strings(gaps)
	return gaps, errors.Join(failures...)
}
