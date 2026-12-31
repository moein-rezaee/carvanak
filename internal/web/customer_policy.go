package web

import (
	"carvanak/internal/identity"
	"encoding/json"
	"net/http"
	"slices"
	"strings"
)

// Only staff operations can become IAM grants. Never delegate a shopper's
// identity, public access or diagnostic claims through the role editor.
func (rt customerRoute) grant() string {
	if rt.Kind == "Me" || !strings.HasPrefix(rt.Permission, "Customer.") {
		return ""
	}
	return "plugin.customer." + strings.ToLower(strings.ReplaceAll(strings.TrimPrefix(rt.Permission, "Customer."), ".", "-"))
}

// CustomerAPI exposes the installed data API without registering admin pages,
// login, theme rendering or team-management endpoints. Bind one shop per handler.
func CustomerAPI(service customerOperations, sessions identity.Store, staff staffSessionPorts, policy identity.StaffPolicy, verify CustomerVerifier) http.Handler {
	if _, managed := service.(ManagedCustomers); !managed && !Enabled("customer") {
		return http.NotFoundHandler()
	}
	mux := http.NewServeMux()
	handler := customerRoutesHandler(service, verify, ownerSession(sessions), http.NotFound, true)
	mux.HandleFunc("/v1/api/", func(w http.ResponseWriter, r *http.Request) {
		if !currentRegistry(r).has("customer") {
			http.NotFound(w, r)
			return
		}
		if staffAuthorized(r) && r.Method != "GET" && r.Method != "HEAD" {
			audit(staff, w, r, "customer."+r.Method, handler)
			return
		}
		handler(w, r)
	})
	rules := http.NewServeMux()
	rules.Handle("/v1/api/", mux)
	return sessionAccess(mux, staff, policy, rules)
}
func (rt customerRoute) contractPermission() string {
	switch rt.Permission {
	case "Anonymous":
		return "public"
	case "Authenticated":
		return "authenticated"
	}
	if rt.Kind == "Me" {
		return "customer.self"
	}
	return rt.grant()
}
func (rt customerRoute) path() string { return "/v1/api/" + strings.ReplaceAll(rt.Path, ":guid}", "}") }

var customerPatterns = func() map[string]customerRoute {
	m := map[string]customerRoute{}
	for _, rt := range customerRoutes {
		m[rt.Method+" "+rt.path()] = rt
	}
	return m
}()

var customerGrantKeys = func() []string {
	var grants []string
	for _, rt := range customerRoutes {
		if key := rt.grant(); key != "" {
			grants = append(grants, key)
		}
	}
	return grants
}()

func (rt customerRoute) staffAllowed(scopes []string) bool {
	if rt.Kind == "Me" || rt.Permission == "Authenticated" {
		return false
	}
	return identity.Allows(scopes, "customer", rt.Method != "GET") || (rt.grant() != "" && slices.Contains(scopes, rt.grant()))
}
func customerDocsAllowed(scopes []string) bool {
	for _, rt := range customerRoutes {
		if rt.staffAllowed(scopes) {
			return true
		}
	}
	return false
}
func customerStaffSpec(raw []byte, scopes []string) ([]byte, error) {
	var doc map[string]json.RawMessage
	if err := json.Unmarshal(raw, &doc); err != nil {
		return nil, err
	}
	var paths map[string]map[string]json.RawMessage
	if err := json.Unmarshal(doc["paths"], &paths); err != nil {
		return nil, err
	}
	for path, methods := range paths {
		for method := range methods {
			rt, ok := customerPatterns[strings.ToUpper(method)+" "+path]
			if !ok || !rt.staffAllowed(scopes) {
				delete(methods, method)
				continue
			}
			if (rt.Kind == "RealCustomer" || rt.Kind == "LegalCustomer") && (rt.Action == "Create" || rt.Action == "Update") {
				// A staff grant on the parent never grants bulk contact replacement.
				var op map[string]any
				if err := json.Unmarshal(methods[method], &op); err != nil {
					return nil, err
				}
				node := op
				for _, key := range []string{"requestBody", "content", "application/json", "schema", "properties"} {
					node, _ = node[key].(map[string]any)
				}
				delete(node, "contacts")
				responses, _ := op["responses"].(map[string]any)
				delete(responses, "409")
				methods[method], _ = json.Marshal(op)
			}
		}
		if len(methods) == 0 {
			delete(paths, path)
		}
	}
	doc["paths"], _ = json.Marshal(paths)
	return json.Marshal(doc)
}

func (p CustomerIdentity) allows(rt customerRoute) bool {
	if rt.Permission == "Authenticated" || rt.Permission == "Anonymous" || slices.Contains(p.Permissions, rt.Permission) {
		return true
	}
	for _, claim := range p.Scopes {
		for _, scope := range strings.Fields(claim) {
			switch scope {
			case "customer.read":
				if rt.Permission == "Customer.Customer.GetPaged" || rt.Permission == "Customer.Customer.GetByPhone" {
					return true
				}
			case "customer.write":
				if rt.Permission == "Customer.RealCustomer.Create" {
					return true
				}
			case "customer.self":
				if rt.Kind == "Me" || (rt.Method == "GET" && (rt.Kind == "Country" || rt.Kind == "Province" || rt.Kind == "City")) {
					return true
				}
			default:
				if scope != "" && scope == rt.grant() {
					return true
				}
			}
		}
	}
	return false
}

// A cookie is never a fallback for a rejected Authorization header.
func (rt customerRoute) authorize(r *http.Request, verify CustomerVerifier, owner catalogAuthenticator) (CustomerIdentity, int) {
	var p CustomerIdentity
	if rt.Permission == "Anonymous" {
		return p, 0
	}
	if len(r.Header.Values("Authorization")) > 1 || (staffAuthorized(r) && len(r.Header.Values("Authorization")) > 0) {
		return p, 401
	}
	if verify != nil {
		if account, ok := verify(r); ok {
			if !account.allows(rt) {
				return p, 403
			}
			return account, 0
		}
	}
	if len(r.Header.Values("Authorization")) != 0 || owner == nil {
		return p, 401
	}
	if _, ok := owner(r); !ok {
		return p, 401
	}
	if rt.Kind == "Me" || (rt.Method != "GET" && r.Header.Get("X-Carvanak") != "1") {
		return p, 403
	}
	if staffAuthorized(r) {
		if !rt.staffAllowed(staffScopes(r)) {
			return p, 403
		}
		return p, 0
	}
	return CustomerIdentity{Role: "SuperAdmin", localOwner: true}, 0
}

// WithCustomerAPI preserves unrelated APIs sharing the legacy prefix.
func WithCustomerAPI(next http.Handler, service customerOperations, sessions identity.Store, staff staffSessionPorts, policy identity.StaffPolicy, verify CustomerVerifier) http.Handler {
	api := CustomerAPI(service, sessions, staff, policy, verify)
	kinds := map[string]bool{}
	for _, rt := range customerRoutes {
		kinds[strings.ToLower(rt.Kind)] = true
	}
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		path, ok := strings.CutPrefix(r.URL.Path, "/v1/api/")
		kind, _, _ := strings.Cut(path, "/")
		if ok && kinds[strings.ToLower(kind)] {
			api.ServeHTTP(w, r)
			return
		}
		next.ServeHTTP(w, r)
	})
}
