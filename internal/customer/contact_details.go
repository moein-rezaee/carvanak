package customer

import (
	"github.com/google/uuid"
	"reflect"
	"strconv"
	"strings"
)

// Optional blocks keep old clients from overwriting attributes they never read.
type phoneDetails struct {
	Type        *int   `json:"type"`
	Description string `json:"description"`
}
type addressDetails struct {
	Title       string   `json:"title"`
	Description string   `json:"description"`
	CityID      string   `json:"cityId"`
	Latitude    *float64 `json:"latitude"`
	Longitude   *float64 `json:"longitude"`
}

func matchesDetails(r Row, item contactItem, kind string) bool {
	if p := item.PhoneDetails; p != nil {
		if kind != "Phone" || p.Description != r.Text("description") {
			return false
		}
		if p.Type == nil {
			return r.Text("type") == ""
		}
		return strconv.Itoa(*p.Type) == r.Text("type")
	}
	if a := item.AddressDetails; a != nil {
		if kind != "Address" || a.Title != r.Text("title") || a.Description != r.Text("description") || a.CityID != r.Text("cityId") {
			return false
		}
		for k, v := range map[string]*float64{"latitude": a.Latitude, "longitude": a.Longitude} {
			if v == nil {
				if r.Text(k) != "" {
					return false
				}
				continue
			}
			n, e := strconv.ParseFloat(r.Text(k), 64)
			if e != nil || n != *v {
				return false
			}
		}
	}
	return true
}

func validateContactDetails(kind string, r Row) error {
	if kind == "Phone" {
		if v := r.Text("type"); v != "" {
			n, e := strconv.Atoi(v)
			if e != nil || n < 0 || n > 6 {
				return contactInvalid()
			}
		}
		return nil
	}
	lat, lon := r.Text("latitude"), r.Text("longitude")
	if lat == "" && lon == "" {
		return nil
	}
	y, ey := strconv.ParseFloat(lat, 64)
	x, ex := strconv.ParseFloat(lon, 64)
	if ey != nil || ex != nil || !(y >= -90 && y <= 90 && x >= -180 && x <= 180) {
		return contactInvalid()
	}
	return nil
}

// Only the city reference is stored. Its parents must resolve in this shop.
// An unchanged link survives an unavailable provider.
func bindCity(repo Repository, r Row, id string) error {
	if id == r.Text("cityId") {
		return nil
	}
	if id == "" {
		r["cityId"], r["city"], r["province"] = nil, "", ""
		return nil
	}
	parsed, err := uuid.Parse(id)
	if err != nil || parsed == uuid.Nil || parsed.String() != id {
		return contactInvalid()
	}
	city, e := location(repo, "City", id)
	if e != nil {
		return e
	}
	if city == nil {
		return contactInvalid()
	}
	projected, e := repo.Geography().Project(repo, "City", city)
	if e != nil {
		return e
	}
	province, _ := projected["province"].(Row)
	country, _ := province["country"].(Row)
	if province.Text("id") == "" || province.Text("id") == uuid.Nil.String() || country.Text("id") == "" || country.Text("id") == uuid.Nil.String() {
		return contactInvalid()
	}
	r["cityId"], r["city"], r["province"] = id, projected.Text("name"), province.Text("name")
	return nil
}

func applyDetails(repo Repository, kind string, r Row, item, previous contactItem) error {
	if item.PhoneDetails != nil && kind != "Phone" || item.AddressDetails != nil && kind != "Address" {
		return contactInvalid()
	}
	if p := item.PhoneDetails; p != nil && !reflect.DeepEqual(p, previous.PhoneDetails) {
		r["description"] = strings.TrimSpace(p.Description)
		r["type"] = nil
		if p.Type != nil {
			r["type"] = *p.Type
		}
	}
	if a := item.AddressDetails; a != nil && !reflect.DeepEqual(a, previous.AddressDetails) {
		if err := bindCity(repo, r, a.CityID); err != nil {
			return err
		}
		r["title"], r["description"] = strings.TrimSpace(a.Title), strings.TrimSpace(a.Description)
		for key, value := range map[string]*float64{"latitude": a.Latitude, "longitude": a.Longitude} {
			r[key] = nil
			if value != nil {
				r[key] = *value
			}
		}
	}
	return validateContactDetails(kind, r)
}
