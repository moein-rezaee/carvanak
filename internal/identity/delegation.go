package identity

import (
	"context"
	"errors"
	"slices"
)

var ErrDelegation = errors.New("staff delegation denied")

type staffPrincipal struct{}

// WithStaffPrincipal carries the authenticated principal across the registration
// and directory ports. No request payload may supply this value.
func WithStaffPrincipal(ctx context.Context, p StaffPrincipal) context.Context {
	return context.WithValue(ctx, staffPrincipal{}, p)
}
func StaffPrincipalID(ctx context.Context) string {
	if p, ok := ctx.Value(staffPrincipal{}).(StaffPrincipal); ok {
		return p.Actor
	}
	return "owner"
}

func Covers(held, required []string) bool {
	for _, key := range required {
		if !slices.Contains(held, key) {
			return false
		}
	}
	return true
}

func MayManage(held []string, a StaffAction) bool {
	if a.Actor == "" || a.Actor == a.ID || a.ID == "owner" || a.NextStatus != "" {
		return false
	}
	key := a.Action
	switch key {
	case "create", "approve", "profile", "suspend":
	case "activate":
		if a.NextRole != a.RoleID && !slices.Contains(held, "plugin.users.assign-role") {
			return false
		}
	case "role":
		key = "assign-role"
	case "password":
		key = "reset-password"
	default:
		return false
	}
	return slices.Contains(held, "plugin.users."+key)
}

// EffectiveStaffGrants intersects provider policy with the current database snapshot.
func EffectiveStaffGrants(ctx context.Context, id string, current []string) []string {
	p, ok := ctx.Value(staffPrincipal{}).(StaffPrincipal)
	if !ok || p.Actor != id {
		return nil
	}
	return slices.DeleteFunc(current, func(k string) bool { return !slices.Contains(p.Grants, k) })
}
