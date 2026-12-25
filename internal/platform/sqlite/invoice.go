package sqlite

import (
	"carvanak/internal/invoice"
	"carvanak/internal/platform/purchase"
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"strings"
	"time"
)

const invoiceSchema = `
CREATE TABLE invoice_values(source TEXT PRIMARY KEY COLLATE NOCASE,document TEXT NOT NULL CHECK(json_valid(document)));
CREATE TABLE invoice_invoices(seq INTEGER PRIMARY KEY,id TEXT NOT NULL UNIQUE COLLATE NOCASE,source TEXT UNIQUE COLLATE NOCASE,customer TEXT NOT NULL COLLATE NOCASE,order_id TEXT COLLATE NOCASE,issued INTEGER,paid_by TEXT UNIQUE,document TEXT NOT NULL CHECK(json_valid(document)));
CREATE INDEX invoice_customer_date ON invoice_invoices(customer,issued DESC);
CREATE INDEX invoice_order ON invoice_invoices(order_id);
CREATE INDEX invoice_date ON invoice_invoices(issued DESC);
PRAGMA user_version=8;`

func readInvoice(row interface{ Scan(...any) error }) (*invoice.Document, error) {
	var raw string
	var paid bool
	e := row.Scan(&raw, &paid)
	if errors.Is(e, sql.ErrNoRows) {
		return nil, nil
	}
	if e != nil {
		return nil, e
	}
	var v invoice.Document
	if e = json.Unmarshal([]byte(raw), &v); e != nil {
		return nil, e
	}
	v.Paid = paid
	return &v, nil
}

const invoiceSelect = "SELECT document,paid_by IS NOT NULL FROM invoice_invoices"

func (d DB) FindInvoice(ctx context.Context, id string) (*invoice.Document, error) {
	return readInvoice(d.QueryRowContext(ctx, invoiceSelect+" WHERE id=?", id))
}
func (d DB) InsertInvoices(ctx context.Context, docs []invoice.Document) ([]invoice.Document, error) {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return nil, e
	}
	defer tx.Rollback()
	for i, v := range docs {
		raw, e := json.Marshal(v)
		if e != nil {
			return nil, e
		}
		var date any
		if v.Date != nil {
			date = time.Time(*v.Date).UnixMicro()
		}
		source := v.Order
		if source == nil {
			source = v.Quotation
		}
		res, e := tx.ExecContext(ctx, "INSERT INTO invoice_invoices(id,source,customer,order_id,issued,document) VALUES(?,?,?,?,?,?) ON CONFLICT(source) DO NOTHING", v.ID, source, v.Customer, v.Order, date, string(raw))
		if e != nil {
			return nil, e
		}
		n, e := res.RowsAffected()
		if e != nil {
			return nil, e
		}
		if n == 0 {
			old, e := readInvoice(tx.QueryRowContext(ctx, invoiceSelect+" WHERE source=?", source))
			if e != nil {
				return nil, e
			}
			if old == nil {
				return nil, sql.ErrNoRows
			}
			docs[i] = *old
		}
	}
	return docs, tx.Commit()
}
func (d DB) SettleInvoice(ctx context.Context, id, paymentID, receiptID string, total invoice.Amount) error {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	v, e := readInvoice(tx.QueryRowContext(ctx, invoiceSelect+" WHERE id=?", id))
	if e != nil {
		return e
	}
	if v == nil || v.Net == nil || !v.Net.Equal(total.Decimal) || paymentID == "" || receiptID == "" {
		return errors.New("invoice settlement mismatch")
	}
	res, e := tx.ExecContext(ctx, "UPDATE invoice_invoices SET paid_by=? WHERE id=? AND (paid_by IS NULL OR paid_by=?)", paymentID, id, paymentID)
	if e != nil {
		return e
	}
	if n, e := res.RowsAffected(); e != nil || n != 1 {
		return errors.New("invoice already paid")
	}
	if e = accrueReferral(ctx, tx, purchase.FromInvoice(*v)); e != nil {
		return e
	}
	raw, e := json.Marshal(map[string]any{"invoiceId": id, "paymentId": paymentID, "amount": total})
	if e != nil {
		return e
	}
	_, e = tx.ExecContext(ctx, "INSERT INTO invoice_receipts(id,invoice_id,claim,document) VALUES(?,?,?,?) ON CONFLICT(claim) DO NOTHING", receiptID, id, "payment:"+paymentID, string(raw))
	if e != nil {
		return e
	}
	return tx.Commit()
}
func (d DB) ListInvoices(ctx context.Context, f invoice.Filter) (invoice.Page[invoice.Document], error) {
	p := invoice.Page[invoice.Document]{Items: []invoice.Document{}, Page: f.Page, Size: f.Size}
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return p, e
	}
	defer tx.Rollback()
	where := " WHERE 1=1"
	var args []any
	add := func(key string, val any) { where += " AND " + key + "?"; args = append(args, val) }
	if strings.TrimSpace(f.Customer) != "" {
		add("customer=", f.Customer)
	}
	if strings.TrimSpace(f.Order) != "" {
		add("order_id=", f.Order)
	}
	if f.Paid != nil {
		add("(paid_by IS NOT NULL)=", *f.Paid)
	}
	if f.From != nil {
		add("issued>=", f.From.UnixMicro())
	}
	if f.To != nil {
		add("issued<=", f.To.UnixMicro())
	}
	if e = tx.QueryRowContext(ctx, "SELECT COUNT(*) FROM invoice_invoices"+where, args...).Scan(&p.Total); e != nil {
		return p, e
	}
	rows, e := tx.QueryContext(ctx, invoiceSelect+where+" ORDER BY issued DESC,seq DESC LIMIT ? OFFSET ?", append(args, max(0, f.Size), max(0, (f.Page-1)*f.Size))...)
	if e != nil {
		return p, e
	}
	defer rows.Close()
	for rows.Next() {
		v, e := readInvoice(rows)
		if e != nil {
			return p, e
		}
		p.Items = append(p.Items, *v)
	}
	return p, rows.Err()
}

func (d DB) InvoiceValues(ctx context.Context, id string) (*invoice.IssueValues, error) {
	var raw string
	e := d.QueryRowContext(ctx, "SELECT document FROM invoice_values WHERE source=?", id).Scan(&raw)
	if errors.Is(e, sql.ErrNoRows) {
		return nil, nil
	}
	if e != nil {
		return nil, e
	}
	var v invoice.IssueValues
	if e = json.Unmarshal([]byte(raw), &v); e != nil {
		return nil, e
	}
	return &v, nil
}
func (d DB) SaveInvoiceValues(ctx context.Context, id string, v invoice.IssueValues) error {
	if v.Date.IsZero() || strings.TrimSpace(id) == "" {
		return errors.New("missing invoice date or source")
	}
	raw, e := json.Marshal(v)
	if e != nil {
		return e
	}
	res, e := d.ExecContext(ctx, "INSERT INTO invoice_values(source,document) SELECT ?,? WHERE NOT EXISTS (SELECT 1 FROM invoice_invoices WHERE source=?) ON CONFLICT(source) DO UPDATE SET document=excluded.document", id, string(raw), id)
	if e != nil {
		return e
	}
	if n, e := res.RowsAffected(); e != nil || n != 1 {
		return errors.New("invoice already issued")
	}
	return nil
}

func (d DB) InvoiceForSource(ctx context.Context, id string) (*invoice.Document, error) {
	return readInvoice(d.QueryRowContext(ctx, invoiceSelect+" WHERE source=?", id))
}
