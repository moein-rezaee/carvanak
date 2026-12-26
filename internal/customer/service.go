package customer

import (
	"fmt"
	"github.com/google/uuid"
	"sort"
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
		r, e := byPhone(repo, q.ID)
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
		return saveChild(repo, q, Row{})
	}
	if r == nil {
		if q.Action == "Get" || q.Action == "Delete" && k != "Customer" && k != "Address" {
			return nil, nil
		}
		return nil, missing(k, q.ID)
	}
	if t := types[q.Kind]; q.Action != "Update" && t != "" && t != r.Text("customerType") {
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
		return nil, repo.Delete(k, q.ID)
	case "Update":
		if k == "Customer" {
			return saveCustomer(repo, q, r, false)
		}
		return saveChild(repo, q, r)
	}
	return nil, Fault{404, "", ""}
}
func list(repo Repository, q Request) (any, error) {
	key := map[string]string{"ByCountry": "countryId", "ByProvince": "provinceId"}[q.Action]
	if key != "" {
		parent := "Country"
		if key == "provinceId" {
			parent = "Province"
		}
		x, e := one(repo, parent, "id", q.ID)
		if e != nil {
			return nil, e
		}
		if x == nil {
			if parent == "Country" {
				return nil, missing(parent, q.ID)
			}
			return []Row{}, nil
		}
	}
	rows, e := repo.Find(table(q.Kind), key, q.ID)
	if e != nil {
		return nil, e
	}
	filtered := rows[:0]
outer:
	for _, r := range rows {
		if t := types[q.Kind]; t != "" && r.Text("customerType") != t {
			continue
		}
		for k, v := range q.Filters {
			v = strings.ToUpper(strings.TrimSpace(v))
			if v == "" {
				continue
			}
			match := func(s string) bool {
				s = strings.ToUpper(strings.TrimSpace(s))
				if q.Exact && (k == "phone" || k == "nationalId" || k == "firstName" || k == "lastName") {
					return s == v
				}
				return strings.Contains(s, v)
			}
			if k == "phone" {
				if match(r.Text("phoneNumber")) {
					continue
				}
				phones, e := repo.Find("Phone", "customerId", r.Text("id"))
				if e != nil {
					return nil, e
				}
				found := false
				for _, p := range phones {
					if match(p.Text("number")) {
						found = true
						break
					}
				}
				if !found {
					continue outer
				}
			} else if !match(r.Text(k)) {
				continue outer
			}
		}
		filtered = append(filtered, r)
	}
	if q.Sort != "" {
		key := func(i int) string { return strings.ToUpper(strings.TrimSpace(filtered[i].Text(q.Sort))) }
		sort.SliceStable(filtered, func(i, j int) bool {
			if q.Desc {
				return key(i) > key(j)
			}
			return key(i) < key(j)
		})
	}
	if q.Action != "Paged" {
		return project(repo, q.Kind, filtered)
	}
	start := min(len(filtered), (q.Page-1)*q.Size)
	items, e := project(repo, q.Kind, filtered[start:min(len(filtered), start+q.Size)])
	return Row{"items": items, "totalCount": len(filtered), "pageNumber": q.Page, "pageSize": q.Size}, e
}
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
		r["cityId"] = in["cityId"]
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
	case "City", "Province":
		for _, key := range []string{"provinceId", "countryId"} {
			if old != nil {
				r[key] = old[key]
			} else {
				r[key] = in[key]
			}
		}
	}
	return Row{"id": id}, repo.Save(k, r)
}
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
	if real && create && !signup {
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
		if real && (!create || signup) && in.Text("nationalId") != "" && in.Text("nationalId") == x.Text("nationalId") {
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
func me(repo Repository, q Request) (any, error) {
	r, e := byPhone(repo, q.Phone)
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
			msg := "پروفایل مشتری برای شماره تماس حساب شما پیدا نشد. لطفاً تکمیل پروفایل را انجام دهید یا با پشتیبانی تماس بگیرید."
			if q.Phone == "" {
				msg = "شماره تماس تاییدشده برای حساب شما پیدا نشد. لطفاً دوباره وارد حساب شوید."
			}
			return nil, Fault{404, "message", msg}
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
		if q.Validate != nil {
			if e = q.Validate(q.Kind, in); e != nil {
				return nil, e
			}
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
	if q.Validate != nil {
		if e = q.Validate("MeAddress", in); e != nil {
			return nil, e
		}
	}
	if !q.SinglePrimary {
		return execute(repo, q)
	}
	out, err := execute(repo, q)
	if err != nil {
		return nil, err
	}
	rows, err := repo.Find("Address", "customerId", r.Text("id"))
	if err != nil {
		return nil, err
	}
	selected := ""
	if q.Action != "Delete" && in["isMain"] == true {
		selected = out.(Row).Text("id")
	}
	return out, savePrimary(repo, rows, selected)
}

// Prefer the explicit selection, then a previous main address, then the first remaining row.
func choosePrimary(rows []Row, id string) {
	if len(rows) == 0 {
		return
	}
	if id == "" {
		id = rows[0].Text("id")
		for _, row := range rows {
			if row["isMain"] == true {
				id = row.Text("id")
				break
			}
		}
	}
	for _, row := range rows {
		row["isMain"] = row.Text("id") == id
	}
}
func savePrimary(repo Repository, rows []Row, id string) error {
	old := make([]any, len(rows))
	for i, a := range rows {
		old[i] = a["isMain"]
	}
	choosePrimary(rows, id)
	for i, a := range rows {
		if old[i] != a["isMain"] {
			if e := repo.Save("Address", a); e != nil {
				return e
			}
		}
	}
	return nil
}
