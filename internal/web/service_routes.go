package web

import (
	"encoding/json"
	"net/http"
	"slices"
	"strings"
)

// MountService uses only the installed operation list. No session middleware,
// storefront or administrative pages are exposed by the service listener.
func MountService(mux *http.ServeMux, module string, bind func(string, string) http.Handler) {
	routes, _ := registered.plan()
	for _, route := range routes {
		if strings.HasPrefix(route.Key, module+".") {
			mux.Handle(route.Pattern, bind(route.Key, route.Permission))
		}
	}
}

// ServiceSpec derives an offline, private contract without modifying the
// session-based OpenAPI document displayed by the panel.
func ServiceSpec(module string) ([]byte, error) {
	var spec map[string]any
	if err := json.Unmarshal(registered.specs[module], &spec); err != nil {
		return nil, err
	}
	spec["info"].(map[string]any)["description"] = "Internal HTTPS service. Only the authenticated panel issues the two operation-bound credentials. Browser cookies are rejected."
	spec["components"].(map[string]any)["securitySchemes"] = map[string]any{
		"serviceToken": map[string]string{"type": "http", "scheme": "bearer", "bearerFormat": "JWT"},
		"delegation":   map[string]string{"type": "apiKey", "in": "header", "name": "Carvanak-Delegation", "description": "Separate grant for IAM, bound to the same request."},
	}
	responses := spec["components"].(map[string]any)["responses"].(map[string]any)
	for name, detail := range map[string]string{"Problem401": serviceAuthDetail, "Problem403": serviceScopeDetail} {
		obj, ok := responses[name].(map[string]any)
		if !ok {
			continue
		}
		obj["description"] = detail
		obj["content"].(map[string]any)["application/problem+json"].(map[string]any)["example"].(map[string]any)["detail"] = detail
	}
	requirement := []map[string][]string{{"serviceToken": {}, "delegation": {}}}
	spec["security"] = requirement
	for _, path := range spec["paths"].(map[string]any) {
		for _, operation := range path.(map[string]any) {
			op := operation.(map[string]any)
			op["security"] = requirement
			if params, ok := op["parameters"].([]any); ok {
				op["parameters"] = slices.DeleteFunc(params, func(v any) bool { p := v.(map[string]any); return p["in"] == "header" && p["name"] == "X-Carvanak" })
			}
		}
	}
	return json.MarshalIndent(spec, "", "  ")
}
