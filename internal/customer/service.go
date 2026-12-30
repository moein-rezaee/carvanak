package customer

import (
	"fmt"
	"strings"
)

var types = map[string]string{"RealCustomer": "1", "LegalCustomer": "2"}

func table(k string) string {
	if types[k] != "" {
		return "Customer"
	}
	return k
}
func execute(repo Repository, q Request) (any, error) {
	if q.Kind == "Me" {
		return me(repo, q)
	}
	k := table(q.Kind)
	switch q.Action {
	case "ByPhone":
		lookup := byPhone
		if q.separateContacts {
			lookup = uniqueContact
		}
		r, e := lookup(repo, q.ID)
		if e != nil || r == nil {
			return nil, e
		}
		return dto(repo, k, r)
	case "Paged", "All", "ByCountry", "ByProvince":
		return list(repo, q)
	case "Create":
		if k == "Customer" {
			return saveCustomer(repo, q, nil, false)
		}
		return saveChild(repo, q, nil)
	}
	r, e := one(repo, k, "id", q.ID)
	if e != nil {
		return nil, e
	}
	if r == nil && q.Action == "Update" && (k == "Address" || k == "CustomerCategory") {
		if !q.AllowCreateOnUpdate {
			return nil, missing(k, q.ID)
		}
		return saveChild(repo, q, Row{})
	}
	if r == nil {
		if q.Action == "Get" || q.Action == "Delete" && k != "Customer" && k != "Address" {
			return nil, nil
		}
		return nil, missing(k, q.ID)
	}
	if t := types[q.Kind]; t != "" && t != r.Text("customerType") {
		if q.Action == "Get" {
			return nil, nil
		}
		return nil, bad("customer_type_mismatch", fmt.Sprintf("Customer '%s' is not a %s customer.", q.ID, strings.ToLower(strings.TrimSuffix(q.Kind, "Customer"))))
	}
	switch q.Action {
	case "Get":
		return dto(repo, q.Kind, r)
	case "Delete":
		if k == "Customer" {
			for _, child := range []string{"Phone", "Address"} {
				rows, e := repo.Find(child, "customerId", q.ID)
				if e != nil {
					return nil, e
				}
				for _, x := range rows {
					if e = repo.Delete(child, x.Text("id")); e != nil {
						return nil, e
					}
				}
			}
		}
		if err := repo.Delete(k, q.ID); err != nil {
			return nil, err
		}
		if k == "Address" || k == "Phone" {
			return nil, normalizeContacts(repo, k, r.Text("customerId"), "")
		}
		return nil, nil
	case "Update":
		if k == "Customer" {
			return saveCustomer(repo, q, r, false)
		}
		return saveChild(repo, q, r)
	}
	return nil, Fault{404, "", ""}
}
