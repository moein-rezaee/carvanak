package sqlite

import (
	l "carvanak/internal/licensing"
	"context"
	"database/sql"
	"encoding/json"
	"errors"
)

const licensingSchema = `
CREATE TABLE licensing_licenses(id TEXT PRIMARY KEY,tenant TEXT NOT NULL,serial TEXT NOT NULL,digest TEXT NOT NULL UNIQUE,doc TEXT NOT NULL CHECK(json_valid(doc)),UNIQUE(tenant,serial));
CREATE INDEX licensing_customer ON licensing_licenses(tenant,json_extract(doc,'$.customerId'));
CREATE TABLE licensing_keys(tenant TEXT NOT NULL,kid TEXT NOT NULL,status TEXT NOT NULL,doc TEXT NOT NULL CHECK(json_valid(doc)),PRIMARY KEY(tenant,kid));
CREATE UNIQUE INDEX licensing_active ON licensing_keys(tenant) WHERE status='Active';
CREATE TABLE licensing_events(id TEXT PRIMARY KEY,tenant TEXT NOT NULL,license TEXT NOT NULL,doc TEXT NOT NULL CHECK(json_valid(doc)));
CREATE INDEX licensing_history ON licensing_events(tenant,license);
PRAGMA user_version=13;`

type licensingTx struct {
	ctx context.Context
	tx  *sql.Tx
}

func (d DB) Licensing(ctx context.Context, write bool, fn func(l.Repository) error) error {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	if write {
		if _, e = tx.ExecContext(ctx, "UPDATE licensing_licenses SET serial=serial WHERE 0"); e != nil {
			return e
		}
	}
	if e = fn(licensingTx{ctx, tx}); e != nil {
		return e
	}
	return tx.Commit()
}
func (r licensingTx) read(out any, q string, args ...any) error {
	var b []byte
	e := r.tx.QueryRowContext(r.ctx, q, args...).Scan(&b)
	if errors.Is(e, sql.ErrNoRows) {
		return l.Missing
	}
	if e != nil {
		return e
	}
	return json.Unmarshal(b, out)
}
func (r licensingTx) Lookup(id, digest, tenant, serial string) (v l.License, e error) {
	const q = "SELECT doc FROM licensing_licenses WHERE "
	switch {
	case id != "":
		e = r.read(&v, q+"id=?", id)
	case digest != "":
		e = r.read(&v, q+"digest=?", digest)
	default:
		e = r.read(&v, q+"tenant=? AND serial=?", tenant, serial)
	}
	return
}
func (r licensingTx) write(v any, q string, args ...any) error {
	b, e := json.Marshal(v)
	if e != nil {
		return e
	}
	_, e = r.tx.ExecContext(r.ctx, q, append(args, string(b))...)
	return e
}
func (r licensingTx) Save(v l.License, digest string) error {
	if digest != "" {
		return r.write(v, "INSERT INTO licensing_licenses(id,tenant,serial,digest,doc) VALUES(?,?,?,?,?)", v.ID, v.Tenant, v.Serial, digest)
	}
	return r.write(v, "UPDATE licensing_licenses SET doc=?2 WHERE id=?1", v.ID)
}
func (r licensingTx) Key(tenant, id string) (k l.Key, e error) {
	const q = "SELECT doc FROM licensing_keys WHERE tenant=? AND "
	if id == "" {
		e = r.read(&k, q+"status='Active'", tenant)
	} else {
		e = r.read(&k, q+"kid=?", tenant, id)
	}
	return
}
func (r licensingTx) PutKey(k l.Key) error {
	if k.Status == "Retired" {
		return r.write(k, "UPDATE licensing_keys SET status='Retired',doc=?3 WHERE tenant=?1 AND kid=?2", k.Tenant, k.KeyID)
	}
	return r.write(k, "INSERT INTO licensing_keys VALUES(?,?,?,?)", k.Tenant, k.KeyID, k.Status)
}
func (r licensingTx) Audit(v l.Event) error {
	return r.write(v, "INSERT INTO licensing_events(id,tenant,license,doc) VALUES(?,?,?,?)", v.ID, v.Tenant, v.LicenseID)
}
func licenseRows[T any](r licensingTx, q string, args ...any) ([]T, error) {
	out := []T{}
	rows, e := r.tx.QueryContext(r.ctx, "SELECT doc "+q, args...)
	if e != nil {
		return nil, e
	}
	defer rows.Close()
	for rows.Next() {
		var raw []byte
		var v T
		if e = rows.Scan(&raw); e != nil {
			return nil, e
		}
		if e = json.Unmarshal(raw, &v); e != nil {
			return nil, e
		}
		out = append(out, v)
	}
	return out, rows.Err()
}
func (r licensingTx) Keys(tenant string) ([]l.Key, error) {
	return licenseRows[l.Key](r, "FROM licensing_keys WHERE tenant=? ORDER BY rowid DESC", tenant)
}
func licensePage[T any](r licensingTx, f l.Filter, q string, args []any) (p l.Page[T], e error) {
	if e = r.tx.QueryRowContext(r.ctx, "SELECT count(*) "+q, args...).Scan(&p.Total); e != nil {
		return
	}
	size := min(100, max(1, f.Size))
	p.Items, e = licenseRows[T](r, q+" ORDER BY rowid LIMIT ? OFFSET ?", append(args, size, (max(1, f.Page)-1)*size)...)
	return
}
func (r licensingTx) List(f l.Filter) (l.Page[l.License], error) {
	q := "FROM licensing_licenses WHERE tenant=?"
	args := []any{f.Tenant}
	if f.Status != "" {
		q += " AND json_extract(doc,'$.status')=?"
		args = append(args, f.Status)
	}
	if f.Customer != "" {
		q += " AND json_extract(doc,'$.customerId')=?"
		args = append(args, f.Customer)
	}
	return licensePage[l.License](r, f, q, args)
}
func (r licensingTx) Events(f l.Filter) (l.Page[l.Event], error) {
	q := "FROM licensing_events WHERE tenant=?"
	args := []any{f.Tenant}
	if f.LicenseID != "" {
		q += " AND license=?"
		args = append(args, f.LicenseID)
	}
	return licensePage[l.Event](r, f, q, args)
}

func (r licensingTx) HasLicenses() (bool, error) {
	var exists bool
	e := r.tx.QueryRowContext(r.ctx, "SELECT EXISTS(SELECT 1 FROM licensing_licenses)").Scan(&exists)
	return exists, e
}
