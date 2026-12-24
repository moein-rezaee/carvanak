package web

import (
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"mime"
	"net/http"
	"slices"
	"strconv"
	"strings"

	"carvanak/internal/identity"
	"carvanak/internal/order"
	"github.com/google/uuid"
)

// WithOrders keeps the personal and service policies independent of basket scopes.
func WithOrders(next http.Handler, s order.Service, sessions identity.Store, verify CustomerVerifier, auth *BasketJWT) http.Handler {
	owner := ownerSession(sessions)
	return catalogRecovery(func(w http.ResponseWriter, r *http.Request) {
		path := strings.TrimSuffix(strings.TrimPrefix(r.URL.Path, "/v1/api/"), "/")
		lower := strings.ToLower(path)
		me := lower == "me/orders" || strings.HasPrefix(lower, "me/orders/")
		if !strings.HasPrefix(r.URL.Path, "/v1/api/") || !me && lower != "order" && !strings.HasPrefix(lower, "order/") {
			next.ServeHTTP(w, r)
			return
		}
		w.Header().Set("Cache-Control", "no-store")
		if catalogCORS(w, r) {
			return
		}
		base := "Order"
		if me {
			base = "Me/Orders"
		}
		tail := strings.TrimPrefix(path[len(base):], "/")
		id, op, _ := strings.Cut(tail, "/")
		op = strings.ToLower(op)
		allowed := "POST"
		switch {
		case me && tail == "":
			allowed = "GET, POST"
			op = "page"
		case me && op == "":
			allowed = "GET"
			op = "read"
		case me:
			w.WriteHeader(404)
			return
		case tail == "":
			op = "create"
		case op == "close" || op == "unclose":
		case op == "status":
			allowed = "PUT"
		case op != "":
			w.WriteHeader(404)
			return
		default:
			switch strings.ToLower(id) {
			case "paged":
				op = "page"
				allowed = "GET"
			case "batch", "wallettopups", "closebatch", "unclosebatch":
				op = strings.ToLower(id)
			default:
				allowed = "DELETE, GET, PUT"
				op = map[string]string{"GET": "read", "PUT": "update", "DELETE": "delete"}[r.Method]
			}
		}
		if !slices.Contains(strings.Split(allowed, ", "), r.Method) {
			w.Header().Set("Allow", allowed)
			w.WriteHeader(405)
			return
		}
		if me && r.Method == "POST" {
			op = "create"
		}
		var p CustomerIdentity
		if auth != nil {
			var challenge string
			p, challenge = auth.authenticate(r)
			if challenge != "" {
				w.Header().Set("WWW-Authenticate", challenge)
				w.WriteHeader(401)
				return
			}
		} else {
			var ok bool
			if verify != nil {
				p, ok = verify(r)
			}
			if !ok && !me && sessions != nil {
				if a, yes := owner(r); yes {
					if r.Method != "GET" && r.Header.Get("X-Carvanak") != "1" {
						w.WriteHeader(403)
						return
					}
					p.Role = a.Role
					ok = true
				}
			}
			if !ok {
				w.Header().Set("WWW-Authenticate", "Bearer")
				w.WriteHeader(401)
				return
			}
		}
		access := slices.Contains(p.Scopes, "order.write") || r.Method == "GET" && slices.Contains(p.Scopes, "orders.read") || op == "status" && slices.Contains(p.Scopes, "orders.status")
		if me {
			access = slices.Contains(p.Scopes, "order.self")
		}
		if p.Role != "SuperAdmin" && !access {
			w.WriteHeader(403)
			return
		}
		ctx := r.Context()
		fail := func(e error) {
			var f *order.Fault
			if errors.As(e, &f) {
				serviceProblem(w, r, f.Status, f.Code, f.Detail, f.Detail)
			} else {
				unexpected(w, r)
			}
		}
		var customer string
		if me {
			var err error
			customer, _, err = s.Customers.BasketProfile(ctx, p.VerifiedPhone)
			if err != nil {
				fail(err)
				return
			}
			if customer == "" && op == "read" {
				problem(w, nil)
				return
			}
		}
		created := func(key string, e error) {
			if e != nil {
				fail(e)
				return
			}
			w.Header().Set("Location", "/v1/api/"+base+"/"+key)
			reply(w, 201, map[string]string{"id": key})
		}
		var err error
		switch op {
		case "read":
			o, e := s.Store.FindOrder(ctx, id)
			if e != nil {
				fail(e)
				return
			}
			if o == nil || me && !strings.EqualFold(o.CustomerID, customer) {
				problem(w, nil)
				return
			}
			reply(w, 200, o)
			return
		case "page":
			f, ok := orderFilter(w, r)
			if !ok {
				return
			}
			if me {
				f.Customer = customer
				if customer == "" {
					reply(w, 200, order.Page{Items: []order.Order{}, Page: f.Page, Size: f.Size})
					return
				}
			}
			page, e := s.Store.ListOrders(ctx, f)
			if e != nil {
				fail(e)
				return
			}
			reply(w, 200, page)
			return
		case "create":
			var q order.Request
			if !orderBody(w, r, &q) {
				return
			}
			if me {
				if customer == "" {
					w.Header().Set("Content-Type", "application/problem+json")
					w.WriteHeader(404)
					json.NewEncoder(w).Encode(map[string]any{"status": 404, "title": "مشتری یافت نشد", "detail": "مشتری مرتبط با این حساب کاربری پیدا نشد."})
					return
				}
				q.CustomerID = customer
				q.Notes = nil
				q.Description = nil
			}
			created(s.Create(ctx, q, p.VerifiedPhone))
			return
		case "wallettopups":
			var q order.TopUp
			if !orderBody(w, r, &q) {
				return
			}
			created(s.Wallet(ctx, q))
			return
		case "batch", "delete":
			msg := "Creating orders in batch is not implemented yet."
			if op == "delete" {
				msg = "Deleting orders is not implemented for the current provider."
			}
			serviceProblem(w, r, 501, "feature_not_implemented", msg, msg)
			return
		case "status":
			var q struct{ Status int }
			if !orderBody(w, r, &q) {
				return
			}
			err = s.Update(ctx, id, order.Patch{Status: &q.Status})
		case "update":
			var q order.Patch
			if !orderBody(w, r, &q) {
				return
			}
			err = s.Update(ctx, id, q)
		case "close", "unclose":
			err = s.Close(ctx, []string{id}, op == "close")
		case "closebatch", "unclosebatch":
			var q struct{ IDs []uuid.UUID }
			if !orderBody(w, r, &q) {
				return
			}
			ids := make([]string, len(q.IDs))
			for i, v := range q.IDs {
				ids[i] = v.String()
			}
			err = s.Close(ctx, ids, op == "closebatch")
		}
		if err != nil {
			fail(err)
			return
		}
		w.WriteHeader(204)
	})
}
func orderBody(w http.ResponseWriter, r *http.Request, out any) bool {
	media, _, e := mime.ParseMediaType(r.Header.Get("Content-Type"))
	if e != nil || media != "application/json" && media != "text/json" && !(strings.HasPrefix(media, "application/") && strings.HasSuffix(media, "+json")) {
		w.WriteHeader(415)
		return false
	}
	d := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20))
	var raw json.RawMessage
	fields := map[string][]string{}
	if err := d.Decode(&raw); errors.Is(err, io.EOF) || string(raw) == "null" {
		fields[""] = []string{"A non-empty request body is required."}
	} else if err != nil || d.Decode(new(any)) != io.EOF {
		fields["$"] = []string{"The input was not valid."}
	} else if !orderTypes(w, r, raw, out) {
		return false
	} else if json.Unmarshal(raw, out) != nil {
		fields["$"] = []string{"The input was not valid."}
	}
	if len(fields) > 0 {
		requireField(fields, "request")
		customerBinding(w, r, fields)
		return false
	}
	return true
}
func orderFilter(w http.ResponseWriter, r *http.Request) (order.Filter, bool) {
	f := order.Filter{Page: 1, Size: 20}
	fields := map[string][]string{}
	for name, values := range r.URL.Query() {
		v := values[0]
		key := strings.ToLower(name)
		if key == "customerid" {
			f.Customer = v
			continue
		}
		if key == "fresh" {
			if !strings.EqualFold(v, "true") && !strings.EqualFold(v, "false") {
				fields[name] = []string{"The value '" + v + "' is not valid."}
			}
			continue
		}
		if key != "status" && key != "pagenumber" && key != "pagesize" {
			continue
		}
		if key == "status" && v == "" {
			continue
		}
		n, e := strconv.ParseInt(strings.TrimSpace(v), 10, 32)
		if key == "status" && e != nil {
			for i, x := range []string{"Draft", "Pending", "Confirmed", "PaymentFailed", "Cancelled"} {
				if strings.EqualFold(x, v) {
					n = int64(i + 1)
					e = nil
				}
			}
		}
		if e != nil || key == "status" && (n < 1 || n > 5) {
			fields[name] = []string{"The value '" + v + "' is not valid."}
			continue
		}
		x := int(n)
		switch key {
		case "status":
			f.Status = &x
		case "pagenumber":
			f.Page = x
		case "pagesize":
			f.Size = x
		}
	}
	if len(fields) > 0 {
		customerBinding(w, r, fields)
		return f, false
	}
	if f.Page < 1 || f.Size < 0 {
		unexpected(w, r)
		return f, false
	}
	return f, true
}

