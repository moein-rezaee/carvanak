package web

import (
	"bytes"
	"carvanak/internal/customer"
	"encoding/json"
	"github.com/google/uuid"
	"io"
	"mime"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"
	"time"
)

type CustomerIdentity struct {
	VerifiedPhone, Role, Subject, Tenant, DisplayName string
	Scopes, Permissions                               []string
}
type CustomerVerifier func(*http.Request) (CustomerIdentity, bool)

func (p CustomerIdentity) allows(key string) bool {
	if key == "Authenticated" || key == "Anonymous" || p.Role == "operator" || p.Role == "SuperAdmin" {
		return true
	}
	for _, k := range p.Permissions {
		if k == key {
			return true
		}
	}
	for _, claim := range p.Scopes {
		for _, scope := range strings.Fields(strings.ToLower(claim)) {
			switch scope {
			case "customer.read":
				if key == "Customer.Customer.GetPaged" || key == "Customer.Customer.GetByPhone" || key == "Customer.RealCustomer.Create" {
					return true
				}
			case "customer.write":
				if key == "Customer.RealCustomer.Create" {
					return true
				}
			case "customer.self":
				for _, s := range []string{"Me", "Country", "City", "Province"} {
					if strings.HasPrefix(key, "Customer."+s+".") {
						return true
					}
				}
			}
		}
	}
	return false
}
func customerHTTP(s customer.Service, verify CustomerVerifier, owner catalogAuthenticator, next http.HandlerFunc) http.HandlerFunc {
	return customerRoutesHandler(s, verify, owner, next, false)
}
func customerRoutesHandler(s customer.Service, verify CustomerVerifier, owner catalogAuthenticator, next http.HandlerFunc, singlePrimary bool) http.HandlerFunc {
	return catalogRecovery(func(w http.ResponseWriter, r *http.Request) {
		path := strings.TrimSuffix(strings.TrimPrefix(r.URL.Path, "/v1/api/"), "/")
		parts := strings.Split(path, "/")
		method := r.Method
		if method == "HEAD" {
			method = "GET"
		}
		var route customerRoute
		known := false
		id := ""
		matched := false
		for _, rt := range customerRoutes {
			if !strings.EqualFold(parts[0], rt.Kind) {
				continue
			}
			known = true
			pattern := strings.Split(rt.Path, "/")
			if len(pattern) != len(parts) {
				continue
			}
			param := ""
			ok := true
			for i, x := range pattern {
				if strings.HasPrefix(x, "{") {
					param = parts[i]
					if strings.Contains(x, ":guid") && uuid.Validate(param) != nil {
						ok = false
					}
				} else if !strings.EqualFold(parts[i], x) {
					ok = false
				}
			}
			if !ok {
				continue
			}
			matched = true
			if rt.Method == method {
				route = rt
				id = param
				if id == "" {
					break
				}
			}
		}
		if !known {
			next(w, r)
			return
		}
		if catalogCORS(w, r) {
			return
		}
		if route.Kind == "" {
			if matched {
				w.WriteHeader(405)
			} else {
				w.WriteHeader(404)
			}
			return
		}
		var p CustomerIdentity
		var ok bool
		if route.Permission != "Anonymous" {
			if verify != nil {
				p, ok = verify(r)
			}
			if !ok && owner != nil && r.Header.Get("Authorization") == "" {
				a, valid := owner(r)
				ok = valid
				p = CustomerIdentity{Role: a.Role, Scopes: a.Scopes}
			}
			if !ok {
				w.WriteHeader(401)
				return
			}
			if !p.allows(route.Permission) {
				w.WriteHeader(403)
				return
			}
		}
		if route.Action == "GetClaims" {
			claims := []map[string]string{}
			add := func(k, v string) {
				if v != "" {
					claims = append(claims, map[string]string{"type": k, "value": v})
				}
			}

			add("phone", p.VerifiedPhone)
			add("sub", p.Subject)
			for _, v := range p.Scopes {
				add("scope", v)
			}
			add("tenant", p.Tenant)
			add("role", p.Role)
			reply(w, 200, customer.Row{"isAuthenticated": true, "claims": claims, "hasRoleClaim": p.Role == "SuperAdmin", "hasScopeClaim": strings.Contains(strings.Join(p.Scopes, " "), "customer.read")})
			return
		}
		q := customer.Request{SinglePrimary: singlePrimary, Kind: route.Kind, Action: route.Action, ID: id, Phone: strings.TrimSpace(p.VerifiedPhone)}
		if !customerQuery(w, r, &q) {
			return
		}
		if method == "POST" || method == "PUT" {
			name := q.Action + q.Kind
			if q.Kind == "Me" {
				name = "MeAddress"
				if q.Action == "Signup" {
					name = "MeSignup"
				} else if q.Action == "UpdateCustomer" {
					name = "MeCustomer"
				}
			}
			in, ok := customerInput(w, r, name)
			if !ok {
				return
			}
			if singlePrimary && name == "MeAddress" {
				lat, lon := in.Text("latitude"), in.Text("longitude")
				if lat != "" || lon != "" {
					y, ey := strconv.ParseFloat(lat, 64)
					x, ex := strconv.ParseFloat(lon, 64)
					if ey != nil || ex != nil || !(y >= -90 && y <= 90 && x >= -180 && x <= 180) {
						bad(w, "InvalidLocation")
						return
					}
				}
			}
			q.Input = in
			if name == "MeCustomer" || name == "MeAddress" {
				q.Validate = func(k string, in customer.Row) error {
					v := customerRules(k, in, false)
					if len(v) > 0 {
						return customer.Fault{Status: 400, Code: "validation_error", Detail: strings.Join(v, " | ")}
					}
					return nil
				}
			} else if !(q.Kind == "Me" && q.Phone == "") && customerRules(strings.TrimPrefix(strings.TrimPrefix(name, "Create"), "Update"), in, method == "POST").reject(w, r) {
				return
			}
		}
		data, e := s.Execute(r.Context(), q)
		if e != nil {
			f, ok := e.(customer.Fault)
			if !ok {
				unexpected(w, r)
				return
			}
			if f.Code == "" {
				problem(w, nil)
				return
			}
			if f.Code == "message" {
				reply(w, f.Status, customer.Row{"message": f.Detail})
				return
			}
			title := f.Detail
			if f.Code == "validation_error" {
				title = "Validation failed."
			}
			serviceProblem(w, r, f.Status, f.Code, title, f.Detail)
			return
		}
		switch method {
		case "PUT", "DELETE":
			w.WriteHeader(204)
		case "POST":
			loc := "/v1/api/" + route.Path
			if q.Kind != "Me" {
				loc += "/" + data.(customer.Row).Text("id")
			}
			w.Header().Set("Location", loc)
			reply(w, 201, data)
		default:
			if data == nil {
				problem(w, nil)
				return
			}
			reply(w, 200, data)
		}
	})
}

