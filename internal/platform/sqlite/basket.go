package sqlite

import (
	"carvanak/internal/basket"
	"context"
	"database/sql"
	"encoding/json"
	"errors"
)

const basketSchema = `
CREATE TABLE basket_baskets(id TEXT PRIMARY KEY, user_id TEXT NOT NULL, status INTEGER NOT NULL, updated INTEGER NOT NULL, version INTEGER NOT NULL, document TEXT NOT NULL CHECK(json_valid(document)));
CREATE UNIQUE INDEX basket_current ON basket_baskets(user_id) WHERE status IN (1,2);
CREATE INDEX basket_recent ON basket_baskets(updated DESC,id);
PRAGMA user_version=5;`

func scanCart(row interface{ Scan(...any) error }) (*basket.Cart, error) {
	var c basket.Cart
	var raw string
	e := row.Scan(&raw, &c.Version)
	if errors.Is(e, sql.ErrNoRows) {
		return nil, nil
	}
	if e != nil {
		return nil, e
	}
	e = json.Unmarshal([]byte(raw), &c)
	return &c, e
}
func (d DB) CurrentBasket(ctx context.Context, user string) (*basket.Cart, error) {
	return scanCart(d.QueryRowContext(ctx, "SELECT document,version FROM basket_baskets WHERE user_id=? AND status IN (1,2)", user))
}
func (d DB) BasketByID(ctx context.Context, id string) (*basket.Cart, error) {
	return scanCart(d.QueryRowContext(ctx, "SELECT document,version FROM basket_baskets WHERE id=?", id))
}
func (d DB) BasketPage(ctx context.Context, page, size int) ([]basket.Cart, int, error) {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return nil, 0, e
	}
	defer tx.Rollback()
	var total int
	if e = tx.QueryRowContext(ctx, "SELECT count(*) FROM basket_baskets").Scan(&total); e != nil {
		return nil, 0, e
	}
	out := []basket.Cart{}
	rows, e := tx.QueryContext(ctx, "SELECT document,version FROM basket_baskets ORDER BY updated DESC,id LIMIT ? OFFSET ?", size, (page-1)*size)
	if e != nil {
		return nil, 0, e
	}
	defer rows.Close()
	for rows.Next() {
		c, e := scanCart(rows)
		if e != nil {
			return nil, 0, e
		}
		out = append(out, *c)
	}
	return out, total, rows.Err()
}

// Persist the aggregate and its replacement atomically. Version checks also fence stale checkouts.
func (d DB) SaveBasket(ctx context.Context, c, next *basket.Cart) error {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	for _, v := range []*basket.Cart{c, next} {
		if v == nil {
			continue
		}
		raw, err := json.Marshal(v)
		if err != nil {
			return err
		}
		var result sql.Result
		if v.Version == 0 {
			result, e = tx.ExecContext(ctx, "INSERT INTO basket_baskets(id,user_id,status,updated,version,document) VALUES(?,?,?,?,1,?) ON CONFLICT DO NOTHING", v.ID.String(), v.User, v.Status, v.Updated.UnixNano(), string(raw))
		} else {
			result, e = tx.ExecContext(ctx, "UPDATE basket_baskets SET status=?,updated=?,version=version+1,document=? WHERE id=? AND user_id=? AND version=?", v.Status, v.Updated.UnixNano(), string(raw), v.ID.String(), v.User, v.Version)
		}
		if e != nil {
			return e
		}
		n, err := result.RowsAffected()
		if err != nil {
			return err
		}
		if n != 1 {
			return basket.Conflict
		}
		// Close the race between checking a receipt and reactivating a stale cart.
		if v.Status == basket.Active && v.Payment == 2 && v.Version > 0 {
			id, err := checkoutReceipt(ctx, tx, v.ID.String())
			if err != nil {
				return err
			}
			if id != "" {
				return basket.Conflict
			}
		}
	}
	if e = tx.Commit(); e == nil {
		c.Version++
		if next != nil {
			next.Version++
		}
	}
	return e
}

// A late order writer must still own the same checkout lock.
func checkBasketLock(ctx context.Context, tx *sql.Tx, id string, version int64) error {
	var held bool
	err := tx.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM basket_baskets WHERE id=? AND version=? AND status=?)", id, version, basket.Locked).Scan(&held)
	if err != nil {
		return err
	}
	if !held {
		return basket.Conflict
	}
	return nil
}
