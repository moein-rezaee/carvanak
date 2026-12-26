package sqlite

import (
	"database/sql"
	"fmt"
	"strings"
)

const catalogBase = ` CREATE TABLE catalog_products(id INTEGER PRIMARY KEY,name TEXT NOT NULL);
 CREATE TABLE catalog_items(id INTEGER PRIMARY KEY,product INTEGER NOT NULL REFERENCES catalog_products(id),color TEXT NOT NULL,size TEXT NOT NULL,price INTEGER NOT NULL CHECK(price>0),stock INTEGER NOT NULL CHECK(stock>=0),UNIQUE(product,color,size));
`

// A legacy schema can be installed after the global migration has passed its
// revision. Replay its private key conversion only on first installation.
func activateSchemas(tx *sql.Tx, enabled func(string) bool) error {
	for _, m := range []struct{ id, table, ddl string }{
		{"catalog", "catalog_products", catalogBase + catalogV2 + taxonomySchema},
		{"customer", "customer_customers", ""},
		{"media", "media_files", mediaSchema},
		{"order", "order_orders", orderSchema},
		{"invoice", "invoice_invoices", invoiceSchema + receiptSchema},
		{"payment", "payment_payments", paymentSchema + invoicePaymentIndex},
		{"referral", "referral_types", referralSchema},
		{"basket", "basket_baskets", basketSchema},
		{"notification", "notification_subscriptions", notificationSchema},
		{"discount", "discount_coupons", discountSchema},
		{"ticketing", "ticketing_tickets", ticketSchema},
		{"licensing", "licensing_licenses", licensingSchema},
		{"content", "content_entries", contentDDL},
		{"navigation", "navigation_items", navigationDDL},
		{"theme", "theme_state", themeSchema + homeSchema},
		{"wishlist", "wishlist_items", wishlistSchema},
		{"reviews", "reviews_entries", reviewsSchema},
		{"ratings", "ratings_votes", ratingsSchema},
		{"integration", "integration_store", ""},
	} {
		if !enabled(m.id) {
			continue
		}
		// Pre-registry releases also shipped partial databases. A surviving
		// domain table is not proof that its original install script can run again.
		exists, e := hasTable(tx, m.table)
		if e != nil {
			return e
		}
		if exists {
			continue
		}
		var partial bool
		if e = tx.QueryRow("SELECT EXISTS(SELECT 1 FROM sqlite_schema WHERE type='table' AND name GLOB ?)", m.id+"_*").Scan(&partial); e != nil {
			return e
		}
		if partial {
			// Some old module-only databases contain taxonomy without a
			// catalog. Preserve those IDs and install just the missing base.
			var taxonomyOnly bool
			if m.id == "catalog" {
				if e = tx.QueryRow(`SELECT count(*)=4 AND count(*) FILTER(WHERE name IN ('catalog_terms','catalog_profiles','catalog_memberships','catalog_properties'))=4 FROM sqlite_schema WHERE type='table' AND name GLOB 'catalog_*'`).Scan(&taxonomyOnly); e != nil {
					return e
				}
			}
			if taxonomyOnly {
				m.ddl = catalogBase + catalogV2
			} else {
				installed, err := hasTable(tx, "options_shop")
				if err != nil {
					return err
				}
				if !installed && m.id == "catalog" {
					continue
				}
				return fmt.Errorf("incomplete %s schema: missing %s", m.id, m.table)
			}
		}
		switch m.id {
		case "customer":
			e = migrateCustomer(tx)
		case "catalog":
			if _, e = tx.Exec(m.ddl); e == nil {
				e = migratePublicIDs(tx)
			}
		case "integration":
			if e = migrateIntegration(tx); e == nil {
				for _, kind := range []string{"products", "items", "prices"} {
					if e = publishProjection(tx, kind, projections[kind]); e != nil {
						break
					}
				}
			}
		default:
			_, e = tx.Exec(m.ddl)
		}
		if e != nil {
			return fmt.Errorf("install %s: %w", m.id, e)
		}
		for _, table := range keyedTables18 {
			if strings.HasPrefix(table, m.id+"_") {
				if e = splitKey(tx, table); e != nil {
					return e
				}
			}
		}
		if _, e = tx.Exec("PRAGMA user_version=24"); e != nil {
			return e
		}
	}
	return nil
}
