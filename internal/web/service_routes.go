package web

import (
	"encoding/json"
	"errors"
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

const IAMPrefix = "/internal/iam"

func IAMScope(module string) string { return "iam." + module }

type serviceDocs struct{ DirectoryOperation string }

func (r registry) serviceProfile(id string) *serviceDocs {
	for _, m := range r.modules {
		if m.ID == id && m.Contribution != nil {
			return m.Contribution.ServiceDocs
		}
	}
	return nil
}

// ServiceSpec shares the same projection as the owner-only Scalar view.
func ServiceSpec(module string) ([]byte, error) {
	return privateSpec(module, registered.serviceProfile(module), false)
}
func privateSpec(module string, profile *serviceDocs, iam bool) ([]byte, error) {
	if profile == nil {
		return nil, errors.New("service contract not registered")
	}
	var spec map[string]any
	if err := json.Unmarshal(registered.specs[module], &spec); err != nil {
		return nil, err
	}
	info := spec["info"].(map[string]any)
	title := info["title"].(string)
	info["title"] = title + " · Standalone API"
	info["description"] = "JWT Bearer + Carvanak-Delegation. Documentation only. Do not enter real credentials.\n\n### How to obtain a token\n\n1. Sign in as the shop owner and run the operation through the panel API.\n2. In remote mode the panel signs two 30-second grants for this exact method, URL and body. It sends the service JWT in `Authorization: Bearer` and the IAM grant in `Carvanak-Delegation`.\n3. There is no public token endpoint. The browser never receives these tokens. Local mode uses the session directly. There is no curl command to mint this JWT. Use the panel API with your local cookie jar or OIDC session. Never extract browser credentials."
	spec["servers"] = []map[string]string{{"url": "https://" + module + ".invalid"}}
	spec["components"].(map[string]any)["securitySchemes"] = map[string]any{
		"serviceToken": map[string]string{"type": "http", "scheme": "bearer", "bearerFormat": "JWT"},
		"delegation":   map[string]string{"type": "apiKey", "in": "header", "name": "Carvanak-Delegation", "description": "Separate grant for IAM, bound to the same request."},
	}
	responses, _ := spec["components"].(map[string]any)["responses"].(map[string]any)
	for name, code := range map[string]string{"Problem401": "unauthorized", "Problem403": "forbidden"} {
		title, detail := localizedProblem(registered.messagesFor(module), "", "service.", code)
		obj, ok := responses[name].(map[string]any)
		if !ok {
			continue
		}
		obj["description"] = detail
		content, _ := obj["content"].(map[string]any)
		media, _ := content["application/problem+json"].(map[string]any)
		example, _ := media["example"].(map[string]any)
		if example != nil {
			example["detail"] = detail
			if _, ok := example["messageFa"]; ok {
				example["title"], example["messageFa"] = title, detail
			}
			if iam {
				if path, ok := example["instance"].(string); ok {
					example["instance"] = IAMPrefix + path
				}
			}
		}
	}
	requirement := []map[string][]string{{"serviceToken": {}, "delegation": {}}}
	if iam {
		info["title"] = title + " · Service-to-service API"
		info["description"] = "OAuth 2.0 Client Credentials + Carvanak-Delegation. Documentation only. Never enter client secrets in Scalar.\n\n### How to obtain a token\n\n1. On the service host, POST to the configured `TokenURL` with HTTP Basic client authentication using `ClientID` and the secret from `SecretEnv`.\n2. Send form fields `grant_type=client_credentials`, `scope=" + IAMScope(module) + "` and `resource` set to the configured `IAMURL`.\n3. Send `access_token` as a Bearer token and forward the panel grant in `Carvanak-Delegation`. Service credentials alone cannot act as the owner. Addresses ending in .invalid are examples." + "\n\n### Request a token with curl\n\nRun only on the service host. Use the trusted HTTPS issuer and a private NETRC file (0600) containing its machine name, client ID and secret. Set TOKEN_FILE to a new file in a private directory. Delete it after use. Do not log or paste it into Scalar.\n\n```bash\numask 077\ncurl -fsS --output \"${TOKEN_FILE:?}\" --proto '=https' --netrc-file \"${NETRC:?}\" --data-urlencode 'grant_type=client_credentials' --data-urlencode 'scope=" + IAMScope(module) + "' --data-urlencode \"resource=${IAMURL:?}\" \"${TOKEN_URL:?}\"\n```"
		spec["servers"] = []map[string]string{{"url": "https://iam.invalid"}}
		schemes := spec["components"].(map[string]any)["securitySchemes"].(map[string]any)
		delete(schemes, "serviceToken")
		scope := IAMScope(module)
		schemes["oauth2"] = map[string]any{"type": "oauth2", "flows": map[string]any{"clientCredentials": map[string]any{"tokenUrl": "https://issuer.invalid/token", "scopes": map[string]string{scope: "Call IAM for " + module}}}}
		requirement = []map[string][]string{{"oauth2": {scope}, "delegation": {}}}
		paths := map[string]any{}
		var page any
		for path, methods := range spec["paths"].(map[string]any) {
			paths[IAMPrefix+path] = methods
			get, _ := methods.(map[string]any)["get"].(map[string]any)
			if profile.DirectoryOperation != "" && get["operationId"] == profile.DirectoryOperation {
				page = get["responses"].(map[string]any)["200"]
			}
		}
		if profile.DirectoryOperation != "" && page == nil {
			return nil, errors.New("missing IAM directory response")
		}
		if page != nil {
			for _, methods := range paths {
				if get, ok := methods.(map[string]any)["get"].(map[string]any); ok {
					responses := get["responses"].(map[string]any)
					responses["200"] = page
					delete(responses, "404")
				}
			}
		}
		spec["paths"] = paths
	}
	spec["security"] = requirement
	for _, path := range spec["paths"].(map[string]any) {
		for _, operation := range path.(map[string]any) {
			op := operation.(map[string]any)
			op["security"] = requirement
			if params, ok := op["parameters"].([]any); ok {
				op["parameters"] = slices.DeleteFunc(params, func(v any) bool { p, _ := v.(map[string]any); return p["in"] == "header" && p["name"] == "X-Carvanak" })
			}
		}
	}
	return json.MarshalIndent(spec, "", "  ")
}
