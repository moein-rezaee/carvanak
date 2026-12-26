package sqlite

import (
	i "carvanak/internal/integration"
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"strings"
	"time"
)

const integrationSchema = `
CREATE TABLE integration_store(id TEXT PRIMARY KEY,floor INTEGER NOT NULL DEFAULT 0);
INSERT INTO integration_store(id) VALUES(lower(hex(randomblob(16))));
CREATE TABLE integration_keys(id TEXT PRIMARY KEY,digest BLOB NOT NULL UNIQUE,metadata TEXT NOT NULL,cursor_secret BLOB NOT NULL DEFAULT(randomblob(32)),revoked INTEGER);
CREATE TABLE integration_audit(seq INTEGER PRIMARY KEY AUTOINCREMENT,entry TEXT NOT NULL);
CREATE TRIGGER integration_trim AFTER INSERT ON integration_audit WHEN NEW.seq%128=0 BEGIN
DELETE FROM integration_audit WHERE seq<=NEW.seq-10000;
END;
CREATE TABLE integration_writes(key_id TEXT NOT NULL,token TEXT NOT NULL,digest TEXT NOT NULL,reason TEXT NOT NULL,result TEXT NOT NULL,created INTEGER NOT NULL,PRIMARY KEY(key_id,token));
CREATE TABLE integration_feed(seq INTEGER PRIMARY KEY AUTOINCREMENT,resource TEXT NOT NULL,entity TEXT NOT NULL,deleted INTEGER NOT NULL,UNIQUE(resource,entity));
CREATE INDEX integration_deleted ON integration_feed(seq) WHERE deleted=1;
CREATE TRIGGER integration_floor BEFORE DELETE ON integration_feed WHEN OLD.deleted=1 BEGIN
 UPDATE integration_store SET floor=max(floor,OLD.seq);
END;
PRAGMA user_version=14;`

func migrateIntegration(tx *sql.Tx) error {
	if _, e := tx.Exec(integrationSchema); e != nil {
		return e
	}
	for kind, p := range projections {
		if kind == "products" || kind == "items" || kind == "prices" {
			continue
		}
		if err := publishProjection(tx, kind, p); err != nil {
			return err
		}
	}
	return nil
}
func publishProjection(tx *sql.Tx, kind string, p projection) error {
	// Older partial installations may lack a module. Only publish installed sources.
	var present bool
	if e := tx.QueryRow("SELECT EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name=?)", p.table).Scan(&present); e != nil {
		return e
	}
	if !present {
		return nil
	}
	if _, e := tx.Exec("INSERT INTO integration_feed(resource,entity,deleted) SELECT ?, "+p.id+",0 FROM "+p.table+" WHERE "+p.id+" IS NOT NULL", kind); e != nil {
		return e
	}
	for _, op := range []string{"INSERT", "UPDATE", "DELETE"} {
		ref := "NEW." + p.id
		deleted := "0"
		prune := ""
		if op == "DELETE" {
			ref = "OLD." + p.id
			deleted = "1"
			prune = "DELETE FROM integration_feed WHERE deleted=1 AND seq<=(SELECT seq FROM integration_feed WHERE deleted=1 ORDER BY seq DESC LIMIT 1 OFFSET 10000);"
		}
		q := "CREATE TRIGGER publish_" + p.table + "_" + op + " AFTER " + op + " ON " + p.table + " WHEN " + ref + " IS NOT NULL BEGIN " +
			"INSERT INTO integration_feed(resource,entity,deleted) VALUES('" + kind + "'," + ref + "," + deleted + ") ON CONFLICT(resource,entity) DO UPDATE SET seq=excluded.seq,deleted=excluded.deleted;" + prune + " END;"
		if _, e := tx.Exec(q); e != nil {
			return e
		}
	}
	return nil
}
func (d DB) CreateIntegrationKey(ctx context.Context, k i.Key, hash []byte) (i.Key, error) {
	if e := d.QueryRowContext(ctx, "SELECT id FROM integration_store").Scan(&k.Shop); e != nil {
		return k, e
	}
	data, e := json.Marshal(k)
	if e != nil {
		return k, e
	}
	_, e = d.ExecContext(ctx, "INSERT INTO integration_keys(id,digest,metadata) VALUES(?,?,?)", k.ID, hash, string(data))
	return k, e
}
func (d DB) IntegrationKey(ctx context.Context, hash []byte) (k i.Key, e error) {
	var b []byte
	e = d.QueryRowContext(ctx, "SELECT metadata,cursor_secret FROM integration_keys WHERE digest=? AND revoked IS NULL", hash).Scan(&b, &k.CursorSecret)
	if errors.Is(e, sql.ErrNoRows) {
		return k, i.Unauthorized
	}
	if e == nil {
		e = json.Unmarshal(b, &k)
	}
	return
}
func integrationRows[T any](ctx context.Context, d DB, q string) ([]T, error) {
	rows, e := d.QueryContext(ctx, q)
	if e != nil {
		return nil, e
	}
	defer rows.Close()
	out := []T{}
	for rows.Next() {
		var v T
		var b []byte
		if e = rows.Scan(&b); e != nil {
			return nil, e
		}
		if e = json.Unmarshal(b, &v); e != nil {
			return nil, e
		}
		out = append(out, v)
	}
	return out, rows.Err()
}
func (d DB) IntegrationKeys(ctx context.Context) ([]i.Key, error) {
	return integrationRows[i.Key](ctx, d, "SELECT metadata FROM integration_keys ORDER BY rowid DESC")
}
func (d DB) RevokeIntegrationKey(ctx context.Context, id string, now time.Time) error {
	res, e := d.ExecContext(ctx, "UPDATE integration_keys SET revoked=?,metadata=json_set(metadata,'$.revokedAt',?) WHERE id=? AND revoked IS NULL", now.Unix(), now.UTC().Format(time.RFC3339Nano), id)
	if e != nil {
		return e
	}
	if n, _ := res.RowsAffected(); n == 0 {
		return i.Missing
	}
	return nil
}
func (d DB) RecordIntegration(ctx context.Context, a i.Audit) error {
	raw, e := json.Marshal(a)
	if e != nil {
		return e
	}
	_, e = d.ExecContext(ctx, "INSERT INTO integration_audit(entry) VALUES(?)", string(raw))
	return e
}
func (d DB) IntegrationHistory(ctx context.Context) ([]i.Audit, error) {
	return integrationRows[i.Audit](ctx, d, "SELECT entry FROM integration_audit ORDER BY seq DESC LIMIT 100")
}
func loadProjection(ctx context.Context, tx *sql.Tx, v *i.Change) error {
	if v.Deleted {
		return nil
	}
	p, ok := projections[v.Resource]
	if !ok {
		return i.Missing
	}
	var b []byte
	where := "src." + p.id + "=?"
	if v.Resource == "products" {
		where = "src.public_key=unhex(replace(?, '-', ''))"
	}
	e := tx.QueryRowContext(ctx, "SELECT "+p.body+" FROM "+p.table+" AS src WHERE "+where, v.ID).Scan(&b)
	if e == nil {
		v.Data = b
	}
	return e
}
func (d DB) Resource(ctx context.Context, kind, id string) (v i.Change, e error) {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return v, e
	}
	defer tx.Rollback()
	v.Resource = kind
	v.ID = id
	e = tx.QueryRowContext(ctx, "SELECT seq FROM integration_feed WHERE resource=? AND entity=? AND deleted=0", kind, id).Scan(&v.Version)
	if errors.Is(e, sql.ErrNoRows) {
		return v, i.Missing
	}
	if e != nil {
		return v, e
	}
	e = loadProjection(ctx, tx, &v)
	return v, e
}
func (d DB) Changes(ctx context.Context, kinds []string, n int64, limit int) ([]i.Change, int64, error) {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return nil, 0, e
	}
	defer tx.Rollback()
	var high, floor int64
	if e = tx.QueryRowContext(ctx, "SELECT floor,max(floor,coalesce((SELECT max(seq) FROM integration_feed),0)) FROM integration_store").Scan(&floor, &high); e != nil {
		return nil, 0, e
	}
	if n > high || n >= 0 && n < floor {
		return nil, 0, i.Expired
	}
	args := []any{n}
	for _, kind := range kinds {
		args = append(args, kind)
	}
	args = append(args, limit)
	rows, e := tx.QueryContext(ctx, "SELECT seq,resource,entity,deleted FROM integration_feed WHERE seq>? AND resource IN ("+strings.TrimSuffix(strings.Repeat("?,", len(kinds)), ",")+") ORDER BY seq LIMIT ?", args...)
	if e != nil {
		return nil, 0, e
	}
	defer rows.Close()
	out := []i.Change{}
	for rows.Next() {
		var v i.Change
		if e = rows.Scan(&v.Version, &v.Resource, &v.ID, &v.Deleted); e != nil {
			return nil, 0, e
		}
		out = append(out, v)
	}
	if e = rows.Err(); e != nil {
		return nil, 0, e
	}
	for j := range out {
		if e = loadProjection(ctx, tx, &out[j]); e != nil {
			return nil, 0, e
		}
	}
	return out, high, nil
}

