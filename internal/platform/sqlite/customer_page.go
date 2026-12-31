package sqlite

import (
	"carvanak/internal/customer"
	"carvanak/internal/shared/partyref"
	"context"
	"database/sql"
	"database/sql/driver"
	"encoding/json"
	"errors"
	"fmt"
	driverdb "modernc.org/sqlite"
	"strings"
)

// SQLite upper() alone is ASCII-only. Preserve the existing Unicode contract.
func init() {
	err := driverdb.RegisterDeterministicScalarFunction("cv_fold", 1, func(_ *driverdb.FunctionContext, args []driver.Value) (driver.Value, error) {
		if args[0] == nil {
			return "", nil
		}
		return strings.ToUpper(strings.TrimSpace(fmt.Sprint(args[0]))), nil
	})
	if err != nil {
		panic(err)
	}
}

type pageSQL interface {
	QueryContext(context.Context, string, ...any) (*sql.Rows, error)
	QueryRowContext(context.Context, string, ...any) *sql.Row
}
type pageReader struct {
	ctx context.Context
	tx  pageSQL
}

func (c customers) ReadPage(q customer.Request) (customer.PageData, error) {
	return (pageReader{c.ctx, c.tx}).ReadPage(q)
}
func (c pageReader) readRows(query string, args ...any) ([]customer.Row, error) {
	rows, err := c.tx.QueryContext(c.ctx, query, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var out []customer.Row
	for rows.Next() {
		var data string
		if err = rows.Scan(&data); err != nil {
			return nil, err
		}
		row, err := customer.Decode(data)
		if err != nil {
			return nil, err
		}
		out = append(out, row)
	}
	return out, rows.Err()
}
func (c pageReader) ReadPage(q customer.Request) (p customer.PageData, err error) {
	kind := q.Kind
	if kind == "RealCustomer" || kind == "LegalCustomer" {
		kind = "Customer"
	}
	table, ok := tables[kind]
	if !ok || q.Page < 1 || q.Page > 2147483647 || q.Size < 1 || q.Size > 100 {
		return p, errors.New("invalid customer page")
	}
	from := " FROM " + table + " c WHERE 1=1"
	var args []any
	if kind != q.Kind {
		from += " AND CAST(json_extract(c.data,'$.customerType') AS TEXT)=?"
		args = append(args, map[string]string{"RealCustomer": "1", "LegalCustomer": "2"}[q.Kind])
	}
	for k, v := range q.Filters {
		v = strings.ToUpper(strings.TrimSpace(v))
		if v == "" {
			continue
		}
		if k == "name" && (kind == "City" || kind == "Country" || kind == "Province") {
			from += " AND instr(cv_fold(json_extract(c.data,'$.name')),?)>0"
			args = append(args, v)
			continue
		}
		switch k {
		case "search", "customerType", "phone", "code", "nationalId", "economicCode", "firstName", "lastName", "companyName", "email", "title":
		default:
			return p, errors.New("invalid customer filter")
		}
		if kind != "Customer" {
			return p, errors.New("invalid customer filter")
		}
		match := func(field string) string {
			args = append(args, v)
			if q.Exact && (k == "phone" || k == "nationalId" || k == "firstName" || k == "lastName") {
				return "cv_fold(" + field + ")=?"
			}
			return "instr(cv_fold(" + field + "),?)>0"
		}
		if k == "customerType" {
			from += " AND CAST(json_extract(c.data,'$.customerType') AS TEXT)=?"
			args = append(args, v)
		} else if k == "search" {
			var anyField []string
			for _, field := range customer.SearchFields {
				anyField = append(anyField, match("json_extract(c.data,'$."+field+"')"))
			}
			anyField = append(anyField, match("trim(coalesce(json_extract(c.data,'$.firstName'),'')||' '||coalesce(json_extract(c.data,'$.lastName'),''))"), "EXISTS(SELECT 1 FROM customer_phones ph WHERE json_extract(ph.data,'$.customerId')=c.id AND "+match("json_extract(ph.data,'$.number')")+")")
			from += " AND (" + strings.Join(anyField, " OR ") + ")"
		} else if k == "phone" {
			from += " AND (" + match("json_extract(c.data,'$.phoneNumber')") + " OR EXISTS(SELECT 1 FROM customer_phones ph WHERE json_extract(ph.data,'$.customerId')=c.id AND " + match("json_extract(ph.data,'$.number')") + "))"
		} else {
			from += " AND " + match("json_extract(c.data,'$."+k+"')")
		}
	}
	order := " ORDER BY "
	if q.Sort != "" {
		switch q.Sort {
		case "name":
			if kind != "City" && kind != "Country" && kind != "Province" {
				return p, errors.New("invalid geography sort")
			}
		case "isoCode":
			if kind != "Country" {
				return p, errors.New("invalid geography sort")
			}
		case "firstName", "lastName", "companyName", "code", "nationalId", "economicCode", "title":
		default:
			return p, errors.New("invalid customer sort")
		}
		order += "cv_fold(json_extract(c.data,'$." + q.Sort + "'))"
		if q.Desc {
			order += " DESC"
		}
		order += ","
	}
	if err = c.tx.QueryRowContext(c.ctx, "SELECT count(*)"+from, args...).Scan(&p.Total); err != nil {
		return
	}
	p.Rows, err = c.readRows("SELECT c.data"+from+order+"c.rowid LIMIT ? OFFSET ?", append(args, q.Size, int64(q.Page-1)*int64(q.Size))...)
	if err != nil || len(p.Rows) == 0 {
		return
	}
	p.Related = map[string][]customer.Row{}
	load := func(target, key string, src []customer.Row, field string) error {
		ids := make([]string, 0, len(src))
		for _, row := range src {
			if id := row.Text(field); id != "" {
				ids = append(ids, id)
			}
		}
		if len(ids) == 0 {
			return nil
		}
		encoded, e := json.Marshal(ids)
		if e != nil {
			return e
		}
		col := "id"
		if key == "customerId" {
			col = "json_extract(data,'$.customerId')"
		}
		rows, e := c.readRows("SELECT data FROM "+tables[target]+" WHERE "+col+" IN (SELECT value FROM json_each(?)) ORDER BY rowid", string(encoded))
		p.Related[target] = rows
		return e
	}
	src := p.Rows
	if kind == "Customer" {
		if err = load("CustomerCategory", "id", src, "categoryId"); err != nil {
			return
		}
		for _, child := range []string{"Phone", "Address"} {
			if err = load(child, "customerId", src, "id"); err != nil {
				return
			}
		}
		src = p.Related["Address"]
		kind = "Address"
	}
	for _, edge := range [][3]string{{"Address", "City", "cityId"}, {"City", "Province", "provinceId"}, {"Province", "Country", "countryId"}} {
		if kind != edge[0] {
			continue
		}
		if err = load(edge[1], "id", src, edge[2]); err != nil {
			return
		}
		kind = edge[1]
		src = p.Related[kind]
	}
	return
}

type customerRecords struct{ tx *sql.Tx }

func (r customerRecords) Kinds(ctx context.Context, ids []string) (map[string]string, error) {
	params, args := recordParams(ids)
	return recordKinds(r.tx.QueryContext(ctx, `SELECT id,CASE CAST(json_extract(data,'$.customerType') AS TEXT) WHEN '1' THEN 'person' WHEN '2' THEN 'organization' ELSE '' END FROM customer_customers WHERE id IN (`+params+")", args...))
}

func (r customerRecords) profileQuery() string {
	return `SELECT id, CASE CAST(json_extract(data,'$.customerType') AS TEXT) WHEN '1' THEN 'person' WHEN '2' THEN 'organization' ELSE '' END, CASE CAST(json_extract(data,'$.customerType') AS TEXT) WHEN '2' THEN coalesce(json_extract(data,'$.companyName'),'') ELSE trim(coalesce(json_extract(data,'$.firstName'),'')||' '||coalesce(json_extract(data,'$.lastName'),'')) END FROM customer_customers`
}

func (r customerRecords) Profile(ctx context.Context, id string) (partyref.Profile, error) {
	p, err := recordProfile(r.tx.QueryRowContext(ctx, r.profileQuery()+` WHERE id=?`, id))
	if err != nil {
		return p, err
	}
	var raw []byte
	if err = r.tx.QueryRowContext(ctx, "SELECT data FROM customer_customers WHERE id=?", id).Scan(&raw); err != nil {
		return p, err
	}
	var data struct{ FirstName, LastName, Email, CompanyName string }
	if err = json.Unmarshal(raw, &data); err != nil {
		return p, err
	}
	if p.Kind == "person" {
		p.FirstName, p.LastName = data.FirstName, data.LastName
	} else {
		p.CompanyName = data.CompanyName
	}
	p.ContactEmail = data.Email
	return p, nil
}

func (r customerRecords) installOutbox() error {
	var present bool
	if err := r.tx.QueryRow("SELECT EXISTS(SELECT 1 FROM sqlite_schema WHERE name='customer_customers' AND type='table')").Scan(&present); err != nil || !present {
		return err
	}
	_, err := r.tx.Exec(`
INSERT OR IGNORE INTO party_outbox(module,record) SELECT 'customer',id FROM customer_customers;
CREATE TRIGGER IF NOT EXISTS customer_queue AFTER INSERT ON customer_customers BEGIN
 INSERT INTO party_outbox(module,record) VALUES('customer',NEW.id) ON CONFLICT(module,record) DO UPDATE SET generation=generation+1,local=local+1;
END;
CREATE TRIGGER IF NOT EXISTS customer_name_queue AFTER UPDATE OF data ON customer_customers
 WHEN json_extract(NEW.data,'$.firstName','$.lastName','$.companyName','$.customerType')
 IS NOT json_extract(OLD.data,'$.firstName','$.lastName','$.companyName','$.customerType') BEGIN
 UPDATE party_outbox SET generation=generation+1,local=local+1 WHERE module='customer' AND record=NEW.id;
END;
CREATE TRIGGER IF NOT EXISTS customer_dequeue AFTER DELETE ON customer_customers BEGIN
 DELETE FROM party_outbox WHERE module='customer' AND record=OLD.id;
END;`)
	return err
}
