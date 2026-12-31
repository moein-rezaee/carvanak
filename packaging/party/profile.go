package main

import (
	"encoding/json"
	"net/mail"
	"reflect"
	"regexp"
	"strings"
	"time"
	"unicode"
	"unicode/utf8"
)

// Optional for old records. Contact IDs are stable within this profile and never login IDs.
type profile struct {
	FirstName      string    `json:"firstName,omitempty"`
	LastName       string    `json:"lastName,omitempty"`
	BirthDate      string    `json:"birthDate,omitempty"`
	NationalID     string    `json:"nationalId,omitempty"`
	CompanyName    string    `json:"companyName,omitempty"`
	OrganizationID string    `json:"organizationId,omitempty"`
	Registration   string    `json:"registrationNumber,omitempty"`
	Incorporated   string    `json:"incorporationDate,omitempty"`
	EconomicCode   string    `json:"economicCode,omitempty"`
	Email          string    `json:"contactEmail,omitempty"`
	Portrait       string    `json:"portrait,omitempty"`
	Phones         []phone   `json:"phones,omitempty"`
	PrimaryPhone   string    `json:"primaryPhoneId,omitempty"`
	Addresses      []address `json:"addresses,omitempty"`
	PrimaryAddress string    `json:"primaryAddressId,omitempty"`
}
type phone struct {
	ID     string `json:"id"`
	Number string `json:"number"`
}
type address struct {
	ID     string `json:"id"`
	Text   string `json:"address"`
	Postal string `json:"postalCode,omitempty"`
}

var uuid = regexp.MustCompile("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$")
var number = regexp.MustCompile("^[+]?[0-9]{6,16}$")
var code = regexp.MustCompile("^[0-9A-Za-z-]{5,20}$")
var registration = regexp.MustCompile("^[0-9A-Za-z-]{1,32}$")

func date(s string) bool {
	if s == "" {
		return true
	}
	t, e := time.Parse("2006-01-02", s)
	return e == nil && t.Year() > 0
}
func digits(s string, n int) bool {
	return s == "" || len(s) == n && strings.Trim(s, "0123456789") == ""
}
func validText(s string, n int) bool {
	return utf8.RuneCountInString(s) <= n && strings.TrimSpace(s) == s && strings.IndexFunc(s, func(r rune) bool {
		return unicode.IsControl(r) || r == utf8.RuneError || unicode.Is(unicode.Cf, r) && r != '‌'
	}) < 0
}
func (p *profile) valid(kind string) bool {
	if p == nil {
		return true
	}
	if kind == "person" {
		if p.CompanyName != "" || p.OrganizationID != "" || p.Registration != "" || p.Incorporated != "" {
			return false
		}
	} else if p.FirstName != "" || p.LastName != "" || p.NationalID != "" || p.BirthDate != "" {
		return false
	}
	for _, s := range []string{p.FirstName, p.LastName, p.CompanyName} {
		if s != "" && name(s) != s {
			return false
		}
	}
	if !date(p.BirthDate) || !date(p.Incorporated) || !digits(p.NationalID, 10) || !digits(p.OrganizationID, 11) || p.Registration != "" && !registration.MatchString(p.Registration) || p.EconomicCode != "" && !code.MatchString(p.EconomicCode) || p.Portrait != "" && !uuid.MatchString(p.Portrait) {
		return false
	}
	if p.Email != "" {
		a, err := mail.ParseAddress(p.Email)
		if err != nil || a.Address != p.Email || len(p.Email) > 254 {
			return false
		}
	}
	if len(p.Phones) > 20 || len(p.Addresses) > 20 {
		return false
	}
	ids, nums := map[string]bool{}, map[string]bool{}
	for _, v := range p.Phones {
		if !uuid.MatchString(v.ID) || ids[v.ID] || !number.MatchString(v.Number) || nums[v.Number] {
			return false
		}
		ids[v.ID], nums[v.Number] = true, true
	}
	if len(ids) == 0 && p.PrimaryPhone != "" || len(ids) > 0 && !ids[p.PrimaryPhone] {
		return false
	}
	ids = map[string]bool{}
	for _, v := range p.Addresses {
		if !uuid.MatchString(v.ID) || ids[v.ID] || v.Text == "" || !validText(v.Text, 500) || !digits(v.Postal, 10) {
			return false
		}
		ids[v.ID] = true
	}
	return len(ids) == 0 && p.PrimaryAddress == "" || ids[p.PrimaryAddress]
}

// Partial updates preserve absent properties. Explicit null clears a property.
func mergeProfile(old *profile, raw json.RawMessage, kind string, owner bool) (*profile, bool) {
	if raw == nil {
		return old, true
	}
	if !owner || len(raw) > 32768 {
		return nil, false
	}
	fields := map[string]json.RawMessage{}
	if old != nil {
		b, _ := json.Marshal(old)
		if !decode(b, &fields) {
			return nil, false
		}
	}
	var patch map[string]json.RawMessage
	if !decode(raw, &patch) || patch == nil {
		return nil, false
	}
	typ := reflect.TypeOf(profile{})
	for k, v := range patch {
		ok := false
		for i := 0; i < typ.NumField(); i++ {
			if strings.Split(typ.Field(i).Tag.Get("json"), ",")[0] == k {
				ok = true
				break
			}
		}
		if !ok {
			return nil, false
		}
		if string(v) == "null" {
			delete(fields, k)
		} else {
			fields[k] = v
		}
	}
	b, _ := json.Marshal(fields)
	var p profile
	if !decode(b, &p) || !p.valid(kind) {
		return nil, false
	}
	if len(p.Phones) == 0 {
		p.Phones = nil
	}
	if len(p.Addresses) == 0 {
		p.Addresses = nil
	}
	return &p, true
}
