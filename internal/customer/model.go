package customer

import (
	"context"
	"encoding/json"
	"fmt"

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
	Geography() Geography
	Find(kind, key, value string) ([]Row, error)
	Save(kind string, row Row) error
	Delete(kind, id string) error
}
type Store interface {
	CustomerTransaction(context.Context, func(Repository) error) error
}
type Service struct {
	Store Store
}
type Request struct {
	Subject                       string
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
	if q.Action == "Create" || q.Action == "Update" || q.Action == "Signup" {
		if q.Kind != "Me" {
			if err = validateInput(q.Kind, q.Input, q.Action == "Create", q.Kind == "Address" && !q.LegacyOrphanContact && q.Input.Text("cityId") == ""); err != nil {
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

var fields = map[string]string{
	"CustomerCategory": "id title code",
	"Phone":            "id customerId number isPrimary description type", "Address": "id customerId title isMain address postalCode description latitude longitude",
	"Customer":      "id firstName lastName companyName organizationId registrationNumber incorporationDate customerType title code birthDate nationalId economicCode email",
	"RealCustomer":  "id firstName lastName title code birthDate nationalId email",
	"LegalCustomer": "id title companyName organizationId registrationNumber incorporationDate code economicCode email"}

func dto(repo Repository, k string, r Row) (Row, error) {
	if r == nil {
		return nil, nil
	}
	if geographic(k) {
		return repo.Geography().Project(repo, k, r)
	}
	d := r.pick(fields[k])
	// Keep legacy JSON unchanged for rows predating company identifiers.
	for _, key := range []string{"organizationId", "registrationNumber", "incorporationDate"} {
		if _, ok := r[key]; !ok {
			delete(d, key)
		}
	}
	var e error
	switch k {
	case "Address":
		if _, ok := r["isBilling"]; ok {
			d["isBilling"] = r["isBilling"]
		}
		id := r.Text("cityId")
		if id != "" || r.Text("city") != "" || r.Text("province") != "" {
			d["city"] = Row{"id": r["cityId"], "name": r.Text("city"), "province": nil}
			if id == "" && r.Text("province") != "" {
				d["city"].(Row)["province"] = Row{"name": r.Text("province")}
			}
		} else {
			d["city"] = nil
		}
		if id != "" && repo.Geography() != nil {
			x, err := location(repo, "City", id)
			if err == nil && x != nil {
				if city, err := dto(repo, "City", x); err == nil {
					d["city"] = city
				}
			}
		}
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
			if kind == "Address" {
				for _, x := range rows {
					if _, ok := x["isBilling"]; ok {
						chooseContact(rows, "", "isBilling")
						break
					}
				}
			}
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
