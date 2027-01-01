package customer

import (
	"github.com/google/uuid"
)

func saveChild(repo Repository, q Request, old Row) (Row, error) {
	in := q.Input
	k := q.Kind
	r := in.pick(fields[k])
	id := q.ID
	if old == nil {
		id = uuid.NewString()
	}
	r["id"] = id
	switch k {
	case "Address":
		if old != nil {
			for _, key := range []string{"isBilling", "city", "province"} {
				if value, ok := old[key]; ok {
					r[key] = value
				}
			}
		}
		r["cityId"] = in["cityId"]
		if _, provided := in["cityId"]; !provided && old != nil {
			r["cityId"] = old["cityId"]
		}
		if !q.LegacyOrphanContact {
			id := r.Text("cityId")
			r["cityId"] = old["cityId"]
			if e := bindCity(repo, r, id); e != nil {
				return nil, e
			}
		} else if r.Text("cityId") != "" {
			if r.Text("cityId") == old.Text("cityId") {
				r["city"] = old["city"]
			}
			if city, err := location(repo, "City", r.Text("cityId")); err == nil && city != nil {
				r["city"] = city["name"]
			}
		}
		r.trim("title address postalCode description")
	case "Phone":
		if r["customerId"] == nil {
			r["customerId"] = old["customerId"]
		}
		if r["isPrimary"] == nil {
			r["isPrimary"] = false
		}
		r.trim("description")
		r["normalized"] = Phone(r.Text("number"))
	case "CustomerCategory":
		r.trim("title")
		if r["code"] == nil {
			r["code"] = 0
		}

	}
	if k == "Address" || k == "Phone" {
		if !q.LegacyOrphanContact {
			if e := validateContactDetails(k, r); e != nil {
				return nil, e
			}
		}
		owner := r.Text("customerId")
		if owner == "" || old.Text("customerId") != "" && old.Text("customerId") != owner {
			return nil, bad("validation_error", "Invalid contact owner.")
		}
		parent, err := one(repo, "Customer", "id", owner)
		if err != nil {
			return nil, err
		}
		if parent == nil && q.LegacyOrphanContact {
			return Row{"id": id}, repo.Save(k, r)
		}
		if parent == nil {
			return nil, missing("Customer", owner)
		}
		if k == "Phone" && !q.LegacyOrphanContact {
			rows, e := repo.Find("Phone", "customerId", owner)
			if e != nil {
				return nil, e
			}
			seen := make(map[string]bool, len(rows))
			for _, other := range rows {
				if other.Text("id") != id {
					seen[Phone(other.Text("number"))] = true
				}
			}
			if _, e = claimNumber(seen, r.Text("number")); e != nil {
				return nil, e
			}
		}
		if err = repo.Save(k, r); err != nil {
			return nil, err
		}
		selected := ""
		if r[primaryFlag(k)] == true {
			selected = id
		}
		return Row{"id": id}, normalizeContacts(repo, k, owner, selected)
	}
	return Row{"id": id}, repo.Save(k, r)
}

func primaryFlag(kind string) string {
	if kind == "Phone" {
		return "isPrimary"
	}
	return "isMain"
}
func normalizeContacts(repo Repository, kind, owner, selected string) error {
	rows, err := repo.Find(kind, "customerId", owner)
	if err != nil {
		return err
	}
	return saveContactDefaults(repo, kind, rows, selected)
}
