package sqlite

import (
	r "carvanak/internal/referral"
	"context"
	"crypto/rand"
	"database/sql"
	"encoding/json"
	"errors"
	"github.com/google/uuid"
	"time"
)

const referralSchema = `
CREATE TABLE referral_types(id TEXT PRIMARY KEY,key TEXT NOT NULL UNIQUE,document TEXT NOT NULL CHECK(json_valid(document)));
CREATE TABLE referral_referrers(id TEXT PRIMARY KEY,owner TEXT NOT NULL UNIQUE COLLATE NOCASE,type_id TEXT NOT NULL REFERENCES referral_types(id),code TEXT NOT NULL UNIQUE,document TEXT NOT NULL CHECK(json_valid(document)));
CREATE TABLE referral_orders(order_id TEXT PRIMARY KEY COLLATE NOCASE,customer TEXT NOT NULL,code TEXT NOT NULL REFERENCES referral_referrers(code));
CREATE TABLE referral_attributions(id TEXT PRIMARY KEY,purchase TEXT NOT NULL COLLATE NOCASE,member TEXT NOT NULL REFERENCES referral_referrers(id),status TEXT NOT NULL,document TEXT NOT NULL CHECK(json_valid(document)));
CREATE UNIQUE INDEX referral_purchase ON referral_attributions(purchase) WHERE status!='cancelled';
CREATE INDEX referral_owner_status ON referral_attributions(member,status);
PRAGMA user_version=11;`

func (d DB) SaveReferralType(ctx context.Context, t r.Type, update bool) error {
	if e := t.Validate(); e != nil {
		return e
	}
	raw, e := json.Marshal(t)
	if e != nil {
		return e
	}
	query := "INSERT INTO referral_types(key,document,id) VALUES(?,?,?) ON CONFLICT DO NOTHING"
	if update {
		query = "UPDATE OR IGNORE referral_types SET key=?,document=? WHERE id=?"
	}
	res, e := d.ExecContext(ctx, query, t.Key, string(raw), t.ID)
	if e != nil {
		return e
	}
	n, e := res.RowsAffected()
	if e != nil {
		return e
	}
	if n == 0 {
		if update {
			var exists bool
			if e = d.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM referral_types WHERE id=?)", t.ID).Scan(&exists); e != nil {
				return e
			}
			if !exists {
				return r.Missing
			}
		}
		return r.Conflict
	}
	return nil
}
func (d DB) referralWrite(ctx context.Context, fn func(*sql.Tx) error) error {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	// Acquire the single SQLite writer before reading the current state.
	if _, e = tx.ExecContext(ctx, "UPDATE referral_types SET key=key WHERE 0"); e != nil {
		return e
	}
	if e = fn(tx); e != nil {
		return e
	}
	return tx.Commit()
}
func referralRow[T any](row *sql.Row) (v T, e error) {
	var raw []byte
	if e = row.Scan(&raw); errors.Is(e, sql.ErrNoRows) {
		return v, r.Missing
	} else if e != nil {
		return v, e
	}
	e = json.Unmarshal(raw, &v)
	return
}
func (d DB) RegisterMember(ctx context.Context, owner, typ string) (m r.Member, e error) {
	return d.RegisterNamedMember(ctx, owner, typ, "")
}
func (d DB) RegisterNamedMember(ctx context.Context, owner, typ, name string) (m r.Member, e error) {
	if owner == "" || typ == "" {
		return m, r.Invalid
	}
	e = d.referralWrite(ctx, func(tx *sql.Tx) error {
		var exists bool
		if err := tx.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM referral_referrers WHERE owner=?)", owner).Scan(&exists); err != nil {
			return err
		}
		if exists {
			return r.Duplicate
		}
		t, err := referralRow[r.Type](tx.QueryRowContext(ctx, "SELECT document FROM referral_types WHERE id=?", typ))
		if err != nil {
			return err
		}
		if !t.Active {
			return r.Inactive
		}
		for range 5 {
			const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
			var code [8]byte
			rand.Read(code[:])
			for i, b := range code {
				code[i] = alphabet[int(b)%len(alphabet)]
			}
			m = r.Member{DisplayName: name, ID: uuid.NewString(), Owner: owner, TypeID: typ, Code: string(code[:]), Active: true, Created: time.Now().UTC()}
			raw, _ := json.Marshal(m)
			res, err := tx.ExecContext(ctx, "INSERT INTO referral_referrers(id,owner,type_id,code,document) VALUES(?,?,?,?,?) ON CONFLICT(code) DO NOTHING", m.ID, m.Owner, m.TypeID, m.Code, string(raw))
			if err != nil {
				return err
			}
			if n, err := res.RowsAffected(); err != nil {
				return err
			} else if n == 1 {
				return nil
			}
		}
		return r.Conflict
	})
	return
}
func (d DB) SetMemberActive(ctx context.Context, id string, active bool) (r.Member, error) {
	return referralRow[r.Member](d.QueryRowContext(ctx, "UPDATE referral_referrers SET document=json_set(document,'$.active',json(?),'$.updatedAtUtc',?) WHERE id=? RETURNING document", map[bool]string{true: "true", false: "false"}[active], time.Now().UTC().Format(time.RFC3339Nano), id))
}

