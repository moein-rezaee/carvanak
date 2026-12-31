package sqlite

import (
	"carvanak/internal/shared/partyref"
	"context"
	"database/sql"
	"errors"
	"strings"
)

func referenceSchema(tx *sql.Tx) error {
	_, err := tx.Exec(` CREATE TABLE IF NOT EXISTS module_party_events(module TEXT NOT NULL,record TEXT NOT NULL,party TEXT NOT NULL,version INTEGER NOT NULL,request TEXT NOT NULL UNIQUE,actor TEXT NOT NULL,created INTEGER NOT NULL DEFAULT(unixepoch()),PRIMARY KEY(module,record,version));`)
	return err
}

func (d DB) References(ctx context.Context, module string, ids []string) ([]partyref.Ref, error) {
	var source string
	switch module {
	case "users":
		source = "identity_members"
	case "customer":
		source = "customer_customers"
	default:
		return nil, partyref.Conflict
	}
	args := []any{module}
	for _, id := range ids {
		args = append(args, id)
	}
	rows, err := d.QueryContext(ctx, `SELECT record,party,max(version) FROM module_party_events WHERE module=? AND EXISTS (SELECT 1 FROM `+source+` WHERE id=record) AND record IN (`+strings.TrimSuffix(strings.Repeat("?,", len(ids)), ",")+`) GROUP BY record`, args...)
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
		refs = append(refs, r)
	}
	return refs, rows.Err()
}
func (d DB) ChangeReference(ctx context.Context, owner [32]byte, module string, c partyref.Change, kind string, fence int64) (partyref.Ref, error) {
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
	var actual string
	switch module {
	case "users":
		err = tx.QueryRowContext(ctx, "SELECT 'person' FROM identity_members WHERE id=?", c.ID).Scan(&actual)
	case "customer":
		err = tx.QueryRowContext(ctx, `SELECT CASE CAST(json_extract(data,'$.customerType') AS TEXT) WHEN '1' THEN 'person' WHEN '2' THEN 'organization' ELSE '' END FROM customer_customers WHERE id=?`, c.ID).Scan(&actual)
	default:
		return zero, partyref.Conflict
	}
	if errors.Is(err, sql.ErrNoRows) {
		return zero, partyref.Conflict
	}
	if err != nil {
		return zero, err
	}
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
	res, err := tx.ExecContext(ctx, `INSERT INTO module_party_events(module,record,party,version,request,actor) SELECT ?,?,?,?,?,'owner' WHERE COALESCE((SELECT max(version) FROM module_party_events WHERE module=? AND record=?),0)=?`, module, c.ID, *c.Party, next.Version, c.Request, module, c.ID, *c.Expected)
	if err != nil {
		return zero, err
	}
	if n, _ := res.RowsAffected(); n != 1 {
		return zero, partyref.Conflict
	}
	return next, tx.Commit()
}
