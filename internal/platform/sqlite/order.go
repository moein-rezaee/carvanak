package sqlite

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"strings"
	"time"

	"carvanak/internal/order"
)

const orderSchema = `
CREATE TABLE order_orders(seq INTEGER PRIMARY KEY,id TEXT UNIQUE COLLATE NOCASE NOT NULL,customer TEXT COLLATE NOCASE NOT NULL,status INTEGER NOT NULL,document TEXT NOT NULL CHECK(json_valid(document)));
CREATE INDEX order_customer ON order_orders(customer,status,seq);
CREATE TABLE order_claims(key TEXT PRIMARY KEY,owner TEXT NOT NULL,value TEXT NOT NULL,order_id TEXT NOT NULL REFERENCES order_orders(id),expires INTEGER NOT NULL);
CREATE INDEX order_expiry ON order_claims(expires);
CREATE TABLE order_events(seq INTEGER PRIMARY KEY,order_id TEXT NOT NULL REFERENCES order_orders(id),kind TEXT NOT NULL,payload TEXT NOT NULL);
PRAGMA user_version=6;`

func scanOrder(row interface{ Scan(...any) error }) (*order.Order, error) {
	var o order.Order
	var raw string
	e := row.Scan(&raw, &o.Status)
	if errors.Is(e, sql.ErrNoRows) {
		return nil, nil
	}
	if e != nil {
		return nil, e
	}
	if e = json.Unmarshal([]byte(raw), &o); e != nil {
		return nil, e
	}
	return &o, nil
}
func (d DB) FindOrder(ctx context.Context, id string) (*order.Order, error) {
	return scanOrder(d.QueryRowContext(ctx, "SELECT document,status FROM order_orders WHERE id=?", id))
}
func (d DB) ListOrders(ctx context.Context, f order.Filter) (order.Page, error) {
	p := order.Page{Items: []order.Order{}, Page: f.Page, Size: f.Size}
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return p, e
	}
	defer tx.Rollback()
	where := " FROM order_orders WHERE coalesce(json_extract(document,'$.archived'),0)=0"
	args := []any{}
	if f.Customer != "" {
		where += " AND customer=?"
		args = append(args, f.Customer)
	}
	if f.Status != nil {
		where += " AND status=?"
		args = append(args, *f.Status)
	}
	if e = tx.QueryRowContext(ctx, "SELECT count(*)"+where, args...).Scan(&p.Total); e != nil {
		return p, e
	}
	rows, e := tx.QueryContext(ctx, "SELECT document,status"+where+" ORDER BY seq DESC LIMIT ? OFFSET ?", append(args, f.Size, (f.Page-1)*f.Size)...)
	if e != nil {
		return p, e
	}
	defer rows.Close()
	for rows.Next() {
		o, e := scanOrder(rows)
		if e != nil {
			return p, e
		}
		p.Items = append(p.Items, *o)
	}
	return p, rows.Err()
}

type orderReader interface {
	QueryRowContext(context.Context, string, ...any) *sql.Row
}

