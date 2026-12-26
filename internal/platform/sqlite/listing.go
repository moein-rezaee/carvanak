package sqlite

import (
	"carvanak/internal/catalog"
	"context"
	"database/sql"
	"encoding/json"
	"fmt"
	"github.com/google/uuid"
	"strings"
)

func listingError(e error) error {
	if e == nil {
		return nil
	}
	if e == sql.ErrNoRows {
		return catalog.Missing
	}
	if strings.Contains(e.Error(), "UNIQUE") {
		return catalog.InUse
	}
	if strings.Contains(e.Error(), "FOREIGN KEY") {
		return catalog.Invalid
	}
	return e
}
func (d DB) WriteItem(ctx context.Context, id string, v *catalog.ItemWrite) (string, error) {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return "", e
	}
	defer tx.Rollback()
	var row, group int64
	var code, title, color, size string
	if id != "" {
		e = tx.QueryRowContext(ctx, `SELECT i.id,i.product,i.sku,p.name,i.color,i.size FROM catalog_items i JOIN catalog_products p ON p.id=i.product WHERE i.public_id=? COLLATE NOCASE`, id).Scan(&row, &group, &code, &title, &color, &size)
		if e != nil {
			return "", listingError(e)
		}
	}
	if v == nil {
		var used bool
		if e = tx.QueryRowContext(ctx, `SELECT EXISTS(SELECT 1 FROM catalog_prices WHERE item_id=?) OR EXISTS(SELECT 1 FROM catalog_media WHERE code=?) OR EXISTS(SELECT 1 FROM catalog_items WHERE id=? AND stock<>0) OR EXISTS(SELECT 1 FROM catalog_profiles WHERE product=?)`, row, code, row, group).Scan(&used); e != nil {
			return "", e
		}
		if used {
			return "", catalog.InUse
		}
		if _, e = tx.ExecContext(ctx, "DELETE FROM catalog_items WHERE id=?", row); e != nil {
			return "", listingError(e)
		}
		_, e = tx.ExecContext(ctx, "DELETE FROM catalog_products WHERE id=? AND NOT EXISTS(SELECT 1 FROM catalog_items WHERE product=?)", group, group)
		if e != nil {
			return "", e
		}
		return id, tx.Commit()
	}
	v.Code = strings.TrimSpace(v.Code)
	v.Title = strings.TrimSpace(v.Title)
	if v.Code == "" || v.Title == "" {
		return "", catalog.Invalid
	}
	meta := v.ItemDTO
	meta.PrimaryUnit = nil
	meta.SecondaryUnit = nil
	raw, e := json.Marshal(meta)
	if e != nil {
		return "", e
	}
	if id == "" {
		id = uuid.NewString()
		r, e := tx.ExecContext(ctx, "INSERT INTO catalog_products(name) VALUES(?)", v.Title)
		if e != nil {
			return "", e
		}
		group, e = r.LastInsertId()
		if e != nil {
			return "", e
		}
		_, e = tx.ExecContext(ctx, `INSERT INTO catalog_items(product,color,size,stock,public_id,sku,details,primary_unit,secondary_unit) VALUES(?,'','',0,?,?,?,?,?)`, group, id, v.Code, string(raw), v.PrimaryUnitId, v.SecondaryUnitId)
		if e != nil {
			return "", listingError(e)
		}
	} else {
		if v.Title != strings.TrimSpace(strings.Join([]string{title, color, size}, " ")) {
			if color != "" || size != "" {
				return "", catalog.InUse
			}
			r, e := tx.ExecContext(ctx, "UPDATE catalog_products SET name=? WHERE id=? AND (SELECT count(*) FROM catalog_items WHERE product=?)=1", v.Title, group, group)
			if e != nil {
				return "", e
			}
			if n, _ := r.RowsAffected(); n != 1 {
				return "", catalog.InUse
			}
		}
		_, e = tx.ExecContext(ctx, `UPDATE catalog_items SET sku=?,details=?,primary_unit=coalesce(?,primary_unit),secondary_unit=?,revision=revision+1 WHERE id=?`, v.Code, string(raw), v.PrimaryUnitId, v.SecondaryUnitId, row)
		if e != nil {
			return "", listingError(e)
		}
		if _, e = tx.ExecContext(ctx, "UPDATE catalog_media SET code=? WHERE code=?", v.Code, code); e != nil {
			return "", listingError(e)
		}
	}
	return id, tx.Commit()
}
func (d DB) WritePrice(ctx context.Context, id string, v *catalog.PriceWrite) (string, error) {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return "", e
	}
	defer tx.Rollback()
	var row int64
	if id != "" {
		if e = tx.QueryRowContext(ctx, "SELECT item_id FROM catalog_prices WHERE id=?", id).Scan(&row); e != nil {
			return "", listingError(e)
		}
	}
	if v == nil {
		if id == fmt.Sprintf("20000000-0000-4000-8000-%012x", row) {
			var sellable bool
			if e = tx.QueryRowContext(ctx, `SELECT stock>0 OR coalesce(json_extract(details,'$.isSellable'),1) FROM catalog_items WHERE id=?`, row).Scan(&sellable); e != nil {
				return "", e
			}
			if sellable {
				return "", catalog.InUse
			}
		}
		_, e = tx.ExecContext(ctx, "DELETE FROM catalog_prices WHERE id=?", id)
	} else {
		var target int64
		if e = tx.QueryRowContext(ctx, "SELECT id FROM catalog_items WHERE public_id=? COLLATE NOCASE", v.ItemId).Scan(&target); e != nil {
			return "", listingError(e)
		}
		if row != 0 && row != target {
			return "", catalog.Invalid
		}
		row = target
		native := fmt.Sprintf("20000000-0000-4000-8000-%012x", row)
		create := id == ""
		if create {
			var exists bool
			if e = tx.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM catalog_prices WHERE id=?)", native).Scan(&exists); e != nil {
				return "", e
			}
			id = native
			if exists {
				id = uuid.NewString()
			}
		}
		if id == native && (!v.Fee.IsPositive() || !v.Fee.IsInteger() || v.Fee.IntPart() <= 0 || v.Fee.String() != fmt.Sprint(v.Fee.IntPart())) {
			return "", catalog.Invalid
		}
		meta := v.PriceDTO
		meta.Item = nil
		meta.SaleType = nil
		meta.Currency = nil
		meta.Unit = nil
		raw, err := json.Marshal(meta)
		if err != nil {
			return "", err
		}
		query := "UPDATE catalog_prices SET item_id=?,sale_type=?,unit=?,currency=?,fee=?,details=? WHERE id=?"
		if create {
			query = "INSERT INTO catalog_prices(item_id,sale_type,unit,currency,fee,details,id) VALUES(?,?,?,?,?,?,?)"
		}
		_, e = tx.ExecContext(ctx, query, row, v.SaleTypeId, v.UnitId, v.CurrencyId, v.Fee.String(), string(raw), id)
	}
	if e != nil {
		return "", listingError(e)
	}
	if _, e = tx.ExecContext(ctx, "UPDATE catalog_items SET revision=revision+1 WHERE id=?", row); e != nil {
		return "", e
	}
	return id, tx.Commit()
}
