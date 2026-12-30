package customer

import (
	"fmt"
	"github.com/google/uuid"
	"strings"
)

func saveCustomer(repo Repository, q Request, old Row, signup bool) (Row, error) {
	in := q.Input
	real := q.Kind == "RealCustomer"
	create := old == nil
	r := old
	if create {
		r = Row{"id": uuid.NewString()}
	}
	if real {
		r["customerType"] = 1
		if !create {
			delete(r, "companyName")
			delete(r, "title")
		}
	} else {
		r["customerType"] = 2
		delete(r, "lastName")
		delete(r, "birthDate")
	}
	if real {
		in.trim("nationalId")
		if create {
			in.trim("firstName lastName email phoneNumber address postalCode city province")
			in["normalized"] = Phone(in.Text("phoneNumber"))
			r["phoneNumber"] = in["phoneNumber"]
			r["normalized"] = in["normalized"]
		}
	} else {
		in.trim("companyName economicCode")
		in["firstName"] = in["companyName"]
	}
	all, e := repo.Find("Customer", "", "")
	if e != nil {
		return nil, e
	}
	if real && create && !signup && !q.separateContacts {
	search:
		for _, key := range []string{"nationalId", "normalized", "email", "firstName"} {
			if in.Text(key) == "" {
				continue
			}
			for _, x := range all {
				if strings.EqualFold(x.Text(key), in.Text(key)) && (key != "firstName" || strings.EqualFold(x.Text("lastName"), in.Text("lastName"))) {
					if x.Text("customerType") == "1" {
						return x.pick("id"), nil
					}
					break search
				}
			}
			if key == "normalized" {
				x, e := byPhone(repo, in.Text(key))
				if e != nil {
					return nil, e
				}
				if x != nil {
					if x.Text("customerType") == "1" {
						return x.pick("id"), nil
					}
					break
				}
			}
		}
	}
	for _, x := range all {
		if x.Text("id") == r.Text("id") || x.Text("customerType") != types[q.Kind] {
			continue
		}
		if real && (q.separateContacts || !create || signup) && in.Text("nationalId") != "" && in.Text("nationalId") == x.Text("nationalId") {
			return nil, bad("duplicate_real_customer_national_id", fmt.Sprintf("A real customer with NationalId '%s' already exists.", in.Text("nationalId")))
		}
		if !real && in.Text("economicCode") != "" && strings.EqualFold(x.Text("economicCode"), in.Text("economicCode")) {
			return nil, bad("duplicate_legal_customer_economic_code", fmt.Sprintf("A legal customer with EconomicCode '%s' already exists.", in.Text("economicCode")))
		}
	}
	keys := "firstName email categoryId "
	if real {
		keys += "lastName nationalId birthDate"
	} else {
		keys += "companyName economicCode"
	}
	for k, v := range in.pick(keys) {
		r[k] = v
	}
	if create && q.separateContacts {
		// This provenance is internal and must survive edits. A staff-entered
		// contact must never turn into a shopper login by phone matching.
		r["profileOrigin"] = "directory"
		if signup {
			r["profileOrigin"] = "self"
		}
	}
	if e = repo.Save("Customer", r); e != nil {
		return nil, e
	}
	if real && create && !signup && in.Text("address") != "" {
		a := in.pick("address postalCode city province")
		a["id"] = uuid.NewString()
		a["customerId"] = r["id"]
		a["title"] = "main"
		a["isMain"] = true
		if e = repo.Save("Address", a); e != nil {
			return nil, e
		}
	}
	return r.pick("id"), nil
}
