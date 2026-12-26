package sqlite

import (
	"carvanak/internal/catalog"
	"context"
	"database/sql"
	"encoding/json"
	"slices"
	"strconv"
	"strings"
)

// The numeric variant key stays private to the original storefront. Public catalog
// IDs are stable GUIDs, including for records created before this migration.
const catalogV2 = `
CREATE TABLE catalog_units(id TEXT PRIMARY KEY,title TEXT NOT NULL);
CREATE TABLE catalog_currencies(id TEXT PRIMARY KEY,title TEXT NOT NULL,main INTEGER NOT NULL,precision_count INTEGER NOT NULL);
CREATE TABLE catalog_sale_types(id TEXT PRIMARY KEY,title TEXT NOT NULL,market INTEGER NOT NULL,available INTEGER NOT NULL);
CREATE TABLE catalog_stocks(id TEXT PRIMARY KEY,code INTEGER NOT NULL,title TEXT NOT NULL,active INTEGER NOT NULL);
CREATE TABLE catalog_settings(id INTEGER PRIMARY KEY CHECK(id=1),minimum_stock TEXT NOT NULL,minimum_fee TEXT NOT NULL);
INSERT INTO catalog_settings VALUES(1,'5','100');
INSERT INTO catalog_units VALUES('00000000-0000-4000-8000-000000000001','عدد');
INSERT INTO catalog_currencies VALUES('00000000-0000-4000-8000-000000000002','ریال',1,0);
INSERT INTO catalog_sale_types VALUES('00000000-0000-4000-8000-000000000003','نقدی',1,1);
INSERT INTO catalog_stocks VALUES('00000000-0000-4000-8000-000000000004',1,'انبار اصلی',1);
ALTER TABLE catalog_items ADD COLUMN revision INTEGER NOT NULL DEFAULT 1;
ALTER TABLE catalog_items ADD COLUMN public_id TEXT;
ALTER TABLE catalog_items ADD COLUMN sku TEXT;
ALTER TABLE catalog_items ADD COLUMN details TEXT NOT NULL DEFAULT '{}' CHECK(json_valid(details));
ALTER TABLE catalog_items ADD COLUMN primary_unit TEXT REFERENCES catalog_units(id);
ALTER TABLE catalog_items ADD COLUMN secondary_unit TEXT REFERENCES catalog_units(id);

CREATE TABLE catalog_prices(id TEXT PRIMARY KEY,item_id INTEGER NOT NULL REFERENCES catalog_items(id) ON DELETE CASCADE,sale_type TEXT REFERENCES catalog_sale_types(id),unit TEXT REFERENCES catalog_units(id),currency TEXT REFERENCES catalog_currencies(id),fee TEXT NOT NULL,details TEXT NOT NULL DEFAULT '{}' CHECK(json_valid(details)));
CREATE INDEX catalog_prices_by_item ON catalog_prices(item_id);
CREATE TABLE catalog_media(code TEXT COLLATE NOCASE NOT NULL,url TEXT NOT NULL,PRIMARY KEY(code,url));
CREATE UNIQUE INDEX catalog_guid ON catalog_items(public_id COLLATE NOCASE);
CREATE UNIQUE INDEX catalog_sku ON catalog_items(sku COLLATE NOCASE);
CREATE TRIGGER catalog_new_item AFTER INSERT ON catalog_items BEGIN
 UPDATE catalog_items SET public_id=coalesce(NEW.public_id,printf('10000000-0000-4000-8000-%012x',NEW.id)),sku=coalesce(NEW.sku,cast(NEW.id as text)) WHERE id=NEW.id;
END;
UPDATE catalog_items SET primary_unit='00000000-0000-4000-8000-000000000001',public_id=printf('10000000-0000-4000-8000-%012x',id),sku=cast(id as text);
INSERT INTO catalog_prices(id,item_id,sale_type,unit,currency,fee) SELECT printf('20000000-0000-4000-8000-%012x',id),id,'00000000-0000-4000-8000-000000000003',primary_unit,'00000000-0000-4000-8000-000000000002',price FROM catalog_items;
ALTER TABLE catalog_items DROP COLUMN price;
PRAGMA user_version=2;`

