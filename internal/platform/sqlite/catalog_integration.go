package sqlite

import (
	"carvanak/internal/catalog"
	i "carvanak/internal/integration"
	"context"
	"database/sql"
	"encoding/json"
	"github.com/google/uuid"
)

// The catalog adapter owns the writes. Its caller supplies the same transaction
// used to validate the feed version and persist the idempotency result.
func applyCatalogMutation(ctx context.Context, tx *sql.Tx, w i.Write) (i.Result, error) {
	out := i.Result{ID: uuid.NewString(), Item: w.Item}
	var item int64
	var stock catalog.Number
	e := tx.QueryRowContext(ctx, "SELECT id,cast(stock AS TEXT) FROM catalog_items WHERE public_id=? COLLATE NOCASE", w.Item).Scan(&item, &stock)
	if e == sql.ErrNoRows {
		return out, i.Missing
	}
	if e != nil {
		return out, e
	}
	switch w.Operation {
	case "inventory":
		var enabled bool
		if e = tx.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM catalog_stocks WHERE id=? AND active=1)", w.Stock).Scan(&enabled); e != nil {
			return out, e
		}
		if !enabled {
			return out, i.Invalid
		}
		stock, e = catalog.AdjustStock(stock, w.Delta)
		if e != nil {
			return out, i.Invalid
		}
		if _, e = tx.ExecContext(ctx, "UPDATE catalog_items SET stock=?,revision=revision+1 WHERE id=?", stock.String(), item); e != nil {
			return out, e
		}
	case "prices":
		if !catalog.ValidNativePrice(w.Price) {
			return out, i.Invalid
		}
		res, err := tx.ExecContext(ctx, "UPDATE catalog_prices SET fee=? WHERE is_native=1 AND item_id=?", w.Price, item)
		if err != nil {
			return out, err
		}
		if n, _ := res.RowsAffected(); n != 1 {
			return out, i.Missing
		}
		if _, e = tx.ExecContext(ctx, "UPDATE catalog_items SET revision=revision+1 WHERE id=?", item); e != nil {
			return out, e
		}
		out.Price = &w.Price
	default:
		return out, i.Invalid
	}
	out.Stock = json.Number(stock.String())
	return out, nil
}

var catalogExports = map[string]projection{
	"products":   {"catalog_products", "business_id", `json_object('id',business_id,'name',name)`},
	"items":      {"catalog_items", "public_id", `json_object('id',public_id,'productId',(SELECT business_id FROM catalog_products WHERE id=src.product),'sku',sku,'color',color,'size',size,'stock',stock,'revision',revision,'unitId',primary_unit,'secondaryUnitId',secondary_unit,'details',json_remove(details,'$.id'))`},
	"prices":     {"catalog_prices", "id", `json_object('id',id,'itemId',(SELECT public_id FROM catalog_items WHERE id=src.item_id),'fee',fee,'unitId',unit,'currencyId',currency,'saleTypeId',sale_type)`},
	"stocks":     {"catalog_stocks", "id", `json_object('id',id,'code',code,'title',title,'active',active)`},
	"units":      {"catalog_units", "id", `json_object('id',id,'title',title)`},
	"currencies": {"catalog_currencies", "id", `json_object('id',id,'title',title,'main',main,'precision',precision_count)`},
	"sale-types": {"catalog_sale_types", "id", `json_object('id',id,'title',title,'market',market,'available',available)`},
}
