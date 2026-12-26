package web

import (
	"bytes"
	"encoding/json"
	"errors"
	"io"
	"mime"
	"net/http"
	"net/url"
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
				allowed = "DELETE, GET, PUT"
				op = map[string]string{"GET": "page", "PUT": "update", "DELETE": "delete"}[r.Method]
			case "batch", "wallettopups", "closebatch", "unclosebatch":
				allowed = "DELETE, GET, POST, PUT"
				op = map[string]string{"GET": "read", "PUT": "update", "DELETE": "delete", "POST": strings.ToLower(id)}[r.Method]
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
			p, challenge = auth.authenticateFor(r, true)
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
			scheme := "http"
			if r.TLS != nil {
				scheme = "https"
			}
			location := url.URL{Scheme: scheme, Host: r.Host, Path: "/v1/api/" + base + "/" + key}
			w.Header().Set("Location", location.String())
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
			if o == nil || o.Archived || me && !strings.EqualFold(o.CustomerID, customer) {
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
		case "batch":
			var input struct{ Orders []order.Request }
			if !body(w, r, &input) {
				return
			}
			ids, e := s.CreateBatch(ctx, input.Orders, p.VerifiedPhone)
			if e != nil {
				fail(e)
				return
			}
			reply(w, 201, map[string]any{"ids": ids})
			return
		case "delete":
			err = s.Store.ArchiveOrder(ctx, id)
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
	return contractBody(w, r, out, orderTypes)
}
func contractBody(w http.ResponseWriter, r *http.Request, out any, check func(http.ResponseWriter, *http.Request, []byte, any) bool) bool {
	media, _, e := mime.ParseMediaType(r.Header.Get("Content-Type"))
	if e != nil || media != "application/json" && media != "text/json" && !(strings.HasPrefix(media, "application/") && strings.HasSuffix(media, "+json")) {
		w.Header().Set("Content-Type", "application/problem+json")
		w.WriteHeader(415)
		json.NewEncoder(w).Encode(map[string]any{"type": "https://tools.ietf.org/html/rfc9110#section-15.5.16", "status": 415, "title": "Unsupported Media Type", "traceId": uuid.NewString()})
		return false
	}
	raw, err := io.ReadAll(http.MaxBytesReader(w, r.Body, 1<<20))
	if err != nil {
		w.WriteHeader(413)
		return false
	}
	fields := map[string][]string{}
	trimmed := bytes.TrimSpace(raw)
	if len(trimmed) == 0 || string(trimmed) == "null" {
		fields[""] = []string{"A non-empty request body is required."}
	} else if !json.Valid(raw) {
		msg := "The input was not valid."
		if err = json.Unmarshal(raw, new(json.RawMessage)); err != nil && err.Error() == "unexpected end of JSON input" && (trimmed[0] == '{' || trimmed[0] == '[') {
			msg = "Expected depth to be zero at the end of the JSON payload. There is an open JSON object or array that should be closed. Path: $ | " + position(raw)
		}
		fields["$"] = []string{msg}
	} else if !check(w, r, raw, out) {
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
		if key == "status" && e == nil && (n < 1 || n > 5) {
			fields[name] = []string{"The value '" + v + "' is invalid."}
			continue
		}
		if e != nil {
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