func readRows[T any](c context.Context, t *sql.Tx, q string, scan func(*sql.Rows, *T) error, args ...any) ([]T, error) {
	rows, e := t.QueryContext(c, q, args...)
	if e != nil {
		return nil, e
	}
	defer rows.Close()
	res := []T{}
	for rows.Next() {
		var v T
		if e = scan(rows, &v); e != nil {
			return nil, e
		}
		res = append(res, v)
	}
	return res, rows.Err()
}
func (d DB) Snapshot(c context.Context) (s catalog.Snapshot, e error) {
	return d.SnapshotItems(c, nil)
}

// A nil selection reads the entire catalog. An empty selection reads no variants.
func (d DB) SnapshotItems(c context.Context, ids []string) (s catalog.Snapshot, e error) {
	where := ""
	var args []any
	if ids != nil {
		encoded, err := json.Marshal(ids)
		if err != nil {
			return s, err
		}
		args = []any{string(encoded)}
		where = " WHERE i.public_id COLLATE NOCASE IN (SELECT value FROM json_each(?))"
	}
	t, e := d.BeginTx(c, &sql.TxOptions{ReadOnly: true})
	if e != nil {
		return s, e
	}
	defer t.Rollback()
	var minimumFee catalog.Number
	if e = t.QueryRowContext(c, "SELECT minimum_stock,minimum_fee FROM catalog_settings").Scan(&s.MinimumStock, &minimumFee); e != nil {
		return
	}
	s.Units, e = readRows(c, t, "SELECT id,title FROM catalog_units ORDER BY rowid", func(r *sql.Rows, v *catalog.UnitDTO) error { return r.Scan(&v.Id, &v.Title) })
	if e != nil {
		return
	}
	s.Stocks, e = readRows(c, t, "SELECT id,code,title,active FROM catalog_stocks ORDER BY rowid", func(r *sql.Rows, v *catalog.StockDTO) error { return r.Scan(&v.Id, &v.Code, &v.Title, &v.IsActive) })
	if e != nil {
		return
	}
	s.Currencies, e = readRows(c, t, "SELECT id,title,main,precision_count FROM catalog_currencies ORDER BY rowid", func(r *sql.Rows, v *catalog.CurrencyDTO) error {
		return r.Scan(&v.Id, &v.Title, &v.IsMain, &v.PrecisionCount)
	})
	if e != nil {
		return
	}
	s.SaleTypes, e = readRows(c, t, "SELECT id,title,market,available FROM catalog_sale_types ORDER BY rowid", func(r *sql.Rows, v *catalog.SaleTypeDTO) error {
		return r.Scan(&v.Id, &v.Title, &v.Market, &v.IsAvailable)
	})
	if e != nil {
		return
	}
	units := map[string]*catalog.UnitDTO{}
	for i := range s.Units {
		v := &s.Units[i]
		units[v.Id] = v
	}
	currencies := map[string]*catalog.CurrencyDTO{}
	for i := range s.Currencies {
		v := &s.Currencies[i]
		currencies[v.Id] = v
	}
	sales := map[string]*catalog.SaleTypeDTO{}
	for i := range s.SaleTypes {
		v := &s.SaleTypes[i]
		sales[v.Id] = v
	}
	s.Items, e = readRows(c, t, `SELECT i.details,i.revision,i.public_id,i.sku,p.id,p.name,i.color,i.size,cast(i.stock as text),coalesce(i.primary_unit,''),coalesce(i.secondary_unit,'') FROM catalog_items i JOIN catalog_products p ON p.id=i.product`+where+` ORDER BY i.id`, func(r *sql.Rows, v *catalog.ItemDTO) error {
		var meta, id, code, title, color, size, primary, secondary string
		var qty catalog.Number
		if err := r.Scan(&meta, &v.Revision, &id, &code, &v.GroupID, &title, &color, &size, &qty, &primary, &secondary); err != nil {
			return err
		}
		v.IsActive = true
		v.IsSellable = true
		v.Type = 1
		if err := json.Unmarshal([]byte(meta), v); err != nil {
			return err
		}
		v.GroupName = title
		v.Color = color
		v.Size = size
		v.Id = id
		v.Code = code
		v.Title = strings.TrimSpace(strings.Join([]string{title, color, size}, " "))
		v.TotalInventory = qty
		v.PrimaryUnit = units[primary]
		v.SecondaryUnit = units[secondary]
		return nil
	}, args...)
	if e != nil {
		return
	}
	items := map[string]*catalog.ItemDTO{}
	for i := range s.Items {
		v := &s.Items[i]
		items[v.Id] = v
	}
	s.Prices, e = readRows(c, t, `SELECT p.details,p.id,p.id=printf('20000000-0000-4000-8000-%012x',i.id),i.public_id,coalesce(p.sale_type,''),coalesce(p.unit,''),coalesce(p.currency,''),p.fee FROM catalog_prices p JOIN catalog_items i ON i.id=p.item_id`+where+` ORDER BY p.rowid`, func(r *sql.Rows, v *catalog.PriceDTO) error {
		var meta, id, item, sale, unit, curr string
		var fee catalog.Number
		var native bool
		if err := r.Scan(&meta, &id, &native, &item, &sale, &unit, &curr, &fee); err != nil {
			return err
		}
		if err := json.Unmarshal([]byte(meta), v); err != nil {
			return err
		}
		v.Id = id
		v.Item = items[item]
		if native {
			v.Item.NativePrice = fee.IntPart()
		}
		v.SaleType = sales[sale]
		v.Unit = units[unit]
		v.Currency = currencies[curr]
		v.Fee = fee
		return nil
	}, args...)
	if e != nil {
		return
	}
	if minimumFee.IsPositive() {
		s.Prices = slices.DeleteFunc(s.Prices, func(p catalog.PriceDTO) bool { return p.Fee.LessThan(minimumFee.Decimal) })
	}
	s.Media = map[string][]catalog.ProductMediaDTO{}
	_, e = readRows(c, t, "SELECT code,url FROM catalog_media ORDER BY rowid", func(r *sql.Rows, _ *struct{}) error {
		var code, url string
		if err := r.Scan(&code, &url); err != nil {
			return err
		}
		key := strings.ToLower(strings.TrimSpace(code))
		s.Media[key] = append(s.Media[key], catalog.ProductMediaDTO{Url: url})
		return nil
	})
	if e != nil {
		return
	}
	return s, t.Commit()
}

