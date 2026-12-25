package sqlite

import (
	"carvanak/internal/invoice"
	"carvanak/internal/platform/purchase"
	"context"

	"database/sql"
	"encoding/json"
	"errors"
	"github.com/google/uuid"
	"strings"
)

const receiptSchema = `
CREATE TABLE invoice_receipts(id TEXT PRIMARY KEY,invoice_id TEXT UNIQUE COLLATE NOCASE REFERENCES invoice_invoices(id),claim TEXT NOT NULL UNIQUE,document TEXT NOT NULL CHECK(json_valid(document)));
`

func (d DB) SaveReceipt(ctx context.Context, r invoice.Receipt) (string, error) {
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
		if e = accrueReferral(ctx, tx, purchase.FromInvoice(*v)); e != nil {
			return "", e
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
	res, e := tx.ExecContext(ctx, "INSERT INTO invoice_receipts(id,invoice_id,claim,document) VALUES(?,nullif(?,''),?,?) ON CONFLICT DO NOTHING", id, r.InvoiceID, r.IdempotencyKey, string(raw))
	if e != nil {
		return "", e
	}
	if n, e := res.RowsAffected(); e != nil || n != 1 {
		return "", &invoice.Fault{Status: 409, Code: "ReceiptConflict", Detail: "Duplicate receipt reference."}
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
