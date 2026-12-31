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
			for _, k := range []string{"organizationId", "registrationNumber", "incorporationDate", "economicCode"} {
				delete(r, k)
			}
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
		in.trim("companyName economicCode organizationId registrationNumber incorporationDate")
		for _, key := range []string{"organizationId", "registrationNumber", "incorporationDate"} {
			if v, ok := in[key]; ok {
				r[key] = v
			}
		}
		in["firstName"] = in["companyName"]
	}
	all, e := repo.Find("Customer", "", "")
	if e != nil {
		return nil, e
	}
	for _, x := range all {
		if x.Text("id") == r.Text("id") || x.Text("customerType") != types[q.Kind] {
			continue
		}
		if real && in.Text("nationalId") != "" && in.Text("nationalId") == x.Text("nationalId") {
			return nil, bad("duplicate_real_customer_national_id", fmt.Sprintf("A real customer with NationalId '%s' already exists.", in.Text("nationalId")))
		}
		if !real && in.Text("organizationId") != "" && in.Text("organizationId") == x.Text("organizationId") {
			return nil, bad("validation_error", "Organization identifier is already registered.")
		}
		if !real && in.Text("economicCode") != "" && strings.EqualFold(x.Text("economicCode"), in.Text("economicCode")) {
			return nil, bad("duplicate_legal_customer_economic_code", fmt.Sprintf("A legal customer with EconomicCode '%s' already exists.", in.Text("economicCode")))
		}
	}
	if id := in.Text("categoryId"); id != "" && id != old.Text("categoryId") {
		category, err := one(repo, "CustomerCategory", "id", id)
		if err != nil {
			return nil, err
		}
		if category == nil {
			return nil, bad("category_missing", "Select an existing customer category.")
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
	if create {
		// This provenance is internal and must survive edits. A staff-entered
		// contact must never turn into a shopper login by phone matching.
		r["profileOrigin"] = "directory"
		if signup {
			subject, err := uuid.Parse(q.Subject)
			if err != nil || subject.Version() != 4 || subject.Variant() != uuid.RFC4122 || subject.String() != q.Subject {
				return nil, Fault{403, "forbidden", "Verified subject required."}
			}
			r["subjectId"] = q.Subject
			r["profileOrigin"] = "self"
		}
	}
	if e = repo.Save("Customer", r); e != nil {
		return nil, e
	}
	if contacts, ok := in["contacts"]; ok {
		if signup || in.Text("phoneNumber") != "" || in.Text("address") != "" {
			return nil, contactInvalid()
		}
		if err := replaceContacts(repo, r.Text("id"), contacts); err != nil {
			return nil, err
		}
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
