package sqlite

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"time"

	"carvanak/internal/payment"
	"github.com/google/uuid"
)

const invoicePaymentIndex = `
UPDATE payment_payments SET done=0,document=json_set(document,'$.Done',json('false'))
 WHERE status=3 AND EXISTS(SELECT 1 FROM payment_documents d WHERE d.payment_id=payment_payments.id AND d.kind='invoice-draft' AND d.id=payment_payments.invoice_id);
CREATE UNIQUE INDEX payment_active_invoice ON payment_payments(invoice_id COLLATE NOCASE) WHERE invoice_id IS NOT NULL AND status IN(1,2,3);`

const paymentSchema = `
CREATE TABLE payment_payments(id TEXT PRIMARY KEY, user_id TEXT NOT NULL,order_id TEXT,invoice_id TEXT,purpose INTEGER NOT NULL,reference TEXT NOT NULL,provider INTEGER NOT NULL,token TEXT,bank_ref TEXT,status INTEGER NOT NULL,created INTEGER NOT NULL,updated INTEGER NOT NULL,done INTEGER NOT NULL,version INTEGER NOT NULL,document TEXT NOT NULL CHECK(json_valid(document)));
CREATE UNIQUE INDEX payment_open ON payment_payments(purpose,reference,user_id) WHERE status IN (1,2);
CREATE UNIQUE INDEX payment_settled_order ON payment_payments(order_id) WHERE order_id IS NOT NULL AND status IN(1,2,3);
CREATE UNIQUE INDEX payment_token ON payment_payments(provider,token) WHERE token IS NOT NULL;
CREATE UNIQUE INDEX payment_bank_ref ON payment_payments(provider,bank_ref) WHERE bank_ref IS NOT NULL;
CREATE INDEX payment_user ON payment_payments(user_id,created DESC);
CREATE INDEX payment_resume ON payment_payments(updated) WHERE status=3 AND done=0;
CREATE TABLE payment_documents(id TEXT PRIMARY KEY,payment_id TEXT NOT NULL REFERENCES payment_payments(id),kind TEXT NOT NULL,amount TEXT NOT NULL,order_id TEXT,user_id TEXT NOT NULL,created INTEGER NOT NULL,UNIQUE(payment_id,kind));
PRAGMA user_version=7;`

