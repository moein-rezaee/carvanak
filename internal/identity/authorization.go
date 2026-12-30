package identity

import (
	"context"
	"errors"
	"slices"
	"strings"

	"github.com/google/uuid"
)

// Delegable excludes owner-only modules. The caller supplies the installation's active module set.
func Delegable(id string) bool {
	return id != "" && id != "identity" && id != "integration" && id != "theme" && id != "users"
}

// Allows evaluates a staff grant for an already enabled module. Write implies read.
func Allows(scopes []string, id string, write bool) bool {
	if !Delegable(id) {
		return false
	}
	readKey, writeKey := id+".read", id+".write"
	var state accessBits
	for _, scope := range scopes {
		state = state.add(scope, readKey, writeKey)
	}
	return state&canWrite != 0 || !write && state&canRead != 0
}

type accessBits uint8

const (
	canRead accessBits = 1 << iota
	canWrite
)

// A permission decision depends only on the two grants for the requested module.
func (state accessBits) add(scope, readKey, writeKey string) accessBits {
	switch scope {
	case readKey:
		return state | canRead
	case writeKey:
		return state | canWrite
	}
	return state
}

// prepareRole normalizes a role before loading its previously assigned scopes.
func prepareRole(v *Role, remove bool) bool {
	v.Name = strings.TrimSpace(v.Name)
	if v.ID == "" && !remove {
		v.ID = uuid.NewString()
	}
	return v.ID != UnassignedRole && uuid.Validate(v.ID) == nil && !strings.EqualFold(v.Name, "SuperAdmin") && !strings.EqualFold(v.Name, "owner") && v.Name != "" && len(v.Name) <= 150 && len(v.Scopes) > 0 && len(v.Scopes) <= 64
}

// validGrants preserves an existing grant while a module is disabled but
// never allows a new grant to be assigned to that module.
func validGrants(requested, existing []string, enabled func(string) bool, permissions map[string]bool) bool {
	for _, scope := range requested {
		if strings.HasPrefix(scope, "plugin.") && strings.Count(scope, ".") == 2 && (permissions[scope] || slices.Contains(existing, scope)) {
			continue
		}
		id, op, _ := strings.Cut(scope, ".")
		if !Delegable(id) || (op != "read" && op != "write") || (!enabled(id) && !slices.Contains(existing, scope)) {
			return false
		}
	}
	return true
}

var ErrDirectoryUnavailable = errors.New("role directory unavailable")

// ManageRole keeps reserved roles and previous grants under one policy.
func ManageRole(ctx context.Context, store RoleStore, role Role, remove bool, enabled func(string) bool) error {
	return ManageRoleWithPermissions(ctx, store, role, remove, enabled, nil)
}
func ManageRoleWithPermissions(ctx context.Context, store RoleStore, role Role, remove bool, enabled func(string) bool, permissions map[string]bool) error {
	if !prepareRole(&role, remove) {
		return Invalid
	}
	prior, err := store.RoleByID(ctx, role.ID)
	if err != nil {
		return ErrDirectoryUnavailable
	}
	var previous []string
	if prior != nil {
		if prior.ID != role.ID {
			return ErrDirectoryUnavailable
		}
		previous = prior.Scopes
	}
	if !validGrants(role.Scopes, previous, enabled, permissions) {
		return Invalid
	}
	return store.SaveRole(ctx, role, remove, prior)
}