func (d DB) WriteMaster(c context.Context, kind, id string, v *catalog.Master, create bool) error {
	table := map[string]string{"stock": "catalog_stocks", "saletype": "catalog_sale_types", "currency": "catalog_currencies", "unit": "catalog_units"}[kind]
	if table == "" {
		return catalog.Invalid
	}
	var query string
	var args []any
	if v == nil {
		// These keys are referenced by the native product creation path even when empty.
		if strings.HasPrefix(id, "00000000-0000-4000-8000-00000000000") && kind != "stock" {
			return catalog.InUse
		}
		query = "DELETE FROM " + table + " WHERE id=? COLLATE NOCASE"
		args = []any{id}
	} else {
		fields := []string{"title"}
		args = []any{v.Title}
		switch kind {
		case "stock":
			fields = append(fields, "code", "active")
			args = append(args, v.Code, v.IsActive)
		case "saletype":
			fields = append(fields, "market", "available")
			args = append(args, v.Market, v.IsAvailable)
		case "currency":
			fields = append(fields, "main", "precision_count")
			args = append(args, v.IsMain, v.PrecisionCount)
		}
		args = append(args, id)
		if create {
			query = "INSERT INTO " + table + "(" + strings.Join(fields, ",") + ",id) VALUES(" + strings.Repeat("?,", len(fields)) + "?)"
		} else {
			query = "UPDATE " + table + " SET " + strings.Join(fields, "=?,") + "=? WHERE id=? COLLATE NOCASE"
		}
	}
	result, e := d.ExecContext(c, query, args...)
	if e != nil {
		if strings.Contains(e.Error(), "FOREIGN KEY") {
			return catalog.InUse
		}
		return e
	}
	n, e := result.RowsAffected()
	if e != nil {
		return e
	}
	if n == 0 {
		return catalog.Missing
	}
	return nil
}