// MVC reports the JSON path and UTF-8 byte position, including array indexes.
func orderTypes(w http.ResponseWriter, r *http.Request, raw []byte, out any) bool {
	d := json.NewDecoder(bytes.NewReader(raw))
	d.UseNumber()
	if x, _ := d.Token(); x != json.Delim('{') {
		return true
	}
	_, create := out.(*order.Request)
	_, wallet := out.(*order.TopUp)
	_, patch := out.(*order.Patch)
	batch := strings.HasSuffix(strings.ToLower(strings.TrimSuffix(r.URL.Path, "/")), "batch")
	fields := map[string][]string{}
	convert := func(path, typ string) bool {
		fields[path] = []string{"The JSON value could not be converted to " + typ + ". Path: " + path + " | " + position(raw[:d.InputOffset()])}
		requireField(fields, "request")
		customerBinding(w, r, fields)
		return false
	}
	for d.More() {
		key, _ := d.Token()
		name := key.(string)
		k := strings.ToLower(name)
		path := "$." + name
		if batch && k == "ids" {
			token, _ := d.Token()
			if token == nil {
				requireField(fields, "Ids")
				continue
			}
			if token != json.Delim('[') {
				return convert(path, "System.Collections.Generic.IReadOnlyCollection\x601[System.Guid]")
			}
			for i := 0; d.More(); i++ {
				var val json.RawMessage
				d.Decode(&val)
				var id uuid.UUID
				if len(val) != 38 || json.Unmarshal(val, &id) != nil {
					return convert(fmt.Sprintf("%s[%d]", path, i), "System.Guid")
				}
			}
			d.Token()
			continue
		}
		var v json.RawMessage
		d.Decode(&v)
		null := string(v) == "null"
		switch {
		case create && k == "items" && null:
			requireField(fields, "Items")
		case create && k == "basketid" && !null, wallet && k == "topupintentid":
			var id uuid.UUID
			if len(v) != 38 || json.Unmarshal(v, &id) != nil {
				if create {
					return convert(path, "System.Nullable\x601[System.Guid]")
				}
				return convert(path, "System.Guid")
			}
		case (create || patch) && k == "totalamount" && !(patch && null), wallet && k == "amount":
			var n order.Amount
			if json.Unmarshal(v, &n) != nil {
				return convert(path, "System.Decimal")
			}
		case !create && !wallet && k == "status" && !(patch && null):
			var n int32
			if null || json.Unmarshal(v, &n) != nil {
				return convert(path, "OrderService.Domain.Entities.OrderStatus")
			}
		}
	}
	if len(fields) > 0 {
		customerBinding(w, r, fields)
		return false
	}
	return true
}
