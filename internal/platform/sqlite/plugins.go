package sqlite

import (
	"carvanak/internal/shared/plugins"
	"context"
	"database/sql"
	"encoding/json"
	"errors"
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
