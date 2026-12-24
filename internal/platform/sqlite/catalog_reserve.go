package sqlite

import (
	"carvanak/internal/catalog"
	"context"
	"database/sql"
)

// Only the catalog adapter updates stock. The caller owns the transaction.
func reserveCatalogItem(ctx context.Context, tx *sql.Tx, id string, q catalog.Number) (bool, error) {
	if !q.IsPositive() {
		return false, nil
	}
	res, e := tx.ExecContext(ctx, "UPDATE catalog_items SET stock=stock-?,revision=revision+1 WHERE public_id=? COLLATE NOCASE AND stock>=?", q.String(), id, q.String())
	if e != nil {
		return false, e
	}
	n, e := res.RowsAffected()
	return n == 1, e
}
