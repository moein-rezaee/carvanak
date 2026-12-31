package sqlite

import (
	"carvanak/internal/customer"
	"carvanak/internal/platform/geoadapter"
	"carvanak/internal/platform/geostore"
	"context"
	"database/sql"
	"encoding/json"
	"errors"
)

type customers struct {
	ctx context.Context
	tx  *sql.Tx
}

var tables = map[string]string{"Customer": "customer_customers", "Phone": "customer_phones", "Address": "customer_addresses", "Country": geostore.Country, "City": geostore.City, "Province": geostore.Province, "CustomerCategory": "customer_categories"}

func migrateCustomer(tx *sql.Tx) error {
	for _, t := range tables {
		if _, e := tx.Exec("CREATE TABLE " + t + "(id TEXT PRIMARY KEY, data TEXT NOT NULL CHECK(json_valid(data) AND json_extract(data,'$.id')=id))"); e != nil {
			return e
		}
	}
	_, e := tx.Exec(`CREATE INDEX customer_phone_lookup ON customer_customers(json_extract(data,'$.normalized'));
 CREATE INDEX customer_extra_phone ON customer_phones(json_extract(data,'$.normalized'));
 CREATE INDEX customer_phone_owner ON customer_phones(json_extract(data,'$.customerId'));
 CREATE INDEX customer_address_owner ON customer_addresses(json_extract(data,'$.customerId'));
 PRAGMA user_version=3;`)
	return e
}
func (d DB) CustomerTransaction(ctx context.Context, fn func(customer.Repository) error) error {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	if e = fn(customers{ctx, tx}); e != nil {
		return e
	}
	return tx.Commit()
}
func (c customers) Find(k, key, value string) ([]customer.Row, error) {
	if geostore.Table(k) != "" {
		return (geostore.Store[customer.Row]{Context: c.ctx, Tx: c.tx}).Find(k, key, value)
	}
	q := "SELECT data FROM " + tables[k]
	var args []any
	switch key {
	case "":
	case "id":
		q += " WHERE id=?"
		args = []any{value}
	case "subjectId", "normalized", "customerId", "cityId", "provinceId", "countryId", "categoryId":
		q += " WHERE json_extract(data,'$." + key + "')=?"
		args = []any{value}
	default:
		return nil, errors.New("invalid customer filter")
	}
	return (pageReader{c.ctx, c.tx}).readRows(q+" ORDER BY rowid", args...)
}
func (c customers) Save(k string, r customer.Row) error {
	if geostore.Table(k) != "" {
		return (geostore.Store[customer.Row]{Context: c.ctx, Tx: c.tx}).Save(k, r)
	}
	b, e := json.Marshal(r)
	if e != nil {
		return e
	}
	_, e = c.tx.ExecContext(c.ctx, "INSERT INTO "+tables[k]+"(id,data) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data", r.Text("id"), string(b))
	if e == nil && k == "Customer" {
		return finishCreation(c.ctx, c.tx, "customer", r.Text("id"))
	}
	return e
}
func (c customers) Delete(k, id string) error {
	if geostore.Table(k) != "" {
		return (geostore.Store[customer.Row]{Context: c.ctx, Tx: c.tx}).Delete(k, id)
	}
	_, e := c.tx.ExecContext(c.ctx, "DELETE FROM "+tables[k]+" WHERE id=?", id)
	return e
}

// CheckRelease pins the operation to the current shop's installation inside
// the same transaction as the domain writes.
func (c customers) CheckRelease(id, digest string) error {
	var active bool
	var current string
	err := c.tx.QueryRowContext(c.ctx, "SELECT json_extract(installed,?),json_extract(installed,?) FROM core_plugin_log ORDER BY revision DESC LIMIT 1", "$."+id+".active", "$."+id+".digest").Scan(&active, &current)
	if err != nil {
		return err
	}
	if !active || current != digest {
		return errors.New("inactive customer release")
	}
	return nil
}

func (customers) Geography() customer.Geography { return geoadapter.Local{} }
