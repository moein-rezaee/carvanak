package sqlite

import (
	"carvanak/internal/identity"
	"context"
	"database/sql"
	"encoding/json"
)

func staffGrants(ctx context.Context, tx *sql.Tx, id string) ([]string, error) {
	var raw string
	var held []string
	if tx.QueryRowContext(ctx, "SELECT r.scopes FROM identity_members m JOIN identity_roles r ON r.id=m.role WHERE m.id=? AND m.active=1", id).Scan(&raw) != nil || json.Unmarshal([]byte(raw), &held) != nil {
		return nil, identity.ErrDelegation
	}
	return identity.EffectiveStaffGrants(ctx, id, held), nil
}

// Recheck actor and both roles in the same snapshot as the mutation.
func checkDelegation(ctx context.Context, tx *sql.Tx, a identity.StaffAction) error {
	if a.Actor == "owner" {
		return nil
	}
	held, err := staffGrants(ctx, tx, a.Actor)
	if err != nil || !identity.MayManage(held, a) {
		return identity.ErrDelegation
	}
	for _, id := range []string{a.RoleID, a.NextRole} {
		if id == "" {
			continue
		}
		var raw string
		var scopes []string
		if tx.QueryRowContext(ctx, "SELECT scopes FROM identity_roles WHERE id=?", id).Scan(&raw) != nil || json.Unmarshal([]byte(raw), &scopes) != nil || !identity.Covers(held, scopes) {
			return identity.ErrDelegation
		}
	}
	return nil
}