func previous(ctx context.Context, db orderReader, c order.Claim) (string, error) {
	var id, owner, value string
	e := db.QueryRowContext(ctx, "SELECT order_id,owner,value FROM order_claims WHERE key=? AND expires>?", c.Key, time.Now().Unix()).Scan(&id, &owner, &value)
	if errors.Is(e, sql.ErrNoRows) {
		return "", nil
	}
	if e != nil {
		return "", e
	}
	if owner != c.Owner || value != c.Value {
		if strings.HasPrefix(c.Key, "wallet:") {
			return "", &order.Fault{Status: 409, Code: "WalletTopUpIntentConflict", Detail: "TopUpIntentId was already used with different wallet top-up data."}
		}
		return "", &order.Fault{Status: 409, Code: "OrderCreationInProgress", Detail: "An order for this basket is already being created. Retry shortly."}
	}
	return id, nil
}
func (d DB) PreviousOrder(ctx context.Context, c order.Claim) (string, error) {
	return previous(ctx, d, c)
}
func (d DB) InsertOrder(ctx context.Context, o order.Order, c order.Claim, reserve bool) (string, error) {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return "", e
	}
	defer tx.Rollback()
	id, err := insertOrder(ctx, tx, o, c, reserve)
	if err != nil {
		return "", err
	}
	return id, tx.Commit()
}
func (d DB) InsertOrders(ctx context.Context, rows []order.PendingOrder) ([]string, error) {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return nil, e
	}
	defer tx.Rollback()
	ids := make([]string, 0, len(rows))
	for _, row := range rows {
		id, e := insertOrder(ctx, tx, row.Order, row.Claim, false)
		if e != nil {
			return nil, e
		}
		ids = append(ids, id)
	}
	return ids, tx.Commit()
}
func (d DB) ArchiveOrder(ctx context.Context, id string) error {
	res, e := d.ExecContext(ctx, `UPDATE order_orders SET document=json_set(document,'$.archived',json('true')) WHERE id=? AND json_extract(document,'$.closed')=1 AND coalesce(json_extract(document,'$.archived'),0)=0`, id)
	if e != nil {
		return e
	}
	if n, e := res.RowsAffected(); e != nil {
		return e
	} else if n == 1 {
		return nil
	}
	o, e := d.FindOrder(ctx, id)
	if e != nil {
		return e
	}
	if o == nil || o.Archived {
		return order.Missing(id, false)
	}
	return &order.Fault{Status: 409, Code: "OrderNotClosed", Detail: "Close the order before archiving it."}
}
func insertOrder(ctx context.Context, tx *sql.Tx, o order.Order, c order.Claim, reserve bool) (string, error) {
	var e error
	// Take the SQLite write lock before rechecking the claim across processes.
	if _, e = tx.ExecContext(ctx, "DELETE FROM order_claims WHERE expires<=?", time.Now().Unix()); e != nil {
		return "", e
	}
	if c.Key != "" {
		if id, e := previous(ctx, tx, c); e != nil || id != "" {
			return id, e
		}
	}
	if reserve && c.BasketVersion > 0 {
		if err := checkBasketLock(ctx, tx, strings.TrimPrefix(c.Key, "checkout:"), c.BasketVersion); err != nil {
			return "", err
		}
	}
	if c.ReferralCode != "" {
		if e = linkReferral(ctx, tx, o.ID, o.CustomerID, c.ReferralCode); e != nil {
			return "", e
		}
	}
	if c.Coupon != nil {
		if e = redeemCoupon(ctx, tx, o.ID, o.CustomerID, *c.Coupon); e != nil {
			return "", e
		}
	}
	if reserve {
		for _, l := range o.Items {
			ok, err := reserveCatalogItem(ctx, tx, l.ItemID, l.Quantity)
			if err != nil {
				return "", err
			}
			if !ok {
				return "", &order.Fault{Status: 400, Code: "CheckoutValidationFailed", Detail: "Checkout validation failed: insufficient stock."}
			}
		}
	}
	raw, e := json.Marshal(o)
	if e != nil {
		return "", e
	}
	if _, e = tx.ExecContext(ctx, "INSERT INTO order_orders(id,customer,status,document) VALUES(?,?,?,?)", o.ID, o.CustomerID, o.Status, string(raw)); e != nil {
		return "", e
	}
	if c.Key != "" {
		expires := time.Now().Add(24 * time.Hour).Unix()
		if strings.HasPrefix(c.Key, "checkout:") {
			expires = 1 << 62
		}
		if _, e = tx.ExecContext(ctx, "INSERT INTO order_claims VALUES(?,?,?,?,?)", c.Key, c.Owner, c.Value, o.ID, expires); e != nil {
			return "", e
		}
	}
	var total order.Amount
	for _, l := range o.Items {
		total.Decimal = total.Add(l.Net.Decimal)
	}
	payload, e := json.Marshal(map[string]any{"orderId": o.ID, "customerId": o.CustomerID, "correlationId": o.CustomerID, "addressId": o.AddressID, "currencyId": o.CurrencyID, "itemCount": len(o.Items), "orderDate": o.Date, "orderNumber": o.Number, "totalAmount": total})
	if e != nil {
		return "", e
	}
	if _, e = tx.ExecContext(ctx, "INSERT INTO order_events(order_id,kind,payload) VALUES(?,'OrderCreated',?)", o.ID, string(payload)); e != nil {
		return "", e
	}
	return o.ID, nil
}
func (d DB) ChangeOrders(ctx context.Context, ids []string, change func(*order.Order), update bool) error {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	for _, id := range ids {
		o, e := scanOrder(tx.QueryRowContext(ctx, "SELECT document,status FROM order_orders WHERE id=?", id))
		if e != nil {
			return e
		}
		if o == nil || o.Archived {
			return order.Missing(id, update)
		}
		change(o)
		raw, e := json.Marshal(o)
		if e != nil {
			return e
		}
		if _, e = tx.ExecContext(ctx, "UPDATE order_orders SET document=?,status=? WHERE id=?", string(raw), o.Status, id); e != nil {
			return e
		}
	}
	return tx.Commit()
}

func (d DB) CheckoutOrderID(ctx context.Context, basketID string) (string, error) {
	return checkoutReceipt(ctx, d, basketID)
}
func checkoutReceipt(ctx context.Context, d orderReader, basketID string) (string, error) {
	var id string
	err := d.QueryRowContext(ctx, "SELECT order_id FROM order_claims WHERE key=?", "checkout:"+basketID).Scan(&id)
	if errors.Is(err, sql.ErrNoRows) {
		return "", nil
	}
	return id, err
}
