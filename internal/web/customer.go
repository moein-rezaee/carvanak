package web

import (
	"bytes"
	"carvanak/internal/customer"
	"carvanak/internal/shared/partyref"
	"context"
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
	localOwner                                        bool
	VerifiedPhone, Role, Subject, Tenant, DisplayName string
	Scopes, Permissions                               []string
}
type CustomerVerifier func(*http.Request) (CustomerIdentity, bool)

type customerOperations interface {
	Execute(context.Context, customer.Request) (any, error)
}

func customerHTTP(s customerOperations, verify CustomerVerifier, owner catalogAuthenticator, next http.HandlerFunc) http.HandlerFunc {
	return customerRoutesHandler(s, verify, owner, next, false)
}
func customerRoutesHandler(s customerOperations, verify CustomerVerifier, owner catalogAuthenticator, next http.HandlerFunc, singlePrimary bool) http.HandlerFunc {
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
		for _, rt := range activeCustomerRoutes(r.Context()) {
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
		if known && !currentRegistry(r).has("customer") {
			http.NotFound(w, r)
			return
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
		w.Header().Set("Cache-Control", "private, no-store")
		p, denied := route.authorize(r, verify, owner)
		if denied != 0 {
			customerProblem(w, r, denied)
			return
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
		q := customer.Request{LegacyOrphanContact: !singlePrimary, SinglePrimary: singlePrimary, Kind: route.Kind, Action: route.Action, ID: id, Subject: p.Subject, Phone: strings.TrimSpace(p.VerifiedPhone)}
		// Legacy PUT is an upsert only for callers authorized to create too.
		if route.Action == "Update" && (route.Kind == "Address" || route.Kind == "CustomerCategory") {
			create := customerPatterns["POST /v1/api/"+route.Kind]
			if staffAuthorized(r) {
				q.AllowCreateOnUpdate = create.staffAllowed(staffScopes(r))
			} else {
				q.AllowCreateOnUpdate = p.allows(create) || p.localOwner
			}
		}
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
						customerProblem(w, r, 400)
						return
					}
				}
			}
			if _, present := in["contacts"]; present {
				if !singlePrimary || !p.localOwner {
					customerProblem(w, r, 403)
					return
				}
			}
			q.Input = in
		}
		if _, managed := r.Context().Value(packageKey{}).(releases); managed {
			if _, ok := s.(ManagedCustomers); !ok {
				customerProblem(w, r, 503)
				return
			}
		}
		if method == "POST" && (q.Kind == "RealCustomer" || q.Kind == "LegalCustomer") && r.Header.Get("X-Carvanak-Party") != "" {
			managed, ok := s.(ManagedCustomers)
			if !ok {
				customerProblem(w, r, 503)
				return
			}
			kind, name := "person", strings.TrimSpace(q.Input.Text("firstName")+" "+q.Input.Text("lastName"))
			if q.Kind == "LegalCustomer" {
				kind, name = "organization", q.Input.Text("companyName")
			}
			seed := partyref.Seed{Email: strings.TrimSpace(q.Input.Text("email"))}
			if kind == "organization" {
				seed.CompanyName = name
				seed.OrganizationID = q.Input.Text("organizationId")
				seed.Registration = q.Input.Text("registrationNumber")
				seed.Incorporated = q.Input.Text("incorporationDate")
				seed.EconomicCode = strings.TrimSpace(q.Input.Text("economicCode"))
			} else {
				seed.FirstName = strings.TrimSpace(q.Input.Text("firstName"))
				seed.LastName = strings.TrimSpace(q.Input.Text("lastName"))
				seed.NationalID = q.Input.Text("nationalId")
				seed.BirthDate, _, _ = strings.Cut(q.Input.Text("birthDate"), "T")
			}
			ctx, proceed := PrepareCreation(w, r, managed.Store, "customer", kind, name, q.Input, seed)
			if !proceed {
				return
			}
			r = r.WithContext(ctx)
		}
		data, e := s.Execute(r.Context(), q)
		if e != nil {
			f, ok := e.(customer.Fault)
			if !ok {
				customerProblem(w, r, 500)
				return
			}
			if f.Code == "" {
				customerMissing(w, r)
				return
			}
			if f.Code == "profile_missing" || f.Code == "phone_missing" {
				_, message := localizedProblem(registered.messagesFor("customer"), r.Header.Get("Accept-Language"), "error.", f.Code)
				languageHeaders(w, coreCatalog.Resolve(r.Header.Get("Accept-Language"), pilotLanguages.Base, pilotLanguages.Enabled).Tag.String())
				reply(w, f.Status, customer.Row{"message": message, "messageFa": message, "status": f.Status, "traceId": uuid.NewString(), "errorCode": f.Code})
				return
			}
			title := f.Detail
			if f.Code == "conflict" {
				title = "Conflict"
			}
			if f.Code == "validation_error" {
				title = "Validation failed."
			}
			message := customerMessage(w, r, f.Status)
			if f.Code == "location_in_use" || f.Code == "category_in_use" || f.Code == "category_missing" {
				_, message = localizedProblem(registered.messagesFor("customer"), r.Header.Get("Accept-Language"), "error.", f.Code)
			}
			writeProblem(w, r, f.Status, f.Code, title, f.Detail, message)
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
				customerMissing(w, r)
				return
			}
			reply(w, 200, data)
		}
	})
}

