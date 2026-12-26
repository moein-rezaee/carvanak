package sqlite

import (
	"database/sql"
	"fmt"
	"strings"
)

// Freeze the v17 list here. Later modules own their schema and migrations.
var keyedTables18 = strings.Fields(`
 catalog_units catalog_currencies catalog_sale_types catalog_stocks catalog_prices
 customer_customers customer_phones customer_addresses customer_countries
 customer_cities customer_provinces customer_categories basket_baskets
 payment_payments payment_documents invoice_receipts notification_subscriptions
 referral_types referral_referrers referral_attributions ticketing_tickets
 licensing_licenses licensing_events integration_store integration_keys media_files media_pending`)

func migrateInternalKeys(tx *sql.Tx) error {
	for _, name := range keyedTables18 {
		if err := splitKey(tx, name); err != nil {
			return fmt.Errorf("split key %s: %w", name, err)
		}
	}
	var broken int
	if err := tx.QueryRow("SELECT count(*) FROM pragma_foreign_key_check").Scan(&broken); err != nil {
		return err
	}
	if broken != 0 {
		return fmt.Errorf("migration rejected: %d foreign key violations", broken)
	}
	_, err := tx.Exec("PRAGMA user_version=18")
	return err
}

func splitKey(tx *sql.Tx, name string) error {
	var ddl string
	err := tx.QueryRow("SELECT sql FROM sqlite_schema WHERE type='table' AND name=?", name).Scan(&ddl)
	if err == sql.ErrNoRows {
		return nil
	} // older installations may omit modules
	if err != nil {
		return err
	}
	_, body, ok := strings.Cut(ddl, "(")
	const old = "id TEXT PRIMARY KEY"
	if !ok || !strings.HasPrefix(strings.TrimSpace(body), old) {
		return fmt.Errorf("unexpected v17 schema")
	}
	body = strings.Replace(body, old, "internal_id INTEGER PRIMARY KEY, id TEXT NOT NULL UNIQUE", 1)
	// Copy the original rowid to preserve insertion order and gaps. Install
	// triggers only after the copy so no business events or sync rows fire.
	rows, err := tx.Query("SELECT sql FROM sqlite_schema WHERE tbl_name=? AND type IN ('index','trigger') AND sql IS NOT NULL ORDER BY rowid", name)
	if err != nil {
		return err
	}
	defer rows.Close()
	var objects []string
	for rows.Next() {
		var q string
		if err = rows.Scan(&q); err != nil {
			return err
		}
		objects = append(objects, q)
	}
	if err = rows.Err(); err != nil {
		return err
	}
	for _, q := range append([]string{
		"CREATE TABLE key18_stage (" + body,
		"INSERT INTO key18_stage SELECT rowid,* FROM " + name,
		"DROP TABLE " + name,
		"ALTER TABLE key18_stage RENAME TO " + name,
	}, objects...) {
		if _, err = tx.Exec(q); err != nil {
			return err
		}
	}
	return nil
}
