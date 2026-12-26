package web

import (
	"carvanak/internal/identity"
	l "carvanak/internal/licensing"
	"encoding/json"
	"errors"
	"fmt"
	"github.com/google/uuid"
	"io"
	"mime"
	"net/http"
	"strconv"
	"strings"
)

var licenseRoutes = map[string]string{
	"licenses/issue": "POST", "licenses/activate": "POST", "licenses/verify": "POST", "licenses/find": "GET", "licenses/search": "GET", "licenses/export": "GET", "licenses/renew": "POST", "licenses/amend": "POST", "licenses/suspend": "POST", "licenses/resume": "POST", "licenses/revoke": "POST", "licenses/unbind": "POST", "license-events/search": "GET", "signing-keys/rotate": "POST", "signing-keys/search": "GET", "signing-keys/find": "GET",
}

func WithLicensing(next http.Handler, s l.Service, sessions identity.Store, auth *BasketJWT) http.Handler {
	owner := ownerSession(sessions)
	return catalogRecovery(func(w http.ResponseWriter, r *http.Request) {
		path := strings.ToLower(strings.TrimSuffix(r.URL.Path, "/"))
		op, ok := strings.CutPrefix(path, "/v1/api/")
		if !ok {
			op, ok = strings.CutPrefix(path, "/api/")
		}
		method := licenseRoutes[op]
		if !ok || method == "" {
			next.ServeHTTP(w, r)
			return
		}
		w.Header().Set("Cache-Control", "no-store")
		if catalogCORS(w, r) {
			return
		}
		if method != r.Method {
			w.Header().Set("Allow", method)
			w.WriteHeader(405)
			return
		}
		public := op == "licenses/activate" || op == "licenses/verify" || op == "signing-keys/find"
		fail := func(e error) {
			var f l.Fault
			if !errors.As(e, &f) {
				unexpected(w, r)
				return
			}
			status, code := 400, "domain_rule"
			switch f {
			case l.Missing:
				status = 404
				code = string(f)
			case l.Denied:
				status = 403
				code = string(f)
			case l.Address:
				code = string(f)
			}
			title := "Licensing request failed."
			if code == "domain_rule" && public {
				title = f.Error()
			}
			serviceProblem(w, r, status, code, title, f.Error())
		}
		var a l.Actor
		if !public {
			challenge := "Bearer"
			if auth != nil {
				p, ch := auth.parseIdentity(r, tenantPolicyJWT)
				if ch == "" && strings.TrimSpace(p.Subject) != "" {
					a = l.Actor{ID: p.Subject, Tenant: p.Tenant, Operator: p.Role == "operator" || p.Role == "SuperAdmin"}
					if !a.Operator && p.Role != "admin" && p.Role != "tenant-admin" {
						fail(l.Denied)
						return
					}
				} else if ch != "" {
					challenge = ch
				}
			} else if sessions != nil {
				if _, yes := owner(r); yes {
					if method == "POST" && r.Header.Get("X-Carvanak") != "1" {
						fail(l.Denied)
						return
					}
					a = l.Actor{ID: workerID(r), Tenant: "local", Operator: true}
				}
			}
			if a.ID == "" {
				w.Header().Set("WWW-Authenticate", challenge)
				w.WriteHeader(401)
				return
			}
		}
		ctx := r.Context()
		respond := func(v any, e error) {
			if e != nil {
				fail(e)
				return
			}
			if v == nil {
				w.WriteHeader(204)
				return
			}
			if auth != nil && method == "GET" {
				contractEnums(w, r, v, true)
				return
			}
			reply(w, 200, v)
		}
		_, action, _ := strings.Cut(op, "/")
		if auth != nil && !public {
			switch action {
			case "search", "rotate":
				if !requiredInput(w, r, 65536, "TenantId") {
					return
				}
			case "issue":
				if !requiredInput(w, r, 65536, "TenantId", "Features", "ProductId", "CustomerId", "CustomerName") {
					return
				}
			case "amend":
				if !requiredInput(w, r, 65536, "Features") {
					return
				}
			case "suspend", "revoke":
				if !requiredInput(w, r, 65536, "Reason") {
					return
				}
			}
		}
		var c l.Command
		if method == "GET" {
			q := map[string]string{}
			for k, v := range r.URL.Query() {
				q[strings.ToLower(k)] = v[0]
			}
			if op == "signing-keys/find" {
				fields := map[string][]string{}
				if strings.TrimSpace(q["keyid"]) == "" {
					requireField(fields, "KeyId")
				}
				if strings.TrimSpace(q["tenantid"]) == "" {
					requireField(fields, "TenantId")
				}
				if len(fields) > 0 {
					problem(w, fields)
					return
				}
			}
			f := l.Filter{Tenant: q["tenantid"], Customer: q["customerid"], Page: 1, Size: 20}
			if auth == nil && f.Tenant == "" && !public {
				f.Tenant = "local"
			}
			if op == "licenses/find" || action == "export" {
				if missingID(w, r, q["id"], "Id", "Id") {
					return
				}
				id, e := uuid.Parse(q["id"])
				if e != nil || id == uuid.Nil {
					fail(l.Invalid)
					return
				}
				c.ID = id.String()
				if action == "export" {
					respond(s.Execute(ctx, a, action, c))
					return
				}
			} else {
				c.ID = q["keyid"]
			}
			if op == "license-events/search" && q["licenseid"] != "" {
				id, e := uuid.Parse(q["licenseid"])
				if e != nil {
					fail(l.Invalid)
					return
				}
				f.LicenseID = id.String()
			}
			if op == "licenses/search" && q["status"] != "" {
				for i, v := range []string{"None", "Active", "Suspended", "Revoked"} {
					if strings.EqualFold(q["status"], v) || q["status"] == strconv.Itoa(i) {
						f.Status = v
					}
				}
				if f.Status == "" {
					fail(l.Invalid)
					return
				}
			}
			for key, dest := range map[string]*int{"pagenumber": &f.Page, "pagesize": &f.Size} {
				if raw := q[key]; raw != "" {
					n, e := strconv.ParseInt(raw, 10, 32)
					if e != nil {
						fail(l.Invalid)
						return
					}
					*dest = int(n)
				}
			}
			respond(s.Query(ctx, a, op, c.ID, f))
			return
		}
		if typ, _, _ := mime.ParseMediaType(r.Header.Get("Content-Type")); typ != "application/json" && !strings.HasSuffix(typ, "+json") {
			w.WriteHeader(415)
			return
		}
		dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 65536))
		if public {
			if !bindPublicLicense(w, r, dec, action, &c) {
				return
			}
		} else if dec.Decode(&c) != nil || dec.Decode(new(any)) != io.EOF {
			fail(l.Invalid)
			return
		}
		if action == "issue" || action == "rotate" {
			if auth == nil && c.Tenant == "" {
				c.Tenant = "local"
			}
			if strings.TrimSpace(c.Tenant) == "" {
				fail(l.Invalid)
				return
			}
		} else if !public {
			if missingID(w, r, c.ID, "Id", "Id") {
				return
			}
			id, e := uuid.Parse(c.ID)
			if e != nil || id == uuid.Nil {
				fail(l.Invalid)
				return
			}
			c.ID = id.String()
		}
		respond(s.Execute(ctx, a, action, c))
	})
}

