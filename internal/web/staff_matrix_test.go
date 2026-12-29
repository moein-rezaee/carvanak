package web

import (
	"carvanak/internal/identity"
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"regexp"
	"strings"
	"testing"
)

type matrixStaff struct {
	identity.Team
	scopes []string
}

func (m *matrixStaff) StaffAccess(context.Context, [32]byte) (string, []string, error) {
	return "agent", m.scopes, nil
}
func (m *matrixStaff) RecordAccess(context.Context, identity.Event) error { return nil }

func TestAdminPermissionMatrix(t *testing.T) {
	var routes map[string][]string
	if err := json.Unmarshal(approvedStaffRoutes, &routes); err != nil {
		t.Fatal(err)
	}
	staff := &matrixStaff{}
	mux := http.NewServeMux()
	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		if !staffAuthorized(r) {
			w.WriteHeader(401)
			return
		}
		w.WriteHeader(204)
	})
	handler := TeamAccess(mux, nil, staff)
	params := regexp.MustCompile(`\{[^}]+\}`)
	cases := 0
	for module, patterns := range routes {
		if !Enabled(module) {
			continue
		}
		// Other grants cannot change the result. Test all four local states
		// against all four states of every other module, including reserved ones.
		for _, other := range registered.modules {
			// The diagonal exercises all other modules simultaneously.
			for mask := 0; mask < 16; mask++ {
				staff.scopes = []string{}
				for bit, scope := range []string{module + ".read", module + ".write", other.ID + ".read", other.ID + ".write"} {
					if mask&(1<<bit) != 0 {
						if bit >= 2 && other.ID == module {
							for _, peer := range registered.modules {
								if peer.ID != module && identity.Delegable(peer.ID) {
									staff.scopes = append(staff.scopes, peer.ID+scope[len(module):])
								}
							}
						} else {
							staff.scopes = append(staff.scopes, scope)
						}
					}
				}
				for _, pattern := range patterns {
					method, path, _ := strings.Cut(pattern, " ")
					for _, csrf := range []bool{false, true} {
						r := httptest.NewRequest(method, params.ReplaceAllString(path, "sample"), nil)
						r.AddCookie(&http.Cookie{Name: "carvanak", Value: "test"})
						if csrf {
							r.Header.Set("X-Carvanak", "1")
						}
						w := httptest.NewRecorder()
						handler.ServeHTTP(w, r)
						want := 403
						if method == "GET" && mask&3 != 0 || method != "GET" && csrf && mask&2 != 0 {
							want = 204
						}
						if w.Code != want {
							t.Fatalf("%s %s mask=%d csrf=%v got %d want %d", pattern, other.ID, mask, csrf, w.Code, want)
						}
						cases++
					}
				}
			}
		}
	}
	if cases == 0 {
		t.Fatal("empty matrix")
	}
	t.Logf("%d staff route checks", cases)
	for _, id := range []string{"identity", "theme", "integration"} {
		if granted([]string{id + ".read", id + ".write"}, id, false) || granted([]string{id + ".write"}, id, true) {
			t.Fatal(id)
		}
	}
}

// Exhaust the transition table. Every prefix of any role's scope list
// ends in one of these four states, including repeated or reordered grants.
func TestRoleScopeTransitions(t *testing.T) {
	count := 0
	for _, target := range registered.modules {
		id := target.ID
		for state := 0; state < 4; state++ {
			for _, source := range registered.modules {
				for i, verb := range []string{"read", "write", "unknown"} {
					want := state
					if source.ID == id && i < 2 {
						want |= 1 << i
					}
					grants := []string{source.ID + "." + verb}
					if state&1 != 0 {
						grants = append(grants, id+".read")
					}
					if state&2 != 0 {
						grants = append(grants, id+".write")
					}
					allowed := identity.Delegable(id)
					if granted(grants, id, false) != (allowed && want != 0) || granted(grants, id, true) != (allowed && want&2 != 0) {
						t.Fatalf("%s %d + %s.%s: expected mask %d", id, state, source.ID, verb, want)
					}
					count++
				}
			}
		}
	}
	if count == 0 {
		t.Fatal("empty role transition matrix")
	}
	t.Logf("%d permission transitions", count)
}

func TestDisabledModuleGrantsStayDormant(t *testing.T) {
	old := registered
	defer func() { registered = old }()
	scopes := []string{"customer.write"}
	for _, selection := range []string{"identity,customer", "identity", "identity,customer"} {
		if _, _, err := ConfigureInstallation(selection, "", false); err != nil {
			t.Fatal(err)
		}
		for _, write := range []bool{false, true} {
			if granted(scopes, "customer", write) != (selection != "identity") {
				t.Fatal(selection, write)
			}
		}
	}
}