var customerSorts = map[string]string{"Country": "name isoCode", "Province": "name code", "City": "name", "Customer": "firstName lastName companyName code nationalId economicCode title", "RealCustomer": "firstName lastName code nationalId title", "LegalCustomer": "companyName title code economicCode"}
var customerFilters = map[string]string{"Country": "name", "Province": "name", "City": "name", "Customer": "search customerType phone code nationalId economicCode firstName lastName companyName email", "RealCustomer": "phone code nationalId firstName lastName", "LegalCustomer": "phone code economicCode companyName title"}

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
	for _, k := range []string{"fresh", "exact", "includePhone"} {
		if k == "fresh" && q.Action != "ByPhone" && q.Action != "GetCustomer" || k != "fresh" && (q.Kind != "Customer" || q.Action != "Paged") {
			continue
		}
		if params.Has(strings.ToLower(k)) {
			x := strings.ToLower(get(k))
			if x != "true" && x != "false" {
				return invalid(k, get(k))
			}
			if k == "exact" {
				q.Exact = x == "true"
			} else if k == "includePhone" {
				q.IncludePhone = x == "true"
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
			// Keep the historical insertion order for clients omitting both sort options.
			if (q.Kind == "City" || q.Kind == "Province" || q.Kind == "Country") && get("sortBy") == "" && get("sortDirection") == "" {
				q.Sort = ""
			}
			q.Desc = dir == "desc"
			q.Filters = map[string]string{}
			for _, k := range strings.Fields(customerFilters[q.Kind]) {
				x := get(k)
				if x == "" {
					continue
				}
				if k == "customerType" && x != "1" && x != "2" {
					return invalid(k, x)
				}
				q.Filters[k] = x
				n := 64
				if k == "name" || strings.HasSuffix(k, "Name") || k == "title" || k == "search" {
					n = 200
				}
				if k != "email" {
					v.limit(strings.ToUpper(k[:1])+k[1:], x, n)
				}
			}
		}
	}
	if len(v) > 0 {
		writeProblem(w, r, 400, "validation_error", "Validation failed.", strings.Join(v, " | "), customerMessage(w, r, 400))
		return false
	}
	return true
}
func customerMessage(w http.ResponseWriter, r *http.Request, status int) string {
	code := "validation_error"
	if status == 409 {
		code = "conflict"
	}
	if status == 404 {
		code = "not_found"
	}
	locale := coreCatalog.Resolve(r.Header.Get("Accept-Language"), pilotLanguages.Base, pilotLanguages.Enabled)
	_, text := localizedProblem(registered.messagesFor("customer"), "fa", "error.", code)
	languageHeaders(w, locale.Tag.String())
	return text
}
func customerMissing(w http.ResponseWriter, r *http.Request) {
	text := customerMessage(w, r, 404)
	w.Header().Set("Content-Type", "application/problem+json")
	w.WriteHeader(404)
	json.NewEncoder(w).Encode(customer.Row{"status": 404, "title": "Not Found", "type": "https://tools.ietf.org/html/rfc9110#section-15.5.5", "traceId": uuid.NewString(), "errorCode": "not_found", "messageFa": text})
}
func customerBinding(w http.ResponseWriter, r *http.Request, fields map[string][]string) {
	bindingProblem(w, r, fields, customerMessage(w, r, 400))
}
func customerInput(w http.ResponseWriter, r *http.Request, name string) (customer.Row, bool) {
	media, _, _ := mime.ParseMediaType(r.Header.Get("Content-Type"))
	if media != "application/json" && media != "text/json" && !strings.HasSuffix(media, "+json") {
		customerProblem(w, r, 415)
		return nil, false
	}
	raw, e := io.ReadAll(http.MaxBytesReader(w, r.Body, 1<<20))
	if e != nil {
		customerProblem(w, r, 413)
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
	seen := map[string]bool{}
	for dec.More() {
		token, _ := dec.Token()
		key := token.(string)
		folded := strings.ToLower(key)
		if seen[folded] {
			return fail("$", "Duplicate field.")
		}
		seen[folded] = true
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
			case "ContactSet":
				_, ok = x.(map[string]any)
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