// Missing and null fields are binding errors. Explicit empty strings reach
// command validation, where the reference combines violations in field order.
func bindPublicLicense(w http.ResponseWriter, r *http.Request, dec *json.Decoder, action string, c *l.Command) bool {
	var input struct{ ActivationKey, MachineHash, DocumentJson *string }
	if dec.Decode(&input) != nil || dec.Decode(new(any)) != io.EOF {
		serviceProblem(w, r, 400, "domain_rule", "Licensing request failed.", l.Invalid.Error())
		return false
	}
	fields := map[string][]string{}
	var v violations
	check := func(value *string, field, label string, max int) string {
		if value == nil {
			requireField(fields, field)
			return ""
		}
		v.required(field, label, *value)
		if n := length(*value); n > max {
			v.add(field, fmt.Sprintf("The length of '%s' must be %d characters or fewer. You entered %d characters.", label, max, n))
		}
		return *value
	}
	if action == "activate" {
		c.Code = check(input.ActivationKey, "ActivationKey", "Activation Key", 64)
		check(input.MachineHash, "MachineHash", "Machine Hash", 128)
		c.Machine = input.MachineHash
	} else {
		c.Document = check(input.DocumentJson, "DocumentJson", "Document Json", 8000)
	}
	if len(fields) > 0 {
		problem(w, fields)
		return false
	}
	return !v.reject(w, r)
}
