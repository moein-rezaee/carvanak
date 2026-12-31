package sqlite

import (
	"carvanak/internal/shared/partyref"
	"context"
	"database/sql"
	"errors"
)

func referenceSchema(tx *sql.Tx) error {
	_, err := tx.Exec(` CREATE TABLE IF NOT EXISTS module_create_receipts(request TEXT PRIMARY KEY,fingerprint TEXT NOT NULL,record TEXT NOT NULL); CREATE TABLE IF NOT EXISTS module_party_events(module TEXT NOT NULL,record TEXT NOT NULL,party TEXT NOT NULL,version INTEGER NOT NULL,request TEXT NOT NULL UNIQUE,actor TEXT NOT NULL,created INTEGER NOT NULL DEFAULT(unixepoch()),PRIMARY KEY(module,record,version));`)
	if err != nil {
		return err
	}
	return reconcileSchema(tx)
}

type partyLinkStore struct {
	DB
	module string
	bind   bindRecords
}

func (d partyLinkStore) References(ctx context.Context, ids []string) ([]partyref.Ref, error) {
	if len(ids) == 0 {
		return []partyref.Ref{}, nil
	}
	tx, err := d.BeginTx(ctx, nil)
	if err != nil {
		return nil, err
	}
	defer tx.Rollback()
	kinds, err := d.bind(tx).Kinds(ctx, ids)
	if err != nil {
		return nil, err
	}
	params, args := recordParams(ids)
	rows, err := tx.QueryContext(ctx, `SELECT record,party,max(version) FROM module_party_events WHERE module=? AND record IN (`+params+`) GROUP BY record`, append([]any{d.module}, args...)...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	refs := []partyref.Ref{}
	for rows.Next() {
		var r partyref.Ref
		if err = rows.Scan(&r.ID, &r.Party, &r.Version); err != nil {
			return nil, err
		}
		if kinds[r.ID] != "" {
			refs = append(refs, r)
		}
	}
	return refs, rows.Err()
}
func (d partyLinkStore) ChangeReference(ctx context.Context, owner [32]byte, c partyref.Change, kind string, fence int64) (partyref.Ref, error) {
	module := d.module
	var zero partyref.Ref
	tx, err := d.BeginTx(ctx, nil)
	if err != nil {
		return zero, err
	}
	defer tx.Rollback()
	var valid bool
	if err = tx.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM identity_sessions WHERE hash=? AND expires>unixepoch()) AND (SELECT max(revision) FROM core_plugin_log)=?", owner[:], fence).Scan(&valid); err != nil {
		return zero, err
	}
	if !valid {
		return zero, partyref.Conflict
	}
	kinds, err := d.bind(tx).Kinds(ctx, []string{c.ID})
	if err != nil {
		return zero, err
	}
	actual := kinds[c.ID]
	if actual == "" || (*c.Party != "" && kind != actual) {
		return zero, partyref.Conflict
	}
	next := partyref.Ref{ID: c.ID, Party: *c.Party, Version: *c.Expected + 1}
	var prev partyref.Ref
	var scope string
	err = tx.QueryRowContext(ctx, "SELECT module,record,party,version FROM module_party_events WHERE request=?", c.Request).Scan(&scope, &prev.ID, &prev.Party, &prev.Version)
	if err == nil {
		if scope == module && prev == next {
			return prev, nil
		}
		return zero, partyref.Conflict
	}
	if !errors.Is(err, sql.ErrNoRows) {
		return zero, err
	}
	if *c.Party != "" {
		gone, err := removedParty(ctx, tx, *c.Party)
		if err != nil {
			return zero, err
		}
		if gone {
			return zero, partyref.Conflict
		}
	}
	res, err := tx.ExecContext(ctx, `INSERT INTO module_party_events(module,record,party,version,request,actor) SELECT ?,?,?,?,?,'owner' WHERE COALESCE((SELECT max(version) FROM module_party_events WHERE module=? AND record=?),0)=?`, module, c.ID, *c.Party, next.Version, c.Request, module, c.ID, *c.Expected)
	if err != nil {
		return zero, err
	}
	if n, _ := res.RowsAffected(); n != 1 {
		return zero, partyref.Conflict
	}
	return next, tx.Commit()
}

func moduleReferences(ctx context.Context, tx *sql.Tx, id string) (int, error) {
	var n int
	err := tx.QueryRowContext(ctx, `SELECT count(*) FROM module_party_events e WHERE party=? AND version=(SELECT max(version) FROM module_party_events WHERE module=e.module AND record=e.record)`, id).Scan(&n)
	return n, err
}

func (d partyLinkStore) Profile(ctx context.Context, id string) (partyref.Profile, error) {
	tx, err := d.BeginTx(ctx, nil)
	if err != nil {
		return partyref.Profile{}, err
	}
	defer tx.Rollback()
	return d.bind(tx).Profile(ctx, id)
}