func (d DB) ApplyCatalogChange(ctx context.Context, w i.Write) (out i.Result, e error) {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return out, e
	}
	defer tx.Rollback()
	// Serialize replay lookup, scope revocation, CAS and the catalog mutation.
	if _, e = tx.ExecContext(ctx, "UPDATE integration_writes SET token=token WHERE 0"); e != nil {
		return
	}
	var active bool
	if e = tx.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM integration_keys WHERE id=? AND revoked IS NULL)", w.KeyID).Scan(&active); e != nil {
		return
	}
	if !active {
		return out, i.Unauthorized
	}
	var digest string
	var raw []byte
	e = tx.QueryRowContext(ctx, "SELECT digest,result FROM integration_writes WHERE key_id=? AND token=?", w.KeyID, w.Token).Scan(&digest, &raw)
	if e == nil {
		if digest != w.Digest {
			return out, i.Conflict
		}
		e = json.Unmarshal(raw, &out)
		return
	}
	if !errors.Is(e, sql.ErrNoRows) {
		return
	}
	const version = "SELECT seq FROM integration_feed WHERE resource='items' AND entity=? AND deleted=0"
	var current int64
	e = tx.QueryRowContext(ctx, version, w.Item).Scan(&current)
	if errors.Is(e, sql.ErrNoRows) {
		return out, i.Missing
	}
	if e != nil {
		return
	}
	if current != w.Version {
		return out, i.Stale
	}
	out, e = applyCatalogMutation(ctx, tx, w)
	if e != nil {
		return
	}
	if e = tx.QueryRowContext(ctx, version, w.Item).Scan(&out.Version); e != nil {
		return
	}
	raw, e = json.Marshal(out)
	if e != nil {
		return
	}
	if _, e = tx.ExecContext(ctx, "INSERT INTO integration_writes VALUES(?,?,?,?,?,unixepoch())", w.KeyID, w.Token, w.Digest, w.Reason, string(raw)); e != nil {
		return
	}
	return out, tx.Commit()
}
