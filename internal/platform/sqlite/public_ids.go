package sqlite

import (
	"carvanak/internal/catalog"
	"context"
	"database/sql"
	"database/sql/driver"
	"encoding/json"
	"github.com/google/uuid"
	"modernc.org/sqlite"
	"strings"
)

// Non-deterministic functions are used only during migration and insertion.
// The generated text projection uses built-in functions so backups remain portable.
func init() {
	sqlite.MustRegisterScalarFunction("carvanak_uuid", 0, func(*sqlite.FunctionContext, []driver.Value) (driver.Value, error) {
		u, e := uuid.NewRandom()
		return u.String(), e
	})
	sqlite.MustRegisterScalarFunction("carvanak_uuid_bytes", 0, func(*sqlite.FunctionContext, []driver.Value) (driver.Value, error) {
		u, e := uuid.NewRandom()
		return u[:], e
	})
}
func hasTable(tx *sql.Tx, table string) (bool, error) {
	var ok bool
	e := tx.QueryRow("SELECT EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name=?)", table).Scan(&ok)
	return ok, e
}

func migratePublicIDs(tx *sql.Tx) error {
	for _, table := range []string{"catalog_products", "catalog_terms"} {
		ok, e := hasTable(tx, table)
		if e != nil {
			return e
		}
		if !ok {
			continue
		}
		var assigned bool
		if e = tx.QueryRow("SELECT EXISTS(SELECT 1 FROM pragma_table_xinfo(?) WHERE name='business_id')", table).Scan(&assigned); e != nil {
			return e
		}
		if assigned {
			continue
		}
		_, e = tx.Exec(strings.ReplaceAll(`
 ALTER TABLE tbl ADD COLUMN public_key BLOB CHECK(public_key IS NULL OR (typeof(public_key)='blob' AND length(public_key)=16));
 ALTER TABLE tbl ADD COLUMN business_id TEXT GENERATED ALWAYS AS (CASE WHEN public_key IS NOT NULL THEN lower(substr(hex(public_key),1,8)||'-'||substr(hex(public_key),9,4)||'-'||substr(hex(public_key),13,4)||'-'||substr(hex(public_key),17,4)||'-'||substr(hex(public_key),21)) END) VIRTUAL;
 UPDATE tbl SET public_key=carvanak_uuid_bytes();
 CREATE UNIQUE INDEX tbl_public ON tbl(public_key);
 CREATE TRIGGER tbl_stable BEFORE UPDATE OF public_key ON tbl WHEN OLD.public_key IS NOT NULL AND NEW.public_key IS NOT OLD.public_key BEGIN
 SELECT raise(ABORT,'public identifier is immutable'); END;
 CREATE TRIGGER tbl_identity AFTER INSERT ON tbl WHEN NEW.public_key IS NULL BEGIN
 UPDATE tbl SET public_key=carvanak_uuid_bytes() WHERE id=NEW.id; END;`, "tbl", table))
		if e != nil {
			return e
		}
	}
	items, e := hasTable(tx, "catalog_items")
	if e != nil {
		return e
	}
	feed, e := hasTable(tx, "integration_feed")
	if e != nil {
		return e
	}
	if feed {
		for _, table := range []string{"catalog_products", "catalog_items", "catalog_prices"} {
			for _, verb := range []string{"INSERT", "UPDATE", "DELETE"} {
				if _, e = tx.Exec("DROP TRIGGER IF EXISTS publish_" + table + "_" + verb); e != nil {
					return e
				}
			}
		}
	}
	if items {
		_, e = tx.Exec(`DROP TRIGGER IF EXISTS catalog_new_item;
 ALTER TABLE catalog_prices ADD COLUMN is_native INTEGER NOT NULL DEFAULT 0 CHECK(is_native IN (0,1));
 UPDATE catalog_prices SET is_native=1 WHERE id=printf('20000000-0000-4000-8000-%012x',item_id);
 CREATE UNIQUE INDEX catalog_one_native ON catalog_prices(item_id) WHERE is_native=1;
 CREATE TEMP TABLE old_to_new(old TEXT PRIMARY KEY COLLATE NOCASE,fresh TEXT UNIQUE NOT NULL);
 INSERT INTO old_to_new SELECT public_id,carvanak_uuid() FROM catalog_items WHERE public_id=printf('10000000-0000-4000-8000-%012x',id);
 INSERT INTO old_to_new SELECT id,carvanak_uuid() FROM catalog_prices WHERE is_native=1;
 UPDATE catalog_items SET public_id=(SELECT fresh FROM old_to_new WHERE old=public_id) WHERE public_id IN (SELECT old FROM old_to_new);
 UPDATE catalog_prices SET id=(SELECT fresh FROM old_to_new WHERE old=catalog_prices.id) WHERE is_native=1;
 CREATE TRIGGER catalog_new_item AFTER INSERT ON catalog_items WHEN NEW.public_id IS NULL OR NEW.sku IS NULL BEGIN
 UPDATE catalog_items SET public_id=coalesce(NEW.public_id,carvanak_uuid()),sku=coalesce(NEW.sku,carvanak_uuid()) WHERE id=NEW.id; END;`)
		if e != nil {
			return e
		}
		// Rewrite typed references only. Never replace IDs embedded in notes, signatures or opaque tokens.
		for _, col := range []string{"basket_baskets.document", "order_orders.document", "invoice_invoices.document", "invoice_values.document", "discount_coupons.document", "discount_redemptions.document", "integration_writes.result", "integration_audit.entry"} {
			table, column, _ := strings.Cut(col, ".")
			ok, e := hasTable(tx, table)
			if e != nil {
				return e
			}
			if !ok {
				continue
			}
			query := strings.NewReplacer("@table", table, "@doc", column).Replace(`
 CREATE TEMP TABLE refs AS SELECT src.rowid AS rid,j.fullkey AS path,m.fresh AS replacement FROM @table src,json_tree(src.@doc) j JOIN old_to_new m ON m.old=j.atom WHERE lower(j.key) IN ('itemid','priceid');
 CREATE INDEX refs_by_row ON refs(rid);
 `)
			if _, e = tx.Exec(query); e != nil {
				return e
			}
			// Materialize the paths so updates do not interfere with the JSON scan.
			for {
				var n int
				if e = tx.QueryRow("SELECT count(*) FROM refs").Scan(&n); e != nil {
					return e
				}
				if n == 0 {
					break
				}
				_, e = tx.Exec(strings.NewReplacer("@table", table, "@doc", column).Replace(`
 UPDATE @table AS src SET @doc=(SELECT json_set(src.@doc,path,replacement) FROM refs WHERE rid=src.rowid ORDER BY rowid LIMIT 1) WHERE rowid IN (SELECT rid FROM refs);
 DELETE FROM refs WHERE rowid IN (SELECT min(rowid) FROM refs GROUP BY rid);`))
				if e != nil {
					return e
				}
			}
			if _, e = tx.Exec("DROP TABLE refs"); e != nil {
				return e
			}
		}
		if _, e = tx.Exec("CREATE TABLE catalog_retired_ids AS SELECT * FROM old_to_new; DROP TABLE old_to_new"); e != nil {
			return e
		}
	}
	if feed {
		if _, e = tx.Exec(`UPDATE integration_store SET floor=max(floor,coalesce((SELECT max(seq) FROM integration_feed),0))+1 WHERE EXISTS(SELECT 1 FROM integration_feed WHERE resource IN ('products','items','prices'));
 UPDATE sqlite_sequence SET seq=max(seq,(SELECT floor FROM integration_store)) WHERE name='integration_feed';
 CREATE TEMP TABLE retained AS SELECT resource,entity,deleted FROM integration_feed WHERE seq<=(SELECT floor FROM integration_store) AND resource NOT IN ('products','items','prices') ORDER BY seq;
 INSERT OR REPLACE INTO integration_feed(resource,entity,deleted) SELECT * FROM retained;
 DROP TABLE retained;
 DELETE FROM integration_feed WHERE resource IN ('products','items','prices');`); e != nil {
			return e
		}
		for _, kind := range []string{"products", "items", "prices"} {
			if e = publishProjection(tx, kind, projections[kind]); e != nil {
				return e
			}
		}
	}
	// Do not change the stored owner or legacy wallet idempotency keys.
	if _, e = tx.Exec("CREATE TABLE IF NOT EXISTS identity_public_users(subject TEXT PRIMARY KEY, public_id TEXT NOT NULL UNIQUE)"); e != nil {
		return e
	}
	_, e = tx.Exec("PRAGMA user_version=17")
	return e
}

