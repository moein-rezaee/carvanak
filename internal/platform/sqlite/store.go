package sqlite

import (
	"carvanak/internal/catalog"
	"carvanak/internal/identity"
	"context"
	"database/sql"
	"errors"
	_ "modernc.org/sqlite"
	"net/url"
	"path/filepath"
)

type DB struct{ *sql.DB }

func Open(path string) (DB, error) { return OpenModules(path, true) }
func OpenModules(path string, withRatings bool) (DB, error) {
	abs, e := filepath.Abs(path)
	if e != nil {
		return DB{}, e
	}
	u := url.URL{Scheme: "file", Path: abs}
	db, e := sql.Open("sqlite", u.String()+"?_pragma=busy_timeout(5000)&_pragma=foreign_keys(1)&_pragma=synchronous(FULL)")
	if e != nil {
		return DB{}, e
	}
	db.SetMaxOpenConns(1)
	if e = migrateModules(db, withRatings); e != nil {
		db.Close()
		return DB{}, e
	}
	return DB{db}, nil
}
func migrate(db *sql.DB) error { return migrateModules(db, true) }
func migrateModules(db *sql.DB, withRatings bool) (err error) {
	if _, e := db.Exec("PRAGMA journal_mode=WAL"); e != nil {
		return e
	}
	// Rebuild tables on one pinned connection. Foreign key enforcement must
	// be toggled outside the transaction and restored before returning it.
	ctx := context.Background()
	conn, e := db.Conn(ctx)
	if e != nil {
		return e
	}
	defer conn.Close()
	var current int
	if e = conn.QueryRowContext(ctx, "PRAGMA user_version").Scan(&current); e != nil {
		return e
	}
	if current == 24 {
		if withRatings {
			_, err = conn.ExecContext(ctx, ratingsSchema)
			return err
		}
		return nil
	}
	if _, e = conn.ExecContext(ctx, "PRAGMA foreign_keys=OFF; PRAGMA legacy_alter_table=ON"); e != nil {
		return e
	}
	defer func() {
		_, reset := conn.ExecContext(ctx, "PRAGMA legacy_alter_table=OFF; PRAGMA foreign_keys=ON")
		if reset != nil {
			err = errors.Join(err, reset)
		}
	}()
	tx, e := conn.BeginTx(ctx, nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	var v int
	if e = tx.QueryRow("PRAGMA user_version").Scan(&v); e != nil {
		return e
	}
	if v > 24 {
		return errors.New("unsupported schema")
	}
	if v == 0 {
		_, e = tx.Exec(`
 CREATE TABLE options_shop(id INTEGER PRIMARY KEY CHECK(id=1),name TEXT NOT NULL,lang TEXT NOT NULL,unit TEXT NOT NULL,kind TEXT NOT NULL DEFAULT 'physical');
 CREATE TABLE identity_owner(id INTEGER PRIMARY KEY CHECK(id=1),email TEXT NOT NULL,salt BLOB NOT NULL,hash BLOB NOT NULL);
 CREATE TABLE identity_sessions(hash BLOB PRIMARY KEY,expires INTEGER NOT NULL);
 CREATE TABLE catalog_products(id INTEGER PRIMARY KEY,name TEXT NOT NULL);
 CREATE TABLE catalog_items(id INTEGER PRIMARY KEY,product INTEGER NOT NULL REFERENCES catalog_products(id),color TEXT NOT NULL,size TEXT NOT NULL,price INTEGER NOT NULL CHECK(price>0),stock INTEGER NOT NULL CHECK(stock>=0),UNIQUE(product,color,size));
 PRAGMA user_version=1;`)
		if e != nil {
			return e
		}
	}
	if v < 2 {
		if _, e = tx.Exec(catalogV2); e != nil {
			return e
		}
	}
	if v < 3 {
		if e = migrateCustomer(tx); e != nil {
			return e
		}
	}
	if v < 4 {
		if _, e = tx.Exec("CREATE TABLE identity_customer_sessions(hash BLOB PRIMARY KEY,phone TEXT NOT NULL,expires INTEGER NOT NULL); PRAGMA user_version=4;"); e != nil {
			return e
		}
	}
	if v < 5 {
		if _, e = tx.Exec(basketSchema); e != nil {
			return e
		}
	}
	if v < 6 {
		if _, e = tx.Exec(orderSchema); e != nil {
			return e
		}
	}
	if v < 7 {
		if _, e = tx.Exec(paymentSchema); e != nil {
			return e
		}
	}
	if v < 8 {
		if _, e = tx.Exec(invoiceSchema + invoicePaymentIndex + receiptSchema); e != nil {
			return e
		}
	}
	if v < 9 {
		if _, e = tx.Exec(notificationSchema); e != nil {
			return e
		}
	}
	if v < 10 {
		if _, e = tx.Exec(discountSchema); e != nil {
			return e
		}
	}
	if v < 11 {
		if _, e = tx.Exec(referralSchema); e != nil {
			return e
		}
	}
	if v < 12 {
		if _, e = tx.Exec(ticketSchema); e != nil {
			return e
		}
	}
	if v < 13 {
		if _, e = tx.Exec(licensingSchema); e != nil {
			return e
		}
	}
	if v < 14 {
		if e = migrateIntegration(tx); e != nil {
			return e
		}
	}
	if v < 15 {
		if _, e = tx.Exec(taxonomySchema); e != nil {
			return e
		}
	}
	if v < 16 {
		if _, e = tx.Exec(mediaSchema); e != nil {
			return e
		}
	}
	if v < 17 {
		if e = migratePublicIDs(tx); e != nil {
			return e
		}
	}
	if v < 18 {
		if e = migrateInternalKeys(tx); e != nil {
			return e
		}
	}
	if v < 19 {
		if _, e = tx.Exec(publishingSchema); e != nil {
			return e
		}
	}
	if v < 20 {
		if _, e = tx.Exec(themeSchema); e != nil {
			return e
		}
	}
	if v < 21 {
		if _, e = tx.Exec(homeSchema); e != nil {
			return e
		}
	}
	if v < 22 {
		if _, e = tx.Exec(loginSchema); e != nil {
			return e
		}
	}
	if v < 23 {
		if _, e = tx.Exec(feedbackSchema); e != nil {
			return e
		}
	}
	if v < 24 {
		var existing bool
		if e = tx.QueryRow("SELECT EXISTS(SELECT 1 FROM reviews_entries)").Scan(&existing); e != nil {
			return e
		}
		sqlText := "ALTER TABLE reviews_entries DROP COLUMN stars; PRAGMA user_version=24;"
		if withRatings || existing {
			sqlText = ratingsSchema + splitRatings
		}
		if _, e = tx.Exec(sqlText); e != nil {
			return e
		}
	}
	return tx.Commit()
}
func (d DB) Shop(c context.Context) (s identity.Shop, e error) {
	e = d.QueryRowContext(c, "SELECT name,lang,unit FROM options_shop").Scan(&s.Name, &s.Lang, &s.Unit)
	if errors.Is(e, sql.ErrNoRows) {
		e = nil
	}
	return
}
func (d DB) Install(c context.Context, s identity.Shop, o identity.Owner) error {
	t, e := d.BeginTx(c, nil)
	if e != nil {
		return e
	}
	defer t.Rollback()
	if _, e = t.ExecContext(c, "INSERT INTO options_shop(id,name,lang,unit) VALUES(1,?,?,?)", s.Name, s.Lang, s.Unit); e != nil {
		return e
	}
	if _, e = t.ExecContext(c, "INSERT INTO identity_owner VALUES(1,?,?,?)", o.Email, o.Salt, o.Hash); e != nil {
		return e
	}
	return t.Commit()
}
func (d DB) Owner(c context.Context) (o identity.Owner, e error) {
	e = d.QueryRowContext(c, "SELECT email,salt,hash FROM identity_owner").Scan(&o.Email, &o.Salt, &o.Hash)
	return
}
func (d DB) PutSession(c context.Context, h [32]byte, exp int64) error {
	_, e := d.ExecContext(c, "DELETE FROM identity_sessions WHERE expires<=unixepoch()")
	if e != nil {
		return e
	}
	_, e = d.ExecContext(c, "INSERT INTO identity_sessions VALUES(?,?)", h[:], exp)
	return e
}
func (d DB) Valid(c context.Context, h [32]byte, now int64) bool {
	var n int
	return d.QueryRowContext(c, "SELECT 1 FROM identity_sessions WHERE hash=? AND expires>?", h[:], now).Scan(&n) == nil
}
func (d DB) Revoke(c context.Context, h [32]byte) error {
	_, e := d.ExecContext(c, "DELETE FROM identity_sessions WHERE hash=?", h[:])
	return e
}
func (d DB) Save(c context.Context, p catalog.Product) error {
	t, e := d.BeginTx(c, nil)
	if e != nil {
		return e
	}
	defer t.Rollback()
	r, e := t.ExecContext(c, "INSERT INTO catalog_products(name) VALUES(?)", p.Name)
	if e != nil {
		return e
	}
	id, e := r.LastInsertId()
	if e != nil {
		return e
	}
	for _, v := range p.Items {
		r, e = t.ExecContext(c, "INSERT INTO catalog_items(product,color,size,stock,primary_unit) VALUES(?,?,?,?,'00000000-0000-4000-8000-000000000001')", id, v.Color, v.Size, v.Stock)
		if e != nil {
			return e
		}
		item, e := r.LastInsertId()
		if e != nil {
			return e
		}
		if _, e = t.ExecContext(c, "INSERT INTO catalog_prices(id,item_id,sale_type,unit,currency,fee,is_native) VALUES(carvanak_uuid(),?,'00000000-0000-4000-8000-000000000003','00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-000000000002',?,1)", item, v.Price); e != nil {
			return e
		}
	}
	return t.Commit()
}
func (d DB) List(c context.Context) ([]catalog.Product, error) {
	s, e := d.Snapshot(c)
	if e != nil {
		return nil, e
	}
	return s.Storefront(), nil
}

func (d DB) SaveCustomerSession(ctx context.Context, hash [32]byte, phone string, expires int64) error {
	if _, e := d.ExecContext(ctx, "DELETE FROM identity_customer_sessions WHERE expires<=unixepoch()"); e != nil {
		return e
	}
	_, e := d.ExecContext(ctx, "INSERT INTO identity_customer_sessions(hash,phone,expires) VALUES(?,?,?)", hash[:], phone, expires)
	return e
}
func (d DB) CustomerPhone(ctx context.Context, hash [32]byte, now int64) (string, error) {
	var p string
	e := d.QueryRowContext(ctx, "SELECT phone FROM identity_customer_sessions WHERE hash=? AND expires>?", hash[:], now).Scan(&p)
	return p, e
}
