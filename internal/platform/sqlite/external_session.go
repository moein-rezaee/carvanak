package sqlite

import (
	"carvanak/internal/identity"
	"context"
)

// StartLinkedStaff is called only after an explicitly linked OIDC identity has been verified.
func (d DB) StartLinkedStaff(ctx context.Context, id string, key [32]byte, exp int64) error {
	if _, err := d.ExecContext(ctx, "DELETE FROM identity_staff_sessions WHERE expires<=unixepoch()"); err != nil {
		return err
	}
	res, err := d.ExecContext(ctx, "INSERT INTO identity_staff_sessions SELECT ?,id,? FROM identity_members WHERE id=? AND active=1", key[:], exp, id)
	if err != nil {
		return err
	}
	if n, e := res.RowsAffected(); e != nil || n != 1 {
		return identity.Invalid
	}
	return nil
}
