package sqlite

import (
	"carvanak/internal/shared/plugins"
	"context"
	"database/sql"
	"encoding/json"
)

type referenceCount func(context.Context, *sql.Tx, string) (int, error)

// Closed set of local guards. Unrecognized packages cannot inspect other records.
var guardPorts = map[string][]referenceCount{"party": {identityReferences, moduleReferences}}

func activeReferences(ctx context.Context, tx *sql.Tx, namespace, id string) (int, error) {
	ports := guardPorts[namespace]
	if len(ports) == 0 {
		return 0, plugins.ErrForbidden
	}
	total := 0
	for _, count := range ports {
		n, err := count(ctx, tx, id)
		if err != nil {
			return 0, err
		}
		total += n
	}
	return total, nil
}
func (d DB) RecordLinks(ctx context.Context, namespace, id string) (json.RawMessage, error) {
	tx, err := d.BeginTx(ctx, nil)
	if err != nil {
		return nil, err
	}
	defer tx.Rollback()
	n, err := activeReferences(ctx, tx, namespace, id)
	if err != nil {
		return nil, err
	}
	return json.Marshal(map[string]any{"id": id, "count": n})
}
func (d DB) RemoveRecord(ctx context.Context, namespace, id string, revision, version int64) error {
	tx, err := d.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	// Acquire the write lock before counting. Rollback restores the record on any failure.
	res, err := tx.ExecContext(ctx, "UPDATE core_plugin_data SET version=?,document=? WHERE package_id=? AND version=? AND version>=0 AND (SELECT max(revision) FROM core_plugin_log)=?", plugins.RemovedVersion, []byte("null"), namespace+":"+id, version, revision)
	if err != nil {
		return err
	}
	if n, err := res.RowsAffected(); err != nil || n != 1 {
		return plugins.ErrConflict
	}
	n, err := activeReferences(ctx, tx, namespace, id)
	if err != nil {
		return err
	}
	if n != 0 {
		return plugins.ErrConflict
	}
	return tx.Commit()
}

// A successful provider read can precede a concurrent removal.
func removedParty(ctx context.Context, tx *sql.Tx, id string) (bool, error) {
	var gone bool
	err := tx.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM core_plugin_data WHERE package_id=? AND version=?)", "party:"+id, plugins.RemovedVersion).Scan(&gone)
	return gone, err
}
