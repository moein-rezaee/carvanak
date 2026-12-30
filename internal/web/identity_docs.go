package web

import (
	"carvanak/internal/identity"
	_ "embed"
	"encoding/json"
	"net/http"
	"strings"
)

//go:embed identity_services.md
var serviceGuide string

// The adapter selected at startup determines capabilities, never a query flag.
func (a PanelAuth) IntegrationDocs(next http.Handler, sessions identity.Store, renderer DocumentationRenderer) http.Handler {
	return integrationDocs(next, sessions, renderer, a.redirect != nil)
}

func authInstructions(view string, external bool) string {
	switch view {
	case "iam":
		return serviceGuide
	case "service":
		return "### H2M · Delegated request\nUse the Panel API sign-in flow. The panel generates a new JWT per call. No reusable token is available to curl."
	}
	if external {
		return "### H2M · OIDC\nSign in interactively through /admin. The callback establishes the session. No password grant or public bearer endpoint is available."
	}
	var source struct {
		Paths map[string]map[string]struct{ Description string }
	}
	if json.Unmarshal(registered.specs["identity"], &source) != nil {
		return ""
	}
	return "### H2M · Session with curl\n" + source.Paths["/login"]["post"].Description
}

func identityReference(raw []byte, external, guide, owner bool) ([]byte, error) {
	var d map[string]any
	if err := json.Unmarshal(raw, &d); err != nil {
		return nil, err
	}
	paths := d["paths"].(map[string]any)
	intro := "Sign in at /admin with your panel account. The browser sends the HttpOnly session cookie automatically. Never paste cookies or credentials into documentation."
	if external {
		for _, p := range []string{"/setup", "/login", "/admin/signup"} {
			delete(paths, p)
		}
		intro = "Open /admin to sign in through the configured OpenID Connect provider. The callback creates a local session for a linked, active account. Local login and registration are disabled."
		paths["/admin"] = map[string]any{"get": map[string]any{"tags": []string{"Authentication"}, "summary": "SignIn", "operationId": "identity_oidc_signin", "security": []any{}, "responses": map[string]any{"200": map[string]string{"description": "Authenticated panel"}, "303": map[string]string{"description": "Redirect to configured provider"}}}}
	}
	if guide {
		names := map[string]string{"/login": "Login", "/logout": "Logout", "/admin/signup": "SignUp", "/admin/api/sessions": "ListSessions", "/admin/api/sessions/others": "RevokeOtherSessions", "/admin": "SignIn"}
		for path, item := range paths {
			if names[path] == "" {
				delete(paths, path)
				continue
			}
			for _, operation := range item.(map[string]any) {
				op := operation.(map[string]any)
				op["summary"] = names[path]
				op["tags"] = []string{"Authentication"}
				if path == "/admin/api/sessions" || path == "/admin/api/sessions/others" {
					op["tags"] = []string{"Sessions"}
				}
			}
		}
		components := d["components"].(map[string]any)
		delete(components, "schemas")
		schemes := components["securitySchemes"].(map[string]any)
		for key := range schemes {
			if key != "owner" {
				delete(schemes, key)
			}
		}
		if owner && registered.serviceProfile("users") != nil {
			intro += "\n\n" + authInstructions("panel", external) + "\n\n" + serviceGuide
		}
	}
	d["info"].(map[string]any)["description"] = intro
	return json.Marshal(d)
}

// Scalar's cookie editor and bearer forms are inappropriate for HttpOnly and
// server-only credentials. This presentation model is never the SDK download.
func scalarPresentation(doc map[string]json.RawMessage) error {
	var components map[string]json.RawMessage
	var paths map[string]map[string]map[string]any
	if err := json.Unmarshal(doc["components"], &components); err != nil {
		return err
	}
	if err := json.Unmarshal(doc["paths"], &paths); err != nil {
		return err
	}
	var responses map[string]any
	if raw := components["responses"]; raw != nil {
		if err := json.Unmarshal(raw, &responses); err != nil {
			return err
		}
	}
	delete(components, "securitySchemes")
	delete(doc, "security")
	for _, methods := range paths {
		for _, op := range methods {
			delete(op, "security")
			// Resolve shared responses only in the display copy, after localization.
			statuses, _ := op["responses"].(map[string]any)
			for status, value := range statuses {
				item, _ := value.(map[string]any)
				ref, _ := item["$ref"].(string)
				if name, ok := strings.CutPrefix(ref, "#/components/responses/"); ok && responses[name] != nil {
					statuses[status] = responses[name]
				}
			}
			if _, empty := statuses["204"]; empty {
				description, _ := op["description"].(string)
				if !strings.Contains(description, "HTTP 204") {
					description += "\n\nHTTP 204 returns no body."
				}
				op["description"] = description + "\n\n```http\nHTTP/1.1 204 No Content\n```"
			}
		}
	}
	doc["components"], _ = json.Marshal(components)
	doc["paths"], _ = json.Marshal(paths)
	return nil
}

func themeName(r *http.Request) string {
	if r.URL.Query().Get("mode") == "dark" {
		return "dark"
	}
	return "light"
}
