package customer

import (
	"bytes"
	"encoding/json"
	"github.com/google/uuid"
	"strings"
	"unicode/utf8"
)

// Only consumer-owned values are writable. Omitted groups are never replaced.
// Compare the editable snapshot in the same transaction as the parent write.
type contactItem struct {
	PhoneDetails   *phoneDetails   `json:"phoneDetails,omitempty"`
	AddressDetails *addressDetails `json:"addressDetails,omitempty"`
	ID             string          `json:"id"`
	Number         string          `json:"number,omitempty"`
	City           string          `json:"cityText,omitempty"`
	Province       string          `json:"provinceText,omitempty"`
	Address        string          `json:"address,omitempty"`
	Postal         string          `json:"postalCode,omitempty"`
	Primary        bool            `json:"primary"`
	Billing        bool            `json:"billing,omitempty"`
}
type contactChange struct {
	Before []contactItem `json:"before"`
	After  []contactItem `json:"after"`
}
type contactSet struct {
	Phones    *contactChange `json:"phones"`
	Addresses *contactChange `json:"addresses"`
}

func contactInvalid() error { return bad("validation_error", "Invalid contact selection.") }
func replaceContacts(repo Repository, owner string, raw any) error {
	data, e := json.Marshal(raw)
	if e != nil {
		return contactInvalid()
	}
	var set contactSet
	dec := json.NewDecoder(bytes.NewReader(data))
	dec.DisallowUnknownFields()
	if dec.Decode(&set) != nil || set.Phones == nil && set.Addresses == nil {
		return contactInvalid()
	}
	if set.Phones != nil {
		if err := set.Phones.apply(repo, owner, "Phone"); err != nil {
			return err
		}
	}
	if set.Addresses != nil {
		return set.Addresses.apply(repo, owner, "Address")
	}
	return nil
}
func (c contactChange) apply(repo Repository, owner, kind string) error {
	if c.Before == nil || c.After == nil || len(c.After) > 20 {
		return contactInvalid()
	}
	rows, e := repo.Find(kind, "customerId", owner)
	if e != nil {
		return e
	}
	flag := primaryFlag(kind)
	chooseContact(rows, "", flag)
	if kind == "Address" {
		chooseContact(rows, "", "isBilling")
	}
	prior := map[string]Row{}
	for _, r := range rows {
		prior[r.Text("id")] = r
	}
	stale := Fault{409, "conflict", "Contacts changed. Reload the customer."}
	if len(c.Before) != len(prior) {
		return stale
	}
	seen := map[string]bool{}
	previous := map[string]contactItem{}
	for _, item := range c.Before {
		r := prior[item.ID]
		if !matchesDetails(r, item, kind) {
			return stale
		}
		previous[item.ID] = item
		if r.Text("cityId") == "" && (r.Text("city") != item.City || r.Text("province") != item.Province) {
			return stale
		}
		if r == nil || seen[item.ID] || item.Primary != (r[flag] == true) || item.Billing != (r["isBilling"] == true) || item.Number != r.Text("number") || item.Address != r.Text("address") || item.Postal != r.Text("postalCode") {
			return stale
		}
		seen[item.ID] = true
	}
	selected, billing := 0, 0
	numbers := map[string]bool{}
	used := map[string]bool{}
	for _, item := range c.After {
		id, err := uuid.Parse(item.ID)
		if err != nil || id.String() != item.ID || id == uuid.Nil || used[item.ID] {
			return contactInvalid()
		}
		used[item.ID] = true
		r := prior[item.ID]
		if r == nil {
			// Draft IDs are correlation keys only. Never upsert a supplied foreign ID.
			r = Row{"id": uuid.NewString(), "customerId": owner}
		}
		if old, ok := previous[item.ID]; ok && ((item.PhoneDetails != nil && old.PhoneDetails == nil) || (item.AddressDetails != nil && old.AddressDetails == nil)) {
			return stale
		}
		if e := applyDetails(repo, kind, r, item, previous[item.ID]); e != nil {
			return e
		}
		r[flag] = item.Primary
		if item.Primary {
			selected++
		}
		if kind == "Phone" {
			key, err := claimNumber(numbers, item.Number)
			if item.City != "" || item.Province != "" || item.Billing || item.Address != "" || item.Postal != "" || err != nil {
				return contactInvalid()
			}

			r["number"], r["normalized"] = item.Number, key
		} else {
			if utf8.RuneCountInString(item.City) > 128 || utf8.RuneCountInString(item.Province) > 128 {
				return contactInvalid()
			}
			if r.Text("cityId") == "" {
				r["city"] = strings.TrimSpace(item.City)
				r["province"] = strings.TrimSpace(item.Province)
			} else if item.City != "" || item.Province != "" {
				return contactInvalid()
			}
			if item.Number != "" {
				return contactInvalid()
			}
			if r.Text("title") == "" {
				r["title"] = "نشانی"
			}
			r["address"], r["postalCode"] = strings.TrimSpace(item.Address), strings.TrimSpace(item.Postal)
			r["isBilling"] = item.Billing
			if item.Billing {
				billing++
			}
		}
		if e = validateInput(kind, r, true, true); e != nil {
			return e
		}
		if e = repo.Save(kind, r); e != nil {
			return e
		}
	}
	if len(c.After) > 0 && (selected != 1 || kind == "Address" && billing != 1) {
		return contactInvalid()
	}
	for id := range prior {
		if !used[id] {
			if e = repo.Delete(kind, id); e != nil {
				return e
			}
		}
	}
	return nil
}

func claimNumber(seen map[string]bool, value string) (string, error) {
	key := Phone(value)
	if key == "" || seen[key] {
		return "", contactInvalid()
	}
	seen[key] = true
	return key, nil
}