type referralReader interface {
	QueryRowContext(context.Context, string, ...any) *sql.Row
}

func earning(ctx context.Context, db referralReader, code, customer string) (m r.Member, t r.Type, e error) {
	var a, b []byte
	e = db.QueryRowContext(ctx, "SELECT m.document,t.document FROM referral_referrers m JOIN referral_types t ON t.id=m.type_id WHERE m.code=?", r.Code(code)).Scan(&a, &b)
	if errors.Is(e, sql.ErrNoRows) {
		return m, t, r.Unknown
	}
	if e != nil {
		return
	}
	if e = json.Unmarshal(a, &m); e != nil {
		return
	}
	if e = json.Unmarshal(b, &t); e != nil {
		return
	}
	return m, t, m.Eligible(t, customer)
}
func (d DB) ResolveMember(ctx context.Context, code, customer string) (r.Member, error) {
	m, _, e := earning(ctx, d, code, customer)
	return m, e
}
func linkReferral(ctx context.Context, tx *sql.Tx, order, customer, code string) error {
	m, _, e := earning(ctx, tx, code, customer)
	if e != nil {
		return e
	}
	_, e = tx.ExecContext(ctx, "INSERT INTO referral_orders VALUES(?,?,?)", order, customer, m.Code)
	return e
}
func recordReferral(ctx context.Context, tx *sql.Tx, code string, p r.Purchase) (r.Attribution, error) {
	old, e := referralRow[r.Attribution](tx.QueryRowContext(ctx, "SELECT document FROM referral_attributions WHERE purchase=? AND status!='cancelled'", p.ID))
	if !errors.Is(e, r.Missing) {
		return old, e
	}
	m, t, e := earning(ctx, tx, code, p.Customer)
	if e != nil {
		return old, e
	}
	a, e := r.Accrue(m, t, p)
	if e != nil {
		return old, e
	}
	raw, e := json.Marshal(a)
	if e != nil {
		return old, e
	}
	_, e = tx.ExecContext(ctx, "INSERT INTO referral_attributions(id,purchase,member,status,document) VALUES(?,?,?,?,?)", a.ID, a.PurchaseID, a.MemberID, a.Status, string(raw))
	return a, e
}

// Consume the pending link once. Replayed receipts cannot revive a cancelled commission.
func accrueReferral(ctx context.Context, tx *sql.Tx, p r.Purchase) error {
	if p.Order == "" {
		return nil
	}
	if ok, err := hasTable(tx, "referral_orders"); err != nil || !ok {
		return err
	}
	var code string
	e := tx.QueryRowContext(ctx, "DELETE FROM referral_orders WHERE order_id=? AND customer=? RETURNING code", p.Order, p.Customer).Scan(&code)
	if errors.Is(e, sql.ErrNoRows) {
		return nil
	}
	if e != nil {
		return e
	}
	if !p.Amount.IsPositive() {
		return nil
	}
	_, e = recordReferral(ctx, tx, code, p)
	if errors.Is(e, r.Inactive) || errors.Is(e, r.Unknown) || errors.Is(e, r.Self) {
		return nil
	}
	return e
}
func (d DB) RecordAttribution(ctx context.Context, code string, p r.Purchase) (a r.Attribution, e error) {
	e = d.referralWrite(ctx, func(tx *sql.Tx) error { var err error; a, err = recordReferral(ctx, tx, code, p); return err })
	return
}
func (d DB) ChangeAttribution(ctx context.Context, id, action, reference string) (a r.Attribution, e error) {
	e = d.referralWrite(ctx, func(tx *sql.Tx) error {
		var err error
		a, err = referralRow[r.Attribution](tx.QueryRowContext(ctx, "SELECT document FROM referral_attributions WHERE id=?", id))
		if err != nil {
			return err
		}
		if err = a.Change(action, reference); err != nil {
			return err
		}
		raw, err := json.Marshal(a)
		if err != nil {
			return err
		}
		_, err = tx.ExecContext(ctx, "UPDATE referral_attributions SET status=?,document=? WHERE id=?", a.Status, string(raw), id)
		return err
	})
	return
}

func (d DB) ReferralType(ctx context.Context, id string) (r.Type, error) {
	return referralRow[r.Type](d.QueryRowContext(ctx, "SELECT document FROM referral_types WHERE id=?", id))
}
