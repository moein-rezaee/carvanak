package customer

import (
	"strings"
)

func me(repo Repository, q Request) (any, error) {
	r, e := personalProfile(repo, q.Phone, q.separateContacts)
	if e != nil {
		return nil, e
	}
	var addresses []Row
	if r != nil {
		addresses, e = repo.Find("Address", "customerId", r.Text("id"))
		if e != nil {
			return nil, e
		}
	}
	if q.Action == "ProfileStatus" {
		action := "none"
		switch {
		case strings.TrimSpace(q.Phone) == "":
			action = "verify_phone"
		case r == nil:
			action = "signup"
		case len(addresses) == 0 || r["customerType"] == nil:
			action = "complete_profile"
		}
		return Row{"phoneVerified": action != "verify_phone", "hasCustomer": r != nil, "isProfileComplete": action == "none", "requiredAction": action, "customerType": r["customerType"], "isCustomerTypeEditable": false}, nil
	}
	in := q.Input
	if q.Action == "RegisterProfile" && q.Phone != "" {
		if r != nil {
			return nil, bad("customer_profile_already_exists", "Profile already exists.")
		}
		q.Kind = "RealCustomer"
		in["phoneNumber"] = Phone(q.Phone)
		if q.separateContacts {
			delete(in, "categoryId")
		}
		return saveCustomer(repo, q, nil, true)
	}
	if q.Action == "EditProfile" {
		if r == nil || (r.Text("customerType") != "1" && r.Text("customerType") != "2") {
			return nil, bad("invalid_profile", "Personal profile required.")
		}
		if r.Text("customerType") == "1" && in.Text("firstName") == "" {
			return nil, bad("missing_name", "Name required.")
		}
		in["categoryId"] = r["categoryId"]
		for _, key := range []string{"email", "nationalId", "birthDate"} {
			if _, ok := in[key]; !ok {
				in[key] = r[key]
			}
		}
		if r.Text("customerType") == "1" {
			r["birthDate"] = in["birthDate"]
		} else {
			r["email"] = in["email"]
			return nil, repo.Save("Customer", r)
		}
		q.Action = "UpdateCustomer"
	}
	if q.Action == "Signup" && q.Phone != "" {
		if r != nil && (r.Text("customerType") != "1" || len(addresses) > 0) {
			return nil, bad("customer_profile_already_exists", "A customer profile already exists for the verified phone.")
		}
		if r == nil {
			city, e := one(repo, "City", "id", in.Text("cityId"))
			if e != nil {
				return nil, e
			}
			if city == nil {
				return nil, bad("invalid_city", "Selected city is invalid.")
			}
			if city.Text("provinceId") != in.Text("provinceId") {
				return nil, bad("invalid_city_province", "Selected city does not belong to the selected province.")
			}
			in["phoneNumber"] = Phone(q.Phone)
			if q.separateContacts {
				delete(in, "categoryId")
			}
			q.Kind = "RealCustomer"
			r, e = saveCustomer(repo, q, nil, true)
			if e != nil {
				return nil, e
			}
			r, e = one(repo, "Customer", "id", r.Text("id"))
			if e != nil {
				return nil, e
			}
		}
		in["customerId"] = r["id"]
		in["title"] = in["addressTitle"]
		if in["isMain"] == nil {
			in["isMain"] = true
		}
		q.Kind = "Address"
		a, e := saveChild(repo, q, nil)
		if e != nil {
			return nil, e
		}
		address, e := execute(repo, Request{Kind: "Address", Action: "Get", ID: a.Text("id")})
		if e != nil {
			return nil, e
		}
		c, e := dto(repo, "Customer", r)
		return Row{"customer": c, "address": address}, e
	}
	if r == nil {
		if q.Action == "UpdateCustomer" {
			code := "profile_missing"
			if q.Phone == "" {
				code = "phone_missing"
			}
			return nil, Fault{404, code, "Profile unavailable."}
		}
		return nil, Fault{404, "", ""}
	}
	switch q.Action {
	case "GetCustomer":
		return dto(repo, "Customer", r)
	case "GetAddresses":
		// Legacy accounts may have zero or multiple defaults. Project one consistently.
		if q.SinglePrimary {
			choosePrimary(addresses, "")
		}
		return project(repo, "Address", addresses)
	case "UpdateCustomer":
		if q.separateContacts {
			in["categoryId"] = r["categoryId"]
		}
		if in["customerType"] != nil && in.Text("customerType") != r.Text("customerType") {
			return nil, bad("customer_type_immutable", "Customer type cannot be changed from profile edit.")
		}
		q.Kind = "RealCustomer"
		in["birthDate"] = r["birthDate"]
		if r.Text("customerType") == "2" {
			q.Kind = "LegalCustomer"
			for _, key := range []string{"companyName", "email", "economicCode"} {
				if in[key] == nil {
					in[key] = r[key]
				}
			}
		}
		if e = validate(q.Kind, in, false); e != nil {
			return nil, e
		}
		return saveCustomer(repo, q, r, false)
	}
	q.Kind = "Address"
	if in != nil {
		in["customerId"] = r["id"]
	}
	if q.Action != "Create" {
		owned := false
		for _, a := range addresses {
			if a.Text("id") == q.ID {
				owned = true
			}
		}
		if !owned {
			return nil, Fault{404, "", ""}
		}
	}
	if q.Action == "SetPrimary" {
		return nil, savePrimary(repo, addresses, q.ID)
	}
	if q.Action == "Create" || q.Action == "Update" {
		if e = validate("MeAddress", in, false); e != nil {
			return nil, e
		}
	}
	return execute(repo, q)
}

// Prefer the explicit selection, then a previous main address, then the first remaining row.
func choosePrimary(rows []Row, id string) { chooseContact(rows, id, "isMain") }
func chooseContact(rows []Row, id, flag string) {
	if len(rows) == 0 {
		return
	}
	if id == "" {
		id = rows[0].Text("id")
		for _, row := range rows {
			if row[flag] == true {
				id = row.Text("id")
				break
			}
		}
	}
	for _, row := range rows {
		row[flag] = row.Text("id") == id
	}
}
func savePrimary(repo Repository, rows []Row, id string) error {
	return saveContactDefaults(repo, "Address", rows, id)
}
func saveContactDefaults(repo Repository, kind string, rows []Row, id string) error {
	flag := primaryFlag(kind)
	old := make([]any, len(rows))
	for i, a := range rows {
		old[i] = a[flag]
	}
	chooseContact(rows, id, flag)
	for i, a := range rows {
		if old[i] != a[flag] {
			if e := repo.Save(kind, a); e != nil {
				return e
			}
		}
	}
	return nil
}
