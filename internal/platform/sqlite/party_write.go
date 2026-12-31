package sqlite

import (
	"carvanak/internal/shared/partyref"
	"context"
	"database/sql"
)

func (d DB) CreationReceipt(ctx context.Context, w partyref.Write) (string, error) {
	var id, fp string
	err := d.QueryRowContext(ctx, "SELECT record,fingerprint FROM module_create_receipts WHERE request=?", w.Request).Scan(&id, &fp)
	if err == sql.ErrNoRows {
		return "", nil
	}
	if err != nil {
		return "", err
	}
	if fp != w.Fingerprint {
		return "", partyref.Conflict
	}
	return id, nil
}

// Called inside the consumer's creation transaction, never after commit.
func finishCreation(ctx context.Context, tx *sql.Tx, module, id string) error {
	w, ok := partyref.Pending(ctx)
	if !ok {
		return nil
	}
	if w.Module != module || id == "" {
		return partyref.Conflict
	}
	var valid bool
	if err := tx.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM identity_sessions WHERE hash=? AND expires>unixepoch()) AND (SELECT max(revision) FROM core_plugin_log)=?", w.Owner[:], w.Revision).Scan(&valid); err != nil {
		return err
	}
	if !valid {
		return partyref.Conflict
	}
	if _, err := tx.ExecContext(ctx, "INSERT INTO module_create_receipts(request,fingerprint,record) VALUES(?,?,?)", w.Request, w.Fingerprint, id); err != nil {
		return partyref.Conflict
	}
	if w.Party == "" {
		return nil
	}
	bind := referenceOwners[module]
	if bind == nil {
		return partyref.Conflict
	}
	kinds, err := bind(tx).Kinds(ctx, []string{id})
	if err != nil || kinds[id] != w.Kind {
		return partyref.Conflict
	}
	key := "party:" + w.Party
	if len(w.Document) > 0 {
		if _, err := tx.ExecContext(ctx, "INSERT INTO core_plugin_data(package_id,document) VALUES(?,?)", key, []byte(w.Document)); err != nil {
			return partyref.Conflict
		}
	}
	var kind, ref string
	if err := tx.QueryRowContext(ctx, "SELECT json_extract(CAST(document AS TEXT),'$.kind'),json_extract(CAST(document AS TEXT),'$.id') FROM core_plugin_data WHERE package_id=? AND version>=0", key).Scan(&kind, &ref); err != nil || kind != w.Kind || ref != w.Party {
		return partyref.Conflict
	}
	_, err = tx.ExecContext(ctx, "INSERT INTO module_party_events(module,record,party,version,request,actor) VALUES(?,?,?,1,?,'owner')", module, id, w.Party, w.Request)
	return err
}
