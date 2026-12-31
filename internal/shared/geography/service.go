// Package geography owns the country, province and city directory.
// A repository is scoped to one tenant and one transaction by its caller.
package geography

import (
	"fmt"
	"github.com/google/uuid"
	"regexp"
	"strings"
	"unicode/utf16"
)

type Repository[R ~map[string]any] interface {
	Find(kind, key, value string) ([]R, error)
	Save(kind string, row R) error
	Delete(kind, id string) error
	Referenced(cityID string) (bool, error)
}
type Service[R ~map[string]any] struct {
	Store         Repository[R]
	LegacyParents bool
}
type Fault struct {
	Status int
	Detail string
}

func (f Fault) Error() string                { return f.Detail }
func invalid(s string) error                 { return Fault{400, s} }
func text(r map[string]any, k string) string { s, _ := r[k].(string); return s }

var ErrInUse = Fault{400, "Location is in use."}

var parent = map[string]string{"City": "Province", "Province": "Country", "Country": ""}
var iso = regexp.MustCompile("^[A-Za-z]{2,3}$")

func (s Service[R]) one(kind, id string) (R, error) {
	rows, e := s.Store.Find(kind, "id", id)
	if e != nil || len(rows) == 0 {
		return nil, e
	}
	return rows[0], nil
}
func (s Service[R]) Rows(kind, action, id string) ([]R, error) {
	p, ok := parent[kind]
	if !ok {
		return nil, invalid("Unknown directory.")
	}
	switch action {
	case "Get":
		return s.Store.Find(kind, "id", id)
	case "All", "Paged":
		return s.Store.Find(kind, "", "")
	case "ByProvince", "ByCountry":
		if p == "" || action != "By"+p {
			return nil, invalid("Invalid parent.")
		}
		x, e := s.one(p, id)
		if e != nil {
			return nil, e
		}
		if x == nil {
			if p == "Country" {
				return nil, Fault{404, fmt.Sprintf("Country '%s' not found.", id)}
			}
			return []R{}, nil
		}
		return s.Store.Find(kind, strings.ToLower(p)+"Id", id)
	}
	return nil, invalid("Unknown query.")
}
func (s Service[R]) Project(kind string, r R) (R, error) {
	p, ok := parent[kind]
	if !ok {
		return nil, invalid("Unknown directory.")
	}
	if r == nil {
		return nil, nil
	}
	d := R{"id": r["id"], "name": r["name"]}
	if kind == "Country" {
		d["isoCode"] = r["isoCode"]
		return d, nil
	}
	if kind == "Province" {
		d["code"] = r["code"]
	}
	key := strings.ToLower(p)
	x, e := s.one(p, text(r, key+"Id"))
	if e != nil {
		return nil, e
	}
	if x == nil {
		x = R{"id": uuid.Nil.String(), "name": ""}
	}
	d[key], e = s.Project(p, x)
	return d, e
}
func (s Service[R]) Change(kind, action, id string, in R) (R, error) {
	p, ok := parent[kind]
	if !ok {
		return nil, invalid("Unknown directory.")
	}
	var old R
	switch action {
	case "Create":
		id = uuid.NewString()
	case "Update", "Delete":
		var e error
		old, e = s.one(kind, id)
		if e != nil {
			return nil, e
		}
		if action == "Delete" {
			if old == nil {
				return nil, nil
			}
			return nil, s.remove(kind, id)
		}
		if old == nil {
			return nil, Fault{404, fmt.Sprintf("%s '%s' not found.", kind, id)}
		}
	default:
		return nil, invalid("Unknown operation.")
	}
	name := strings.TrimSpace(text(in, "name"))
	if name == "" || len(utf16.Encode([]rune(name))) > 200 {
		return nil, invalid("Invalid name.")
	}
	r := R{"id": id, "name": name}
	if p != "" {
		for _, key := range []string{"countryId", "provinceId"} {
			if key == "provinceId" && kind != "City" {
				continue
			}
			value := text(in, key)
			if old != nil {
				if !s.LegacyParents && value != "" && value != text(old, key) {
					return nil, invalid("Parent cannot change.")
				}
				value = text(old, key)
			}
			if value == "" || value == uuid.Nil.String() {
				return nil, invalid("Missing parent.")
			}
			r[key] = value
		}
		if !s.LegacyParents {
			x, e := s.one(p, text(r, strings.ToLower(p)+"Id"))
			if e != nil {
				return nil, e
			}
			if x == nil || kind == "City" && x["countryId"] != r["countryId"] {
				return nil, invalid("Invalid parent.")
			}
			if kind == "City" {
				// Historical provinces may outlive their country.
				country, err := s.one("Country", text(r, "countryId"))
				if err != nil {
					return nil, err
				}
				if country == nil {
					return nil, invalid("Invalid parent.")
				}
			}
		}
	}
	switch kind {
	case "Country":
		if v := text(in, "isoCode"); v != "" && !iso.MatchString(v) {
			return nil, invalid("ISO code must contain 2 or 3 letters.")
		}
		r["isoCode"] = in["isoCode"]
	case "Province":
		if len(utf16.Encode([]rune(text(in, "code")))) > 10 {
			return nil, invalid("Invalid province code.")
		}
		r["code"] = in["code"]
	}
	return R{"id": id}, s.Store.Save(kind, r)
}
func (s Service[R]) remove(kind, id string) error {
	var used bool
	if kind == "City" {
		var e error
		used, e = s.Store.Referenced(id)
		if e != nil {
			return e
		}
	} else {
		child := "Province"
		if kind == "Province" {
			child = "City"
		}
		rows, e := s.Store.Find(child, strings.ToLower(kind)+"Id", id)
		if e != nil {
			return e
		}
		used = len(rows) > 0
	}
	if used {
		return ErrInUse
	}
	return s.Store.Delete(kind, id)
}
