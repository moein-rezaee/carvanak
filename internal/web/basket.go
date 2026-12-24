package web

import (
	"carvanak/internal/basket"
	"errors"

	"github.com/google/uuid"
	"mime"
	"net/http"
	"net/url"
	"slices"
	"strconv"
	"strings"
)

func basketHTTP(s basket.Service, verify CustomerVerifier, owner catalogAuthenticator, next http.HandlerFunc) http.HandlerFunc {
	return catalogRecovery(func(w http.ResponseWriter, r *http.Request) {
		path := strings.ToLower(strings.TrimSuffix(strings.TrimPrefix(r.URL.Path, "/v1/api/"), "/"))
		root, tail, _ := strings.Cut(path, "/")
		admin := root == "basket"
		if !admin && path != "me/basket" && !strings.HasPrefix(path, "me/basket/") {
			next(w, r)
			return
		}
		w.Header().Set("Cache-Control", "no-store")
		if catalogCORS(w, r) {
			return
		}
		method := r.Method
		if method == "HEAD" {
			method = "GET"
		}
		var q basket.Command
		var err error
		if admin {
			if tail != "paged" {
				q.LineID, err = uuid.Parse(tail)
				if err != nil {
					w.WriteHeader(404)
					return
				}
			}
			if method != "GET" {
				w.WriteHeader(405)
				return
			}
		} else {
			op := strings.TrimPrefix(strings.TrimPrefix(path, "me/basket"), "/")
			switch op {
			case "":
				if method == "GET" {
					q.Operation = "get"
				} else if method == "DELETE" {
					q.Operation = "clear"
				}
			case "items":
				if method == "POST" {
					q.Operation = "add"
				}
			case "setaddress", "setpaymentmethod", "setdeliverymethod", "applycoupon", "merge", "checkout":
				if method == "POST" {
					q.Operation = op
				}
			default:
				if !strings.HasPrefix(op, "items/") {
					w.WriteHeader(404)
					return
				}
				q.LineID, err = uuid.Parse(strings.TrimPrefix(op, "items/"))
				if err != nil {
					w.WriteHeader(404)
					return
				}
				if method == "PUT" {
					q.Operation = "update"
				} else if method == "DELETE" {
					q.Operation = "remove"
				}
			}
			if q.Operation == "" {
				w.WriteHeader(405)
				return
			}
		}
		var p CustomerIdentity
		var ok bool
		if verify != nil {
			p, ok = verify(r)
		}
		if !ok && admin && owner != nil {
			if a, yes := owner(r); yes {
				p.Role = a.Role
				ok = true
			}
		}
		if !ok {
			w.Header().Set("WWW-Authenticate", "Bearer")
			w.WriteHeader(401)
			return
		}
		scope := "basket.self"
		if admin {
			scope = "basket.write"
		}
		if p.Role != "SuperAdmin" && !slices.Contains(p.Scopes, scope) {
			w.WriteHeader(403)
			return
		}
		if admin {
			if tail == "paged" {
				basketPage(w, r, s)
				return
			}
			c, e := s.Store.BasketByID(r.Context(), q.LineID.String())
			if e != nil {
				unexpected(w, r)
				return
			}
			if c == nil {
				w.WriteHeader(404)
				return
			}
			reply(w, 200, c)
			return
		}
		q.User = p.Subject
		q.Phone = p.VerifiedPhone
		if strings.TrimSpace(q.User) == "" {
			w.WriteHeader(401)
			return
		}
		if method == "POST" || method == "PUT" {
			typ, _, _ := mime.ParseMediaType(r.Header.Get("Content-Type"))
			if typ != "application/json" && !strings.HasSuffix(typ, "+json") {
				w.WriteHeader(415)
				return
			}
			input := &q
			if !body(w, r, &input) {
				return
			}
			if input == nil {
				bad(w, "InvalidBody")
				return
			}
		}
		if basketRules(q).reject(w, r) {
			return
		}
		result, e := s.Execute(r.Context(), q)
		if e != nil {
			var f *basket.Fault
			if errors.As(e, &f) {
				serviceProblem(w, r, f.Status, f.Code, http.StatusText(f.Status), f.Detail)
			} else {
				unexpected(w, r)
			}
			return
		}
		reply(w, 200, result)
	})
}
func basketPage(w http.ResponseWriter, r *http.Request, s basket.Service) {
	var v violations
	read := func(name string, def int) int {
		for k, a := range r.URL.Query() {
			if strings.EqualFold(name, k) {
				n, e := strconv.ParseInt(a[0], 10, 32)
				if e != nil {
					return 0
				}
				return int(n)
			}
		}
		return def
	}
	page, size := read("pageNumber", 1), read("pageSize", 20)
	if page < 1 {
		v.add("PageNumber", "Page number must be greater than 0.")
	}
	if size < 1 || size > 100 {
		v.add("PageSize", "Page size must be between 1 and 100.")
	}
	if v.reject(w, r) {
		return
	}
	items, total, e := s.Store.BasketPage(r.Context(), page, size)
	if e != nil {
		unexpected(w, r)
		return
	}
	reply(w, 200, map[string]any{"items": items, "totalCount": total, "pageNumber": page, "pageSize": size})
}
func basketRules(q basket.Command) violations {
	var v violations
	switch q.Operation {
	case "add", "update":
		key := q.ItemID
		if q.Operation == "update" {
			key = q.LineID
		}
		for _, f := range basket.ValidateAddItem(q.User, key, q.Quantity.Decimal) {
			if f == "ItemId" {
				v.add(f, "'Item Id' must not be empty.")
			} else {
				v.add(f, "'Quantity' must be greater than or equal to '0'.")
			}
		}
	case "remove":
		if q.LineID == uuid.Nil {
			v.add("ItemId", "Item ID is required.")
		}
	case "setaddress":
		if q.AddressID == uuid.Nil {
			v.add("AddressId", "Address ID is required.")
		}
	case "applycoupon":
		if strings.TrimSpace(q.CouponCode) == "" {
			v.add("CouponCode", "Coupon code is required.")
		}
		if length(q.CouponCode) > 50 {
			v.add("CouponCode", "Coupon code cannot exceed 50 characters.")
		}
	case "setdeliverymethod", "setpaymentmethod", "checkout":
		checkout := q.Operation == "checkout"
		if checkout && q.Phone == "" {
			v.add("PhoneNumber", "Phone number is required.")
		}
		if !checkout && q.Operation != "setpaymentmethod" && (q.DeliveryMethod < 1 || q.DeliveryMethod > 2) {
			v.add("DeliveryMethod", "Invalid delivery method.")
		}
		if !checkout && q.Operation != "setdeliverymethod" && (q.PaymentMethod < 1 || q.PaymentMethod > 2) {
			v.add("PaymentMethod", "Payment method must be a valid value.")
		}
		if checkout {

			check := func(label, raw string) {
				field := label + "Url"
				if strings.TrimSpace(raw) == "" {
					v.add(field, label+" URL is required.")
				}
				if length(raw) > 2000 {
					v.add(field, label+" URL cannot exceed 2000 characters.")
				}
				if u, e := url.Parse(raw); e != nil || !u.IsAbs() {
					v.add(field, label+" URL must be a valid absolute URL.")
				}
			}
			check("Return", q.ReturnURL)
			check("Callback", q.CallbackURL)
		}
	}
	return v
}
