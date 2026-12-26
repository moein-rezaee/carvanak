package sqlite

import (
	"context"
	"crypto/sha256"
	"database/sql"
)

const loginSchema = `CREATE TABLE identity_logins(id INTEGER PRIMARY KEY,phone TEXT NOT NULL,origin BLOB NOT NULL,digest BLOB NOT NULL,created INTEGER NOT NULL,attempts INTEGER NOT NULL DEFAULT 0,ready INTEGER NOT NULL DEFAULT 0);
CREATE INDEX identity_login_phone ON identity_logins(phone,created);
CREATE INDEX identity_login_created ON identity_logins(created);
CREATE INDEX identity_login_origin ON identity_logins(origin,created);
PRAGMA user_version=22;`

func (d DB) ReserveLogin(c context.Context, phone, ip string, hash [32]byte, now int64) (bool, error) {
	tx, e := d.BeginTx(c, nil)
	if e != nil {
		return false, e
	}
	defer tx.Rollback()
	if _, e = tx.ExecContext(c, "DELETE FROM identity_logins WHERE created<=?", now-3600); e != nil {
		return false, e
	}
	origin := sha256.Sum256([]byte(ip))
	var blocked bool
	if e = tx.QueryRowContext(c, `SELECT EXISTS(SELECT 1 FROM identity_logins WHERE phone=? AND created>?) OR (SELECT COUNT(*) FROM identity_logins WHERE phone=?)>=6 OR (SELECT COUNT(*) FROM identity_logins WHERE origin=?)>=30`, phone, now-60, phone, origin[:]).Scan(&blocked); e != nil || blocked {
		return false, e
	}
	if _, e = tx.ExecContext(c, "UPDATE identity_logins SET ready=-1 WHERE phone=?", phone); e != nil {
		return false, e
	}
	if _, e = tx.ExecContext(c, "INSERT INTO identity_logins(phone,origin,digest,created) VALUES(?,?,?,?)", phone, origin[:], hash[:], now); e != nil {
		return false, e
	}
	return true, tx.Commit()
}
func (d DB) FinishLogin(c context.Context, phone string, hash [32]byte, sent bool) error {
	_, e := d.ExecContext(c, "UPDATE identity_logins SET ready=? WHERE phone=? AND digest=? AND ready=0", sent, phone, hash[:])
	return e
}
func (d DB) ConsumeLogin(c context.Context, phone string, hash [32]byte, now int64) (bool, error) {
	var ok bool
	e := d.QueryRowContext(c, `UPDATE identity_logins SET attempts=attempts+1,ready=CASE WHEN digest=? THEN -1 ELSE 1 END WHERE phone=? AND ready=1 AND attempts<5 AND created>? RETURNING ready=-1`, hash[:], phone, now-120).Scan(&ok)
	if e == sql.ErrNoRows {
		return false, nil
	}
	return ok, e
}
func (d DB) RevokeCustomer(c context.Context, hash [32]byte) error {
	_, e := d.ExecContext(c, "DELETE FROM identity_customer_sessions WHERE hash=?", hash[:])
	return e
}