func scanPayment(row interface{ Scan(...any) error }) (*payment.Record, error) {
	var p payment.Record
	var data string
	err := row.Scan(&data, &p.Version)
	if errors.Is(err, sql.ErrNoRows) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	if err = json.Unmarshal([]byte(data), &p); err != nil {
		return nil, err
	}
	return &p, nil
}
func (d DB) FindPayment(ctx context.Context, id uuid.UUID) (*payment.Record, error) {
	return scanPayment(d.QueryRowContext(ctx, "SELECT document,version FROM payment_payments WHERE id=?", id.String()))
}
func (d DB) PaymentByToken(ctx context.Context, provider payment.Provider, token string) (*payment.Record, error) {
	return scanPayment(d.QueryRowContext(ctx, "SELECT document,version FROM payment_payments WHERE provider=? AND token=?", provider, token))
}
func (d DB) CreatePayment(ctx context.Context, p *payment.Record) error {
	data, e := json.Marshal(p)
	if e != nil {
		return e
	}
	res, e := d.ExecContext(ctx, `INSERT INTO payment_payments(id,user_id,order_id,invoice_id,purpose,reference,provider,status,created,updated,done,version,document) VALUES(?,?,?,?,?,?,?,?,?,?,0,1,?) ON CONFLICT DO NOTHING`, p.ID.String(), p.User, p.Order, p.Invoice, p.Purpose, p.Reference, p.Provider, p.Status, p.Created.UnixNano(), p.Updated.UnixNano(), string(data))
	if e != nil {
		return e
	}
	n, e := res.RowsAffected()
	if e != nil {
		return e
	}
	if n != 1 {
		return payment.Duplicate(p.Order != nil)
	}
	p.Version = 1
	return nil
}
func (d DB) SavePayment(ctx context.Context, p *payment.Record) error {
	p.Updated = time.Now().UTC()
	data, e := json.Marshal(p)
	if e != nil {
		return e
	}
	res, e := d.ExecContext(ctx, `UPDATE OR IGNORE payment_payments SET invoice_id=?,token=?,bank_ref=nullif(?,''),status=?,updated=?,done=?,version=version+1,document=? WHERE id=? AND version=?`, p.Invoice, p.Token, p.VerifiedRef, p.Status, p.Updated.UnixNano(), p.Done, string(data), p.ID.String(), p.Version)
	if e != nil {
		return e
	}
	n, e := res.RowsAffected()
	if e != nil {
		return e
	}
	if n != 1 {
		return payment.Conflict
	}
	p.Version++
	return nil
}
func (d DB) Payments(ctx context.Context, f payment.Filter) (payment.Page, error) {
	page := payment.Page{Items: []payment.Payment{}, Page: f.Page, Size: f.Size}
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return page, e
	}
	defer tx.Rollback()
	where := " FROM payment_payments WHERE 1=1"
	var args []any
	add := func(key string, value any) { where += " AND " + key + "?"; args = append(args, value) }
	if f.Purpose != 0 {
		add("purpose=", f.Purpose)
	}
	if f.User != "" {
		add("user_id=", f.User)
	}
	if f.Invoice != "" {
		add("invoice_id=", f.Invoice)
	}
	if f.Status != 0 {
		add("status=", f.Status)
	}
	if f.Provider != 0 {
		add("provider=", f.Provider)
	}
	if f.From != nil {
		add("created>=", f.From.UnixNano())
	}
	if f.To != nil {
		add("created<=", f.To.UnixNano())
	}
	if e = tx.QueryRowContext(ctx, "SELECT count(*)"+where, args...).Scan(&page.Total); e != nil {
		return page, e
	}
	rows, e := tx.QueryContext(ctx, "SELECT document,version"+where+" ORDER BY created DESC LIMIT ? OFFSET ?", append(args, max(0, f.Size), max(0, (f.Page-1)*f.Size))...)
	if e != nil {
		return page, e
	}
	defer rows.Close()
	for rows.Next() {
		p, e := scanPayment(rows)
		if e != nil {
			return page, e
		}
		page.Items = append(page.Items, p.Payment)
	}
	return page, rows.Err()
}
func (d DB) UnfinishedPayments(ctx context.Context) ([]uuid.UUID, error) {
	rows, e := d.QueryContext(ctx, "SELECT id FROM payment_payments WHERE status=3 AND done=0 ORDER BY updated LIMIT 50")
	if e != nil {
		return nil, e
	}
	defer rows.Close()
	var ids []uuid.UUID
	for rows.Next() {
		var id uuid.UUID
		if e = rows.Scan(&id); e != nil {
			return nil, e
		}
		ids = append(ids, id)
	}
	return ids, rows.Err()
}
func (d DB) paymentDocument(ctx context.Context, p payment.Record, kind string) (string, error) {
	var id string
	e := d.QueryRowContext(ctx, `INSERT INTO payment_documents(id,payment_id,kind,amount,order_id,user_id,created) VALUES(?,?,?,?,?,?,?) ON CONFLICT(payment_id,kind) DO UPDATE SET kind=excluded.kind RETURNING id`, uuid.NewString(), p.ID.String(), kind, p.Amount.String(), p.Order, p.User, time.Now().Unix()).Scan(&id)
	return id, e
}
func (d DB) Receipt(ctx context.Context, p payment.Record) (string, error) {
	return d.paymentDocument(ctx, p, "receipt")
}
func (d DB) Invoice(ctx context.Context, p payment.Record) (string, error) {
	return d.paymentDocument(ctx, p, "invoice-draft")
}

func (d DB) OrderPayment(ctx context.Context, order, user string) (*payment.Record, error) {
	return scanPayment(d.QueryRowContext(ctx, "SELECT document,version FROM payment_payments WHERE order_id=? AND user_id=? AND status IN(1,2,3)", order, user))
}
