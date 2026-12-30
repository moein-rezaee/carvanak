package customer

import (
	"context"
	"encoding/json"
	"fmt"
	"github.com/google/uuid"
	"strings"
)

type Row map[string]any

func (r Row) Text(k string) string {
	if r[k] == nil {
		return ""
	}
	return fmt.Sprint(r[k])
}
func (r Row) pick(keys string) Row {
	out := Row{}
	for _, k := range strings.Fields(keys) {
		out[k] = r[k]
	}
	return out
}
func (r Row) trim(keys string) {
	for _, k := range strings.Fields(keys) {
		if r[k] != nil {
			r[k] = strings.TrimSpace(r.Text(k))
		}
	}
}

type Repository interface {
	Find(kind, key, value string) ([]Row, error)
	Save(kind string, row Row) error
	Delete(kind, id string) error
}
type Store interface {
	CustomerTransaction(context.Context, func(Repository) error) error
}
type Service struct {
	Store Store
	// Set at composition, never from a caller's JSON.
	SeparateContacts bool
}
type Request struct {
	separateContacts              bool
	LegacyOrphanContact           bool     `json:",omitempty"`
	Values                        []string `json:",omitempty"`
	SinglePrimary                 bool
	AllowCreateOnUpdate           bool
	Kind, Action, ID, Phone, Sort string
	Desc, Exact, IncludePhone     bool
	Page, Size                    int
	Filters                       map[string]string
	Input                         Row
}
type Fault struct {
	Status       int
	Code, Detail string
}

func (f Fault) Error() string { return f.Detail }
func bad(c, d string) error   { return Fault{400, c, d} }
func missing(k, id string) error {
	return Fault{404, "not_found", fmt.Sprintf("%s '%s' not found.", k, id)}
}
func (s Service) Execute(ctx context.Context, q Request) (out any, err error) {
	q.separateContacts = s.SeparateContacts
	if q.Action == "Create" || q.Action == "Update" || q.Action == "Signup" {
		if q.Kind != "Me" {
			if err = validate(q.Kind, q.Input, q.Action == "Create"); err != nil {
				return nil, err
			}
		} else if q.Action == "Signup" && q.Phone != "" {
			if err = validate("MeSignup", q.Input, true); err != nil {
				return nil, err
			}
		}
	}
	if q.Action == "Paged" && (q.Page < 1 || q.Page > 2147483647 || q.Size < 1 || q.Size > 100) {
		return nil, bad("validation_error", "Invalid page range.")
	}
	err = s.Store.CustomerTransaction(ctx, func(repo Repository) error { var e error; out, e = execute(repo, q); return e })
	return
}
func one(repo Repository, k, key, value string) (Row, error) {
	if value == "" {
		return nil, nil
	}
	a, e := repo.Find(k, key, value)
	if len(a) == 0 || e != nil {
		return nil, e
	}
	return a[0], nil
}
func Phone(s string) string {
	s = strings.Map(func(r rune) rune {
		switch {
		case r >= '۰' && r <= '۹':
			return r - '۰' + '0'
		case r >= '٠' && r <= '٩':
			return r - '٠' + '0'
		}
		return r
	}, strings.TrimSpace(s))
	s = strings.TrimPrefix(s, "+")
	if len(s) == 12 && strings.HasPrefix(s, "98") {
		return "0" + s[2:]
	}
	return s
}
func byPhone(repo Repository, p string) (Row, error) {
	p = Phone(p)
	r, e := one(repo, "Customer", "normalized", p)
	if e != nil || r != nil {
		return r, e
	}
	n, e := one(repo, "Phone", "normalized", p)
	if e != nil || n == nil {
		return nil, e
	}
	return one(repo, "Customer", "id", n.Text("customerId"))
}

var fields = map[string]string{
	"Country": "id name isoCode", "Province": "id name code", "City": "id name", "CustomerCategory": "id title code",
	"Phone": "id customerId number isPrimary description type", "Address": "id customerId title isMain address postalCode description latitude longitude",
	"Customer":      "id firstName lastName companyName customerType title code birthDate nationalId economicCode email",
	"RealCustomer":  "id firstName lastName title code birthDate nationalId email",
	"LegalCustomer": "id title companyName code economicCode email"}

func dto(repo Repository, k string, r Row) (Row, error) {
	if r == nil {
		return nil, nil
	}
	d := r.pick(fields[k])
	var e error
	switch k {
	case "Address", "City", "Province":
		child := map[string]string{"Address": "city", "City": "province", "Province": "country"}[k]
		name := strings.ToUpper(child[:1]) + child[1:]
		x, err := one(repo, name, "id", r.Text(child+"Id"))
		if err != nil {
			return nil, err
		}
		if x == nil && k == "Address" && r.Text("cityId") != "" {
			d["city"] = Row{"id": r["cityId"], "name": r.Text("city"), "province": nil}
			return d, nil
		}
		if x == nil && k != "Address" {
			x = Row{"id": uuid.Nil.String(), "name": ""}
		}
		d[child], e = dto(repo, name, x)
	case "Customer", "RealCustomer", "LegalCustomer":
		if k == "LegalCustomer" {
			d["title"] = r.Text("title")
		}
		for key, v := range r.pick("discountRate accountingRemainder remainderWithoutCheque quantityCreditRemainder creditRemainder version") {
			d[key] = v
		}
		cat, err := one(repo, "CustomerCategory", "id", r.Text("categoryId"))
		if err != nil {
			return nil, err
		}
		d["category"], e = dto(repo, "CustomerCategory", cat)
		if e != nil {
			return nil, e
		}
		for key, kind := range map[string]string{"addresses": "Address", "phones": "Phone"} {
			rows, err := repo.Find(kind, "customerId", r.Text("id"))
			if err != nil {
				return nil, err
			}
			chooseContact(rows, "", primaryFlag(kind))
			d[key], err = project(repo, kind, rows)
			if err != nil {
				return nil, err
			}
		}
	}
	return d, e
}
func project(repo Repository, k string, rows []Row) ([]Row, error) {
	out := make([]Row, 0, len(rows))
	for _, r := range rows {
		x, e := dto(repo, k, r)
		if e != nil {
			return nil, e
		}
		out = append(out, x)
	}
	return out, nil
}
func Decode(b string) (Row, error) {
	var r Row
	dec := json.NewDecoder(strings.NewReader(b))
	dec.UseNumber()
	e := dec.Decode(&r)
	return r, e
}

// Directory lookup is only meaningful for one distinct customer.
func uniqueContact(repo Repository, phone string) (Row, error) {
	key := Phone(phone)
	if key == "" {
		return nil, nil
	}
	var id string
	for _, source := range []struct{ kind, field string }{{"Customer", "id"}, {"Phone", "customerId"}} {
		rows, err := repo.Find(source.kind, "normalized", key)
		if err != nil {
			return nil, err
		}
		for _, row := range rows {
			next := row.Text(source.field)
			if next == "" || id != "" && id != next {
				return nil, bad("validation_error", "Ambiguous contact. Search the directory instead.")
			}
			id = next
		}
	}
	if id == "" {
		return nil, nil
	}
	return one(repo, "Customer", "id", id)
}
