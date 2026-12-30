package web

import (
	"carvanak/internal/shared/scalarcheck"
	"encoding/json"
	"fmt"
	"io/fs"
	"regexp"
	"strings"
)

// AuditModule works before a packaging project exists. Read the current source with the same
// registry and response rules as the server and never scaffold a replacement.
func AuditModule(source fs.FS, id string) (int, error) {
	registry, err := readRegistry(source)
	if err != nil {
		return 0, err
	}
	raw, ok := registry.specs[id]
	if !ok {
		return 0, fmt.Errorf("unknown module or missing contract: %s", id)
	}
	return auditContract(id, raw)
}
func auditContract(id string, raw []byte) (int, error) {
	gaps, err := scalarcheck.Responses(id+".openapi.json", raw)
	if err != nil {
		return 0, err
	}
	if len(gaps) > 0 {
		return 0, fmt.Errorf("%d operations have undocumented responses: %s", len(gaps), gaps[0])
	}
	var doc struct {
		Paths map[string]map[string]struct {
			OperationID, Summary string
			Security             json.RawMessage
			Permission           string `json:"x-permission"`
		}
	}
	if err = json.Unmarshal(raw, &doc); err != nil {
		return 0, err
	}
	ids := map[string]bool{}
	short := regexp.MustCompile("^[A-Z][A-Za-z0-9]{0,30}$")
	for path, methods := range doc.Paths {
		for method, op := range methods {
			if op.OperationID == "" || ids[op.OperationID] || op.Summary == "" || op.Permission == "" || !strings.HasPrefix(string(op.Security), "[") {
				return 0, fmt.Errorf("%s %s: missing policy, security, summary or duplicate operation ID", method, path)
			}
			if id == "customer" {
				route, found := customerPatterns[strings.ToUpper(method)+" "+path]
				var schemes []map[string][]string
				if err := json.Unmarshal(op.Security, &schemes); err != nil {
					return 0, err
				}
				expected := map[string]bool{"bearer": true, "session": true}
				if route.Kind == "Me" {
					delete(expected, "session")
				}
				if route.Permission == "Anonymous" {
					clear(expected)
				}
				for _, scheme := range schemes {
					if len(scheme) != 1 {
						return 0, fmt.Errorf("%s %s: ambiguous security scheme", method, path)
					}
					for name, scopes := range scheme {
						if !expected[name] || len(scopes) != 0 {
							return 0, fmt.Errorf("%s %s: unexpected scheme %s", method, path, name)
						}
						delete(expected, name)
					}
				}
				if !found || op.Permission != route.contractPermission() || len(expected) != 0 || !short.MatchString(op.Summary) {
					return 0, fmt.Errorf("%s %s: route and security contract differ", method, path)
				}
			}
			ids[op.OperationID] = true
		}
	}
	if id == "customer" && len(ids) != len(customerRoutes) {
		return 0, fmt.Errorf("incomplete customer API")
	}
	if len(ids) == 0 {
		return 0, fmt.Errorf("empty contract")
	}
	return len(ids), nil
}
