package sqlite

import (
	"carvanak/internal/discount"
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"time"
)

const discountSchema = `
CREATE TABLE discount_coupons(code TEXT PRIMARY KEY,document TEXT NOT NULL CHECK(json_valid(document)));
CREATE TABLE discount_redemptions(order_id TEXT PRIMARY KEY,code TEXT NOT NULL REFERENCES discount_coupons(code),customer TEXT NOT NULL,document TEXT NOT NULL CHECK(json_valid(document)));
CREATE INDEX discount_usage ON discount_redemptions(code,customer);
PRAGMA user_version=10;`

type couponReader interface {
	QueryRowContext(context.Context, string, ...any) *sql.Row
}

func couponUsage(ctx context.Context, r couponReader, code, customer string) (*discount.Coupon, int, int, error) {
	var raw []byte
	var total, mine int
	e := r.QueryRowContext(ctx, `SELECT document,(SELECT count(*) FROM discount_redemptions WHERE code=c.code),(SELECT count(*) FROM discount_redemptions WHERE code=c.code AND customer=?) FROM discount_coupons c WHERE code=?`, customer, code).Scan(&raw, &total, &mine)
	if errors.Is(e, sql.ErrNoRows) {
		return nil, 0, 0, nil
	}
	if e != nil {
		return nil, 0, 0, e
	}
	var c discount.Coupon
	e = json.Unmarshal(raw, &c)
	return &c, total, mine, e
}
func (d DB) CouponUsage(ctx context.Context, code, customer string) (*discount.Coupon, int, int, error) {
	return couponUsage(ctx, d, code, customer)
}
func (d DB) SaveCoupon(ctx context.Context, c discount.Coupon, update bool) error {
	if e := c.Validate(); e != nil {
		return e
	}
	raw, e := json.Marshal(c)
	if e != nil {
		return e
	}
	var result sql.Result
	if update {
		result, e = d.ExecContext(ctx, `UPDATE discount_coupons SET document=? WHERE code=? AND (? IS NULL OR ?>=(SELECT count(*) FROM discount_redemptions WHERE code=?))`, string(raw), c.Code, c.MaxUses, c.MaxUses, c.Code)
	} else {
		result, e = d.ExecContext(ctx, "INSERT INTO discount_coupons VALUES(?,?) ON CONFLICT(code) DO NOTHING", c.Code, string(raw))
	}
	if e != nil {
		return e
	}
	n, e := result.RowsAffected()
	if e != nil {
		return e
	}
	if n == 0 {
		if update {
			old, _, _, err := d.CouponUsage(ctx, c.Code, "")
			if err != nil {
				return err
			}
			if old == nil {
				return discount.Missing
			}
		}
		return discount.Conflict
	}
	return nil
}
func discountRows[T any](ctx context.Context, d DB, q string, args ...any) ([]T, error) {
	rows, e := d.QueryContext(ctx, q, args...)
	if e != nil {
		return nil, e
	}
	defer rows.Close()
	out := []T{}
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
func (d DB) Coupons(ctx context.Context) ([]discount.Coupon, error) {
	return discountRows[discount.Coupon](ctx, d, "SELECT document FROM discount_coupons ORDER BY code")
}
func (d DB) Redemptions(ctx context.Context, code string) ([]discount.Redemption, error) {
	return discountRows[discount.Redemption](ctx, d, "SELECT document FROM discount_redemptions WHERE code=? ORDER BY rowid DESC", discount.Normalize(code))
}

// The order writer holds the SQLite write lock. Repeat all time and quota
// checks here so two carts cannot spend the same last use.
func redeemCoupon(ctx context.Context, tx *sql.Tx, id, customer string, u discount.Use) error {
	c, total, mine, e := couponUsage(ctx, tx, u.Input.Code, customer)
	if e != nil {
		return e
	}
	now := time.Now().UTC()
	q := discount.Evaluate(c, u.Input, total, mine, now)
	if !q.Valid || u.Input.Customer != customer || q.ItemID != u.Quote.ItemID || !q.Discount.Equal(u.Quote.Discount.Decimal) || !q.Net.Equal(u.Quote.Net.Decimal) {
		return discount.Conflict
	}
	r := discount.Redemption{OrderID: id, Customer: customer, Code: c.Code, Amount: q.Discount, Created: now}
	raw, e := json.Marshal(r)
	if e != nil {
		return e
	}
	_, e = tx.ExecContext(ctx, "INSERT INTO discount_redemptions VALUES(?,?,?,?)", id, c.Code, customer, string(raw))
	return e
}
