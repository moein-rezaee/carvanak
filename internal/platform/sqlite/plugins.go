package sqlite

import (
	"carvanak/internal/shared/plugins"
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"net/url"
	"path/filepath"
	"strings"
)

// The initial revision is an explicit opt-in. Old installations retain their
// compiled selection until the operator admits the managed local catalog.
func (d DB) ManagePlugins(ctx context.Context, initialize bool) (bool, error) {
	if initialize {
		if _, err := d.ExecContext(ctx, "INSERT INTO core_plugin_log(revision,installed,package_id,action) VALUES(0,'{}','','init') ON CONFLICT(revision) DO NOTHING"); err != nil {
			return false, err
		}
	}
	var ok bool
	err := d.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM core_plugin_log)").Scan(&ok)
	return ok, err
}
func (d DB) PluginState(ctx context.Context, revision int64) (plugins.Snapshot, error) {
	var s plugins.Snapshot
	var b string
	query := "SELECT revision,installed FROM core_plugin_log WHERE revision=? OR ?=-1 ORDER BY revision DESC LIMIT 1"
	if err := d.QueryRowContext(ctx, query, revision, revision).Scan(&s.Revision, &b); err != nil {
		return s, err
	}
	if err := json.Unmarshal([]byte(b), &s.Installed); err != nil || s.Installed == nil {
		return s, errors.New("invalid plugin state")
	}
	return s, nil
}
func (d DB) SavePlugins(ctx context.Context, s plugins.Snapshot, id, action string) error {
	return saveRevision(ctx, d.DB, s, id, action)
}
func (d DB) Archive(ctx context.Context, digest string) ([]byte, error) {
	var raw []byte
	err := d.QueryRowContext(ctx, "SELECT payload FROM core_plugin_archives WHERE digest=?", digest).Scan(&raw)
	return raw, err
}
func (d DB) SaveArchive(ctx context.Context, s plugins.Snapshot, id, action string, raw, initial []byte, plan *plugins.CollectionPlan) error {
	tx, err := d.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	if plan != nil {
		for name, fields := range plan.Collections {
			table := id + "_" + name
			if _, err = tx.ExecContext(ctx, "CREATE TABLE IF NOT EXISTS "+table+"(id TEXT PRIMARY KEY,data TEXT NOT NULL CHECK(json_valid(data) AND json_extract(data,'$.id')=id))"); err != nil {
				return err
			}
			for _, field := range fields {
				if _, err = tx.ExecContext(ctx, "CREATE INDEX IF NOT EXISTS idx_"+table+"_"+field+" ON "+table+"(json_extract(data,'$."+field+"'))"); err != nil {
					return err
				}
			}
		}
	}
	// Collections can appear after startup when a signed consumer is installed.
	if bind := referenceOwners[id]; bind != nil && plan != nil {
		var ready bool
		if err = tx.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM sqlite_schema WHERE type='table' AND name='party_outbox')").Scan(&ready); err != nil {
			return err
		}
		if ready {
			if err = bind(tx).installOutbox(); err != nil {
				return err
			}
		}
	}
	if _, err = tx.ExecContext(ctx, "INSERT INTO core_plugin_archives VALUES(?,?) ON CONFLICT(digest) DO NOTHING", plugins.Digest(raw), raw); err != nil {
		return err
	}
	if _, err = tx.ExecContext(ctx, "INSERT INTO core_plugin_data(package_id,document) VALUES(?,?) ON CONFLICT(package_id) DO NOTHING", id, initial); err != nil {
		return err
	}
	if err = saveRevision(ctx, tx, s, id, action); err != nil {
		return err
	}
	return tx.Commit()
}
func saveRevision(ctx context.Context, d interface {
	QueryRowContext(context.Context, string, ...any) *sql.Row
}, s plugins.Snapshot, id, action string) error {
	b, err := json.Marshal(s.Installed)
	if err != nil {
		return err
	}
	var rev int64
	err = d.QueryRowContext(ctx, `INSERT INTO core_plugin_log(revision,installed,package_id,action)
 SELECT ?+1,?,?,? WHERE (SELECT max(revision) FROM core_plugin_log)=? RETURNING revision`, s.Revision, string(b), id, action, s.Revision).Scan(&rev)
	if errors.Is(err, sql.ErrNoRows) {
		return plugins.ErrConflict
	}
	return err
}

func (d DB) PluginDocument(ctx context.Context, id string) (json.RawMessage, int64, error) {
	var data []byte
	var rev int64
	err := d.QueryRowContext(ctx, "SELECT document,version FROM core_plugin_data WHERE package_id=?", id).Scan(&data, &rev)
	// Scoped keys cannot collide with package IDs. Missing reads never insert.
	if errors.Is(err, sql.ErrNoRows) && strings.Contains(id, ":") {
		return json.RawMessage("null"), -1, nil
	}
	return data, rev, err
}
func (d DB) ReplacePluginDocument(ctx context.Context, id string, revision, version int64, data json.RawMessage) error {
	var res sql.Result
	var err error
	if version == -1 && strings.Contains(id, ":") {
		res, err = d.ExecContext(ctx, "INSERT INTO core_plugin_data(package_id,document) SELECT ?,? WHERE (SELECT max(revision) FROM core_plugin_log)=? ON CONFLICT(package_id) DO NOTHING", id, []byte(data), revision)
	} else {
		res, err = d.ExecContext(ctx, "UPDATE core_plugin_data SET document=?,version=version+1 WHERE package_id=? AND version=? AND version>=0 AND (SELECT max(revision) FROM core_plugin_log)=?", []byte(data), id, version, revision)
	}
	if err != nil {
		return err
	}
	n, err := res.RowsAffected()
	if err != nil {
		return err
	}
	if n != 1 {
		return plugins.ErrConflict
	}
	return nil
}

// OpenPluginStore opens an existing site without creating or migrating its schema.
func OpenPluginStore(path string) (DB, error) {
	abs, err := filepath.Abs(path)
	if err != nil {
		return DB{}, err
	}
	u := url.URL{Scheme: "file", Path: abs}
	db, err := sql.Open("sqlite", u.String()+"?mode=rw&_pragma=busy_timeout(5000)&_pragma=foreign_keys(1)&_pragma=synchronous(FULL)")
	if err != nil {
		return DB{}, err
	}
	db.SetMaxOpenConns(1)
	return DB{db}, nil
}
