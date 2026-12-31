package sqlite

import (
	"carvanak/internal/identity"
	"context"
	"database/sql"
	"errors"
)

func (d DB) CurrentParty(ctx context.Context, sub string) (out identity.PartyRef, err error) {
	err = d.QueryRowContext(ctx, "SELECT party,version FROM identity_party_events WHERE subject=? ORDER BY version DESC LIMIT 1", sub).Scan(&out.ID, &out.Version)
	if errors.Is(err, sql.ErrNoRows) {
		err = nil
	}
	return
}

func (d DB) CommitParty(ctx context.Context, owner, session [32]byte, subject string, c identity.PartyChange, fence int64) (identity.PartyRef, error) {
	var zero identity.PartyRef
	tx, err := d.BeginTx(ctx, nil)
	if err != nil {
		return zero, err
	}
	defer tx.Rollback()
	var valid bool
	err = tx.QueryRowContext(ctx, `SELECT EXISTS(SELECT 1 FROM identity_sessions WHERE hash=? AND expires>unixepoch())
 AND EXISTS(SELECT 1 FROM identity_customer_sessions s JOIN identity_shopper_sessions b USING(hash) WHERE hash=? AND b.subject=? AND s.expires>unixepoch())`, owner[:], session[:], subject).Scan(&valid)
	if err != nil {
		return zero, err
	}
	if !valid {
		return zero, identity.Invalid
	}
	var prior, party string
	var version int64
	err = tx.QueryRowContext(ctx, "SELECT subject,party,version FROM identity_party_events WHERE request=?", c.RequestID).Scan(&prior, &party, &version)
	if err == nil {
		if prior != subject || party != c.PartyID || version != c.Expected+1 {
			return zero, identity.ErrLinkConflict
		}
		return identity.PartyRef{ID: party, Version: version}, nil
	}
	if !errors.Is(err, sql.ErrNoRows) {
		return zero, err
	}
	if c.PartyID != "" {
		gone, err := removedParty(ctx, tx, c.PartyID)
		if err != nil {
			return zero, err
		}
		if gone {
			return zero, identity.ErrLinkConflict
		}
	}
	res, err := tx.ExecContext(ctx, `INSERT INTO identity_party_events(subject,party,request,version,actor)
 SELECT ?,?,?,?,'owner' WHERE COALESCE((SELECT max(version) FROM identity_party_events WHERE subject=?),0)=?
 AND (?='' OR (SELECT max(revision) FROM core_plugin_log)=?)`, subject, c.PartyID, c.RequestID, c.Expected+1, subject, c.Expected, c.PartyID, fence)
	if err != nil {
		return zero, err
	}
	if n, err := res.RowsAffected(); err != nil || n != 1 {
		return zero, identity.ErrLinkConflict
	}
	return identity.PartyRef{ID: c.PartyID, Version: c.Expected + 1}, tx.Commit()
}

func identityReferences(ctx context.Context, tx *sql.Tx, id string) (int, error) {
	var n int
	err := tx.QueryRowContext(ctx, `SELECT count(*) FROM identity_party_events e WHERE party=? AND version=(SELECT max(version) FROM identity_party_events WHERE subject=e.subject)`, id).Scan(&n)
	return n, err
}