func (d DB) UpdateVariant(c context.Context, id string, v catalog.VariantEdit) error {
	t, e := d.BeginTx(c, nil)
	if e != nil {
		return e
	}
	defer t.Rollback()
	var item, rev int64
	var code string
	e = t.QueryRowContext(c, "SELECT id,revision,sku FROM catalog_items WHERE public_id=? COLLATE NOCASE", id).Scan(&item, &rev, &code)
	if e == sql.ErrNoRows {
		return catalog.Missing
	}
	if e != nil {
		return e
	}
	if rev != v.Revision {
		return catalog.InUse
	}
	meta, e := json.Marshal(map[string]any{"barcode": v.Barcode, "isActive": v.IsActive, "isSellable": v.IsSellable, "taxRate": v.TaxRate, "dutyRate": v.DutyRate, "unitsRatio": v.UnitsRatio, "weight": v.Weight, "volume": v.Volume, "consumerFee": v.ConsumerFee})
	if e != nil {
		return e
	}
	_, e = t.ExecContext(c, "UPDATE catalog_items SET sku=?,stock=?,details=json_patch(details,?),primary_unit=?,secondary_unit=?,revision=revision+1 WHERE id=?", v.Code, v.Stock, string(meta), v.PrimaryUnitId, v.SecondaryUnitId, item)
	if e != nil {
		if strings.Contains(e.Error(), "UNIQUE") {
			return catalog.InUse
		}
		if strings.Contains(e.Error(), "FOREIGN KEY") {
			return catalog.Invalid
		}
		return e
	}
	result, e := t.ExecContext(c, "UPDATE catalog_prices SET fee=?,unit=? WHERE id=printf('20000000-0000-4000-8000-%012x',?)", v.Price, v.PrimaryUnitId, item)
	if e != nil {
		return e
	}
	if n, e := result.RowsAffected(); e != nil || n != 1 {
		return catalog.Missing
	}
	if v.Media == nil {
		_, e = t.ExecContext(c, "UPDATE catalog_media SET code=? WHERE code=?", v.Code, code)
	} else {
		var assets []string
		for _, url := range v.Media {
			if id, ok := strings.CutPrefix(url, "/media/library/"); ok {
				if !strings.HasPrefix(id, "m_") {
					return catalog.Invalid
				}
				assets = append(assets, id)
			}
		}
		if err := catalogAssetRefs(c, t, "sku:"+strconv.FormatInt(item, 10), assets); err != nil {
			return err
		}
		if _, e = t.ExecContext(c, "DELETE FROM catalog_media WHERE code=?", code); e != nil {
			return e
		}
		for _, u := range v.Media {
			if _, e = t.ExecContext(c, "INSERT OR IGNORE INTO catalog_media(code,url) VALUES(?,?)", v.Code, u); e != nil {
				return e
			}
		}
	}
	if e != nil {
		return e
	}
	return t.Commit()
}

// MediaCodes projects the visible stock-descending page without materializing prices.
func (d DB) MediaCodes(ctx context.Context, offset int) ([]string, error) {
	rows, err := d.QueryContext(ctx, `SELECT sku FROM catalog_items
 WHERE coalesce(json_extract(details,'$.isActive'),1)=1
 AND coalesce(json_extract(details,'$.isSellable'),1)=1
 AND coalesce(json_extract(details,'$.type'),1)=1
 ORDER BY stock DESC, public_id COLLATE NOCASE DESC LIMIT 20 OFFSET ?`, offset)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var codes []string
	for rows.Next() {
		var code string
		if err = rows.Scan(&code); err != nil {
			return nil, err
		}
		codes = append(codes, code)
	}
	return codes, rows.Err()
}
