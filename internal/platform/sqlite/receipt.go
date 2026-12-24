package sqlite

import (
	"carvanak/internal/invoice"
	"context"
	"crypto/sha256"
	"database/sql"
	"encoding/json"
	"errors"
	"github.com/google/uuid"
	"strings"
	"time"
)

const receiptSchema = `
CREATE TABLE invoice_receipts(id TEXT PRIMARY KEY,invoice_id TEXT UNIQUE COLLATE NOCASE REFERENCES invoice_invoices(id),claim TEXT NOT NULL UNIQUE,reference TEXT UNIQUE,document TEXT NOT NULL CHECK(json_valid(document)));
CREATE TABLE invoice_pos(request TEXT PRIMARY KEY,invoice_id TEXT NOT NULL REFERENCES invoice_invoices(id),amount TEXT NOT NULL,token BLOB NOT NULL UNIQUE,expires INTEGER NOT NULL,completed INTEGER NOT NULL DEFAULT 0);`

func (d DB) SaveReceipt(ctx context.Context, r invoice.Receipt, request, ref string) (string, error) {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return "", e
	}
	defer tx.Rollback()
	var old, claimID string
	e = tx.QueryRowContext(ctx, "SELECT id,coalesce(invoice_id,'') FROM invoice_receipts WHERE claim=?", r.IdempotencyKey).Scan(&old, &claimID)
	if e == nil {
		if !strings.EqualFold(claimID, r.InvoiceID) {
			return "", &invoice.Fault{Status: 409, Code: "ReceiptConflict", Detail: "Receipt belongs to another invoice."}
		}
		return old, nil
	}
	if !errors.Is(e, sql.ErrNoRows) {
		return "", e
	}
	id := uuid.NewString()
	if r.InvoiceID != "" {
		v, e := readInvoice(tx.QueryRowContext(ctx, invoiceSelect+" WHERE id=?", r.InvoiceID))
		if e != nil {
			return "", e
		}
		if v == nil {
			return "", &invoice.Fault{Status: 404, Code: "InvoiceNotFound", Detail: "Invoice not found."}
		}
		if v.Paid {
			return "", &invoice.Fault{Status: 409, Code: "InvoiceAlreadyPaid", Detail: "Invoice is already paid."}
		}
		if v.Net == nil || !r.Total().Equal(v.Net.Decimal) {
			return "", &invoice.Fault{Status: 400, Code: "AmountMismatch", Detail: "Amount does not match invoice."}
		}
		r.CustomerID = v.Customer
		if _, e = tx.ExecContext(ctx, "UPDATE invoice_invoices SET paid_by=? WHERE id=?", id, r.InvoiceID); e != nil {
			return "", e
		}
	}
	raw, e := json.Marshal(r)
	if e != nil {
		return "", e
	}
	res, e := tx.ExecContext(ctx, "INSERT INTO invoice_receipts VALUES(?,nullif(?,''),?,nullif(?,''),?) ON CONFLICT DO NOTHING", id, r.InvoiceID, r.IdempotencyKey, ref, string(raw))
	if e != nil {
		return "", e
	}
	if n, e := res.RowsAffected(); e != nil || n != 1 {
		return "", &invoice.Fault{Status: 409, Code: "ReceiptConflict", Detail: "Duplicate receipt reference."}
	}
	if request != "" {
		if _, e = tx.ExecContext(ctx, "UPDATE invoice_pos SET completed=1,expires=? WHERE request=?", time.Now().Unix()+86400, request); e != nil {
			return "", e
		}
	}
	return id, tx.Commit()
}
func (d DB) ReceiptForQuotation(ctx context.Context, id string) (string, error) {
	var out string
	e := d.QueryRowContext(ctx, "SELECT r.id FROM invoice_receipts r JOIN invoice_invoices i ON i.id=r.invoice_id WHERE i.source=?", id).Scan(&out)
	if errors.Is(e, sql.ErrNoRows) {
		return "", nil
	}
	return out, e
}
func (d DB) RegisterPOS(ctx context.Context, p invoice.Pending, token string, expires time.Time) error {
	if len(token) < 32 || p.RequestID == "" || !p.Amount.IsPositive() || !expires.After(time.Now()) {
		return errors.New("invalid POS registration")
	}
	digest := sha256.Sum256([]byte(token))
	_, e := d.ExecContext(ctx, "INSERT INTO invoice_pos(request,invoice_id,amount,token,expires) VALUES(?,?,?,?,?)", p.RequestID, p.InvoiceID, p.Amount.String(), digest[:], expires.Unix())
	return e
}
func (d DB) PendingPOS(ctx context.Context, id, token string) (*invoice.Pending, error) {
	key := "request"
	var val any = id
	if token != "" {
		key = "token"
		digest := sha256.Sum256([]byte(token))
		val = digest[:]
	}
	var v invoice.Pending
	e := d.QueryRowContext(ctx, "SELECT request,invoice_id,amount,completed FROM invoice_pos WHERE "+key+"=? AND expires>?", val, time.Now().Unix()).Scan(&v.RequestID, &v.InvoiceID, &v.Amount.Decimal, &v.Completed)
	if errors.Is(e, sql.ErrNoRows) {
		return nil, nil
	}
	return &v, e
}
func (d DB) FinishPOS(ctx context.Context, id string) error {
	_, e := d.ExecContext(ctx, "UPDATE invoice_pos SET completed=1,expires=? WHERE request=?", time.Now().Unix()+86400, id)
	return e
}
