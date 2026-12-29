package identity

import (
	"context"
	"testing"
)

type testRoles struct {
	current Role
	writes  int
	err     error
}

func (r *testRoles) TeamDirectory(context.Context) (Directory, error) {
	return Directory{Roles: []Role{r.current}}, r.err
}
func (r *testRoles) SaveRole(_ context.Context, v Role, _ bool) error {
	r.writes++
	r.current = v
	return nil
}

func TestRoleBoundary(t *testing.T) {
	enabled := func(id string) bool { return id == "order" }
	original := Role{ID: "14d30d0e-02e6-42bb-8434-4d896c5d0422", Name: "operator", Scopes: []string{"catalog.read"}}
	store := &testRoles{current: original}
	for _, scope := range []string{"identity.read", "integration.write", "theme.read", "catalog.write", "order.admin", "order", "order.read.extra", "unknown.write"} {
		v := original
		v.Scopes = []string{scope}
		if ManageRole(t.Context(), store, v, false, enabled) != Invalid {
			t.Fatal(scope)
		}
	}
	for _, name := range []string{" Owner ", "superADMIN", " "} {
		v := original
		v.Name = name
		if ManageRole(t.Context(), store, v, false, enabled) != Invalid {
			t.Fatal(name)
		}
	}
	reserved := original
	reserved.ID = UnassignedRole
	if ManageRole(t.Context(), store, reserved, true, enabled) != Invalid || store.writes != 0 {
		t.Fatal("reserved or invalid role persisted")
	}
	store.err = Invalid
	if ManageRole(t.Context(), store, original, false, enabled) != ErrDirectoryUnavailable || store.writes != 0 {
		t.Fatal("directory failure")
	}
	store.err = nil
	original.Scopes = []string{"catalog.read", "order.write"}
	if err := ManageRole(t.Context(), store, original, false, enabled); err != nil || store.writes != 1 {
		t.Fatal(err)
	}
	if !Allows(store.current.Scopes, "order", false) || Allows([]string{"order.read"}, "order", true) {
		t.Fatal("grant semantics")
	}
}

func TestExactPermissionTransitions(t *testing.T) {
	for state := accessBits(0); state < 4; state++ {
		for scope, added := range map[string]accessBits{"order.read": canRead, "order.write": canWrite, "order.other": 0, "other.write": 0} {
			if got := state.add(scope, "order.read", "order.write"); got != state|added {
				t.Fatal(state, scope, got)
			}
		}
	}
}