var customerSorts = map[string]string{"Customer": "firstName lastName companyName code nationalId economicCode title", "RealCustomer": "firstName lastName code nationalId title", "LegalCustomer": "companyName title code economicCode"}
var customerFilters = map[string]string{"Customer": "phone code nationalId economicCode firstName lastName companyName email", "RealCustomer": "phone code nationalId firstName lastName", "LegalCustomer": "phone code economicCode companyName title"}

func customerQuery(w http.ResponseWriter, r *http.Request, q *customer.Request) bool {
	var v violations
	params := url.Values{}
	for k, x := range r.URL.Query() {
		params[strings.ToLower(k)] = x
	}
	get := func(k string) string { return params.Get(strings.ToLower(k)) }
	invalid := func(k, raw string) bool {
		msg := "The value '" + raw + "' is not valid."
		if _, e := strconv.ParseInt(raw, 10, 32); e == nil && (k == "sortBy" || k == "sortDirection") {
			msg = "The value '" + raw + "' is invalid."
		}
		customerBinding(w, r, map[string][]string{k: {msg}})
		return false
	}
	if q.Action == "ByPhone" {
		if !regexp.MustCompile(`^\+?[0-9۰-۹٠-٩]{6,15}$`).MatchString(q.ID) {
			v.add("PhoneNumber", "Phone number format is invalid.")
		}
	} else if q.ID != "" {
		id, e := uuid.Parse(q.ID)
		if e != nil {
			key := "id"
			if q.Action == "ByProvince" {
				key = "provinceId"
			}
			return invalid(key, q.ID)
		}
		q.ID = id.String()
		if id == uuid.Nil {
			if q.Action == "ByCountry" {
				v.add("CountryId", "countryId is required.")
			} else {
				v.required("Id", "Id", "")
			}
		}
	}
	for _, k := range []string{"fresh", "exact"} {
		if k == "fresh" && q.Action != "ByPhone" && q.Action != "GetCustomer" || k == "exact" && (q.Kind != "Customer" || q.Action != "Paged") {
			continue
		}
		if params.Has(k) {
			x := strings.ToLower(get(k))
			if x != "true" && x != "false" {
				return invalid(k, get(k))
			}
			if k == "exact" {
				q.Exact = x == "true"
			}
		}
	}
	if q.Action == "Paged" {
		q.Page = 1
		q.Size = 20
		for key, dest := range map[string]*int{"pageNumber": &q.Page, "pageSize": &q.Size} {
			if params.Has(strings.ToLower(key)) {
				x, e := strconv.ParseInt(get(key), 10, 32)
				if e != nil {
					return invalid(key, get(key))
				}
				*dest = int(x)
			}
		}
		if q.Page < 1 {
			v.add("PageNumber", "Page number must be greater than 0.")
		}
		if q.Size < 1 || q.Size > 100 {
			v.add("PageSize", "Page size must be between 1 and 100.")
		}
		if keys := customerSorts[q.Kind]; keys != "" {
			q.Sort = option(get("sortBy"), strings.Fields(keys)...)
			if q.Sort == "" {
				return invalid("sortBy", get("sortBy"))
			}
			dir := option(get("sortDirection"), "asc", "desc")
			if dir == "" {
				return invalid("sortDirection", get("sortDirection"))
			}
			q.Desc = dir == "desc"
			q.Filters = map[string]string{}
			for _, k := range strings.Fields(customerFilters[q.Kind]) {
				x := get(k)
				if x == "" {
					continue
				}
				q.Filters[k] = x
				n := 64
				if strings.HasSuffix(k, "Name") || k == "title" {
					n = 200
				}
				if k != "email" {
					v.limit(strings.ToUpper(k[:1])+k[1:], x, n)
				}
			}
		}
	}
	return !v.reject(w, r)
}
func customerBinding(w http.ResponseWriter, r *http.Request, fields map[string][]string) {
	w.Header().Set("Content-Type", "application/problem+json")
	w.WriteHeader(400)
	json.NewEncoder(w).Encode(customer.Row{"type": "https://httpstatuses.io/400", "title": "Validation failed.", "status": 400, "detail": "Refer to the errors collection for additional details.", "instance": r.URL.Path, "errors": fields, "errorCode": "validation_error", "traceId": uuid.NewString()})
}
func customerInput(w http.ResponseWriter, r *http.Request, name string) (customer.Row, bool) {
	media, _, _ := mime.ParseMediaType(r.Header.Get("Content-Type"))
	if media != "application/json" && media != "text/json" && !strings.HasSuffix(media, "+json") {
		w.WriteHeader(415)
		return nil, false
	}
	raw, e := io.ReadAll(http.MaxBytesReader(w, r.Body, 1<<20))
	if e != nil {
		w.WriteHeader(413)
		return nil, false
	}
	fail := func(key, msg string) (customer.Row, bool) {
		fields := map[string][]string{key: {msg}}
		requireField(fields, "request")
		customerBinding(w, r, fields)
		return nil, false
	}
	if strings.TrimSpace(string(raw)) == "" || strings.TrimSpace(string(raw)) == "null" {
		return fail("", "A non-empty request body is required.")
	}
	if !json.Valid(raw) {
		msg := "The JSON value could not be converted."
		if json.Unmarshal(raw, new(any)).Error() == "unexpected end of JSON input" {
			msg = "Expected depth to be zero at the end of the JSON payload. There is an open JSON object or array that should be closed."
		}
		return fail("$", msg+" Path: $ | "+position(raw))
	}
	dec := json.NewDecoder(bytes.NewReader(raw))
	dec.UseNumber()
	start, _ := dec.Token()
	if start != json.Delim('{') {
		return fail("$", "A JSON object is required.")
	}
	out := customer.Row{}
	fields := map[string][]string{}
	for dec.More() {
		token, _ := dec.Token()
		key := token.(string)
		var x any
		if dec.Decode(&x) != nil {
			return fail("$", "Invalid JSON value.")
		}
		for k, t := range customerBodies[name] {
			if !strings.EqualFold(key, k) {
				continue
			}
			nullable := strings.HasSuffix(t, "?")
			if x == nil && nullable {
				out[k] = nil
				continue
			}
			if x == nil && t == "string" {
				requireField(fields, strings.ToUpper(k[:1])+k[1:])
				continue
			}
			s, ok := x.(string)
			typ := strings.TrimSuffix(t, "?")
			switch typ {
			case "Guid":
				id, err := uuid.Parse(s)
				ok = err == nil && len(s) == 36
				x = id.String()
			case "bool":
				_, ok = x.(bool)
			case "DateTimeOffset":
				var date time.Time
				for _, layout := range []string{time.RFC3339Nano, "2006-01-02T15:04:05", "2006-01-02"} {
					date, e = time.Parse(layout, s)
					if e == nil {
						break
					}
				}
				ok = e == nil
				x = date.Format("2006-01-02T15:04:05.9999999-07:00")
			case "long", "CustomerType", "CustomerPhoneType":
				n, isNum := x.(json.Number)
				bits := 32
				if typ == "long" {
					bits = 64
					if ok {
						n = json.Number(s)
						isNum = true
					}
				}
				num, err := strconv.ParseInt(n.String(), 10, bits)
				ok = isNum && err == nil
				x = num
			case "double":
				n, isNum := x.(json.Number)
				if ok {
					n = json.Number(s)
					isNum = true
				}
				num, err := n.Float64()
				ok = isNum && err == nil && json.Valid([]byte(n.String()))
				x = num
			}
			if !ok {
				target := map[string]string{"Guid": "System.Guid", "string": "System.String", "bool": "System.Boolean", "DateTimeOffset": "System.DateTimeOffset", "long": "System.Int64", "double": "System.Double"}[typ]
				if target == "" {
					target = "CustomerService.Domain.Entities." + typ
				}
				if nullable {
					target = "System.Nullable`1[" + target + "]"
				}
				return fail("$."+key, "The JSON value could not be converted to "+target+". Path: $."+key+" | "+position(raw[:dec.InputOffset()]))
			}
			out[k] = x
		}
	}
	if len(fields) > 0 {
		customerBinding(w, r, fields)
		return nil, false
	}
	return out, true
}
func customerRules(k string, in customer.Row, create bool) violations {
	var v violations
	key := func(f string) string { return strings.ToLower(f[:1]) + f[1:] }
	value := func(f string) string { return in.Text(key(f)) }
	required := func(f, label string) {
		x := value(f)
		if strings.HasSuffix(f, "Id") && x == uuid.Nil.String() {
			x = ""
		}
		v.required(f, label, x)
	}
	limit := func(f string, n int) { v.limit(f, value(f), n) }
	check := func(f, pattern, msg string, optional bool) {
		x := value(f)
		if optional && strings.TrimSpace(x) == "" {
			return
		}
		if !regexp.MustCompile(pattern).MatchString(x) {
			v.add(f, msg)
		}
	}
	switch k {
	case "RealCustomer", "MeSignup":
		required("FirstName", "First Name")
		for _, f := range []string{"FirstName", "LastName"} {
			if f == "LastName" && strings.TrimSpace(value(f)) == "" {
				continue
			}
			limit(f, 200)
			check(f, "^[آ-ی ء‌]+$", "Name must contain Persian letters and spaces only.", false)
		}
		if create && k == "RealCustomer" {
			limit("PhoneNumber", 20)
		}
		check("NationalId", "^[0-9]{10}$", "National ID must contain exactly 10 digits.", true)
	case "LegalCustomer":
		required("CompanyName", "Company Name")
		if strings.TrimSpace(value("CompanyName")) == "" {
			v.add("CompanyName", "Company name cannot be blank.")
		}
		limit("CompanyName", 200)
		check("EconomicCode", "^[0-9A-Za-z-]{5,20}$", "Economic code format is invalid.", true)
	case "City", "Province", "Country":
		required("Name", "Name")
		limit("Name", 200)
		if k == "City" {
			required("ProvinceId", "Province Id")
		}
		if k != "Country" {
			required("CountryId", "Country Id")
		}
		if k == "Province" {
			limit("Code", 10)
		}
		if k == "Country" {
			check("IsoCode", "^[A-Za-z]{2,3}$", "ISO code must contain 2 or 3 letters.", true)
		}
	case "CustomerCategory":
		required("Title", "Title")
		limit("Title", 200)
		v.negative("Code", "Code", strings.HasPrefix(value("Code"), "-"))
	case "Phone":
		if create {
			required("CustomerId", "Customer Id")
		}
		required("Number", "Number")
		limit("Number", 32)
		check("Number", `^\+?[0-9]{6,15}$`, "Phone number format is invalid.", false)
		limit("Description", 256)
	}
	if k == "RealCustomer" || k == "LegalCustomer" || k == "MeSignup" {
		check("Email", "^[^@]+@[^@]+$", "'Email' is not a valid email address.", true)
	}
	if k == "Address" || k == "MeAddress" || k == "MeSignup" {
		if k == "Address" {
			required("CustomerId", "Customer Id")
		}
		if k == "MeSignup" {
			required("ProvinceId", "Province Id")
			required("CityId", "City Id")
			required("AddressTitle", "Address Title")
			limit("AddressTitle", 128)
		} else {
			required("Title", "Title")
			limit("Title", 128)
		}
		required("Address", "Address")
		limit("Address", 512)
		if k != "MeSignup" {
			required("CityId", "City Id")
		}
		check("PostalCode", "^[0-9]{5,10}$", "Postal code must contain 5 to 10 digits.", true)
		limit("Description", 512)
	}
	var grouped violations
	for _, msg := range v {
		key, detail, _ := strings.Cut(msg, ": ")
		if len(grouped) > 0 && strings.HasPrefix(grouped[len(grouped)-1], key+": ") {
			grouped[len(grouped)-1] += ", " + detail
		} else {
			grouped = append(grouped, msg)
		}
	}
	return grouped
}
