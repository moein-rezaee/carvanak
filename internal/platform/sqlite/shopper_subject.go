package sqlite

import (
	"carvanak/internal/identity"
	"context"
	"database/sql"
	"errors"
	"github.com/google/uuid"
)

// Existing phone-only sessions have no binding and expire without elevation.
func shopperSchema(tx *sql.Tx) error {
	var hasCustomers bool
	if err := tx.QueryRow("SELECT EXISTS(SELECT 1 FROM sqlite_schema WHERE name='customer_customers')").Scan(&hasCustomers); err != nil {
		return err
	}
	if hasCustomers {
		if _, err := tx.Exec(`CREATE UNIQUE INDEX IF NOT EXISTS customer_subject_link ON customer_customers(json_extract(data,'$.subjectId'))`); err != nil {
			return err
		}
	}
	_, err := tx.Exec(`CREATE TABLE IF NOT EXISTS identity_customer_sessions(hash BLOB PRIMARY KEY,phone TEXT NOT NULL,expires INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS identity_party_events(subject TEXT NOT NULL,party TEXT NOT NULL,version INTEGER NOT NULL,request TEXT NOT NULL UNIQUE,actor TEXT NOT NULL,created INTEGER NOT NULL DEFAULT(unixepoch()),PRIMARY KEY(subject,version));
 CREATE TABLE IF NOT EXISTS identity_shoppers(
 subject TEXT PRIMARY KEY,phone TEXT NOT NULL,proof BLOB NOT NULL,UNIQUE(proof,phone));
 CREATE TABLE IF NOT EXISTS identity_shopper_sessions(hash BLOB PRIMARY KEY,subject TEXT NOT NULL);
 CREATE INDEX IF NOT EXISTS shopper_sessions_subject ON identity_shopper_sessions(subject);
 CREATE TRIGGER IF NOT EXISTS shopper_logout AFTER DELETE ON identity_customer_sessions
 BEGIN DELETE FROM identity_shopper_sessions WHERE hash=OLD.hash; END;`)
	return err
}
func (d DB) OpenShopperSession(ctx context.Context, hash [32]byte, phone string, proof, next [32]byte, expires int64) error {
	tx, err := d.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	if _, err = tx.ExecContext(ctx, "DELETE FROM identity_customer_sessions WHERE expires<=unixepoch()"); err != nil {
		return err
	}
	var sub string
	err = tx.QueryRowContext(ctx, "SELECT subject FROM identity_shoppers WHERE proof=? AND phone=?", proof[:], phone).Scan(&sub)
	if errors.Is(err, sql.ErrNoRows) {
		sub = uuid.NewString()
		_, err = tx.ExecContext(ctx, "INSERT INTO identity_shoppers(subject,phone,proof) VALUES(?,?,?)", sub, phone, next[:])
	} else if err == nil {
		_, err = tx.ExecContext(ctx, "UPDATE identity_shoppers SET proof=? WHERE subject=?", next[:], sub)
	}
	if err != nil {
		return err
	}
	if _, err = tx.ExecContext(ctx, "INSERT INTO identity_customer_sessions(hash,phone,expires) VALUES(?,?,?)", hash[:], phone, expires); err != nil {
		return err
	}
	if _, err = tx.ExecContext(ctx, "INSERT INTO identity_shopper_sessions(hash,subject) VALUES(?,?)", hash[:], sub); err != nil {
		return err
	}
	return tx.Commit()
}
func (d DB) ShopperSession(ctx context.Context, hash [32]byte, now int64) (p identity.ShopperPrincipal, err error) {
	err = d.QueryRowContext(ctx, `SELECT a.subject,a.phone FROM identity_customer_sessions s JOIN identity_shopper_sessions b USING(hash) JOIN identity_shoppers a USING(subject) WHERE s.hash=? AND s.expires>? AND a.phone=s.phone`, hash[:], now).Scan(&p.Subject, &p.Phone)
	return
}

func (d DB) ReplaceShopperPhone(ctx context.Context, session, proof [32]byte, phone string, next [32]byte) error {
	tx, err := d.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	var sub string
	err = tx.QueryRowContext(ctx, `UPDATE identity_shoppers SET phone=?,proof=? WHERE proof=? AND subject=(
 SELECT b.subject FROM identity_shopper_sessions b JOIN identity_customer_sessions s USING(hash)
 WHERE hash=? AND expires>unixepoch()) RETURNING subject`, phone, next[:], proof[:], session[:]).Scan(&sub)
	if errors.Is(err, sql.ErrNoRows) {
		return identity.Invalid
	}
	if err != nil {
		return err
	}
	if _, err = tx.ExecContext(ctx, "DELETE FROM identity_customer_sessions WHERE hash IN (SELECT hash FROM identity_shopper_sessions WHERE subject=?)", sub); err != nil {
		return err
	}
	return tx.Commit()
}