func (d DB) GroupID(ctx context.Context, key string) (int64, error) {
	u, e := uuid.Parse(key)
	if e != nil || u.String() != key {
		return 0, catalog.Missing
	}
	var id int64
	e = d.QueryRowContext(ctx, "SELECT id FROM catalog_products WHERE public_key=?", u[:]).Scan(&id)
	if e == sql.ErrNoRows {
		return 0, catalog.Missing
	}
	return id, e
}

func (d DB) PublicUsers(ctx context.Context, subjects []string) (map[string]string, error) {
	raw, e := json.Marshal(subjects)
	if e != nil {
		return nil, e
	}
	// Only materialize missing aliases. No module table or trigger depends on identity.
	read := func() (map[string]string, error) {
		rows, e := d.QueryContext(ctx, "SELECT subject,public_id FROM identity_public_users WHERE subject IN (SELECT value FROM json_each(?))", string(raw))
		if e != nil {
			return nil, e
		}
		defer rows.Close()
		m := map[string]string{}
		for rows.Next() {
			var subject, id string
			if e = rows.Scan(&subject, &id); e != nil {
				return nil, e
			}
			m[subject] = id
		}
		return m, rows.Err()
	}
	ids, e := read()
	if e != nil {
		return nil, e
	}
	for _, subject := range subjects {
		if ids[subject] != "" {
			continue
		}
		if _, e = d.ExecContext(ctx, `INSERT INTO identity_public_users(subject,public_id)
 SELECT value,carvanak_uuid() FROM (SELECT DISTINCT value FROM json_each(?))
 WHERE true ON CONFLICT(subject) DO NOTHING`, string(raw)); e != nil {
			return nil, e
		}
		return read()
	}
	return ids, nil
}
func (d DB) UserSubject(ctx context.Context, id string) (string, error) {
	var s string
	e := d.QueryRowContext(ctx, "SELECT subject FROM identity_public_users WHERE public_id=?", id).Scan(&s)
	if e == sql.ErrNoRows {
		return id, nil
	}
	return s, e
}
