package web

import (
	"carvanak/internal/identity"
	"carvanak/internal/invoice"
	"errors"
	"net/http"
	"net/url"
	"slices"
	"strconv"
	"strings"
	"time"
)

func WithInvoices(next http.Handler, s invoice.Service, sessions identity.Store, verify CustomerVerifier, auth *BasketJWT) http.Handler {
	owner := ownerSession(sessions)
	return catalogRecovery(func(w http.ResponseWriter, r *http.Request) {
		path := strings.TrimSuffix(r.URL.Path, "/")
		lower := strings.ToLower(path)
		const mine = "/v1/api/me/invoices"
		base := "/v1/api/invoice"
		me := lower == mine || strings.HasPrefix(lower, mine+"/")
		if me {
			base = mine
		}
		receipt := lower == "/v1/api/receipt" || strings.HasPrefix(lower, "/v1/api/receipt/")
		pos := strings.HasPrefix(lower, "/v1/api/pospaymentwebhook/")
		if receipt {
			base = "/v1/api/receipt"
		} else if pos {
			base = "/v1/api/pospaymentwebhook"
		}
		if lower != base && !strings.HasPrefix(lower, base+"/") {
			next.ServeHTTP(w, r)
			return
		}
		w.Header().Set("Cache-Control", "no-store")
		if catalogCORS(w, r) {
			return
		}
		id := strings.TrimPrefix(path[len(base):], "/")
		op := strings.ToLower(id)
		read := r.Method == "GET"
		callback := pos && strings.HasPrefix(op, "callback/") && len(id) > len("callback/") && !strings.Contains(id[len("callback/"):], "/")
		byQuotation := receipt && strings.HasPrefix(op, "byquotation/") && len(id) > len("byquotation/") && !strings.Contains(id[len("byquotation/"):], "/")
		if pos && !callback && op != "confirm" || receipt && !byQuotation && op != "" && op != "basedoninvoice" || !pos && !receipt && strings.Contains(id, "/") {
			w.WriteHeader(404)
			return
		}
		writeRoute := !me && (pos || receipt && !byQuotation || id == "" || op == "batch" || op == "basedonorder" || op == "basedonquotation")
		canRead := byQuotation || !receipt && !pos && (me || id != "")
		if !(read && canRead || r.Method == "POST" && writeRoute) {
			allow := "GET"
			if writeRoute {
				allow = "POST"
				if canRead {
					allow = "GET, POST"
				}
			}
			w.Header().Set("Allow", allow)
			w.WriteHeader(405)
			return
		}
		var p CustomerIdentity
		var ok bool
		challenge := "Bearer"
		if callback {
			ok = true
		} else if auth != nil {
			p, challenge = auth.authenticateFor(r, true)
			ok = challenge == ""
		} else {
			if verify != nil {
				p, ok = verify(r)
			}
			if !ok && !me && sessions != nil {
				if a, yes := owner(r); yes {
					if !read && r.Header.Get("X-Carvanak") != "1" {
						w.WriteHeader(403)
						return
					}
					p.Role = a.Role
					ok = true
				}
			}
		}
		if !ok {
			w.Header().Set("WWW-Authenticate", challenge)
			w.WriteHeader(401)
			return
		}
		has := func(k string) bool { return slices.Contains(p.Scopes, k) }
		allowed := has("invoice.write") || read && has("invoices.read") || !read && (has("invoices.create") || has("sepidar.invoices.write"))
		if me {
			allowed = has("invoice.self")
		}
		if pos {
			allowed = callback || p.POSConfirmation
		} else if p.Role == "SuperAdmin" {
			allowed = true
		}
		if !allowed {
			w.WriteHeader(403)
			return
		}
		ctx := r.Context()
		fail := func(e error) {
			var f *invoice.Fault
			if !errors.As(e, &f) {
				unexpected(w, r)
				return
			}
			title := f.Detail
			if f.Code == "validation_error" {
				title = "Validation failed."
			}
			serviceProblem(w, r, f.Status, f.Code, title, f.Detail)
		}
		if receipt {
			if byQuotation {
				v, e := s.Store.ReceiptForQuotation(ctx, id[len("byquotation/"):])
				if e != nil {
					fail(e)
				} else if v == "" {
					problem(w, nil)
				} else {
					reply(w, 200, map[string]string{"id": v})
				}
				return
			}
			var q invoice.Receipt
			if !invoiceBody(w, r, &q) {
				return
			}
			v, e := s.Receipt(ctx, q, op == "basedoninvoice")
			if e != nil {
				fail(e)
				return
			}
			reply(w, 201, map[string]string{"id": v})
			return
		}
		if pos {
			q := invoice.POS{IsSuccessful: !callback}
			if !invoiceBody(w, r, &q) {
				return
			}
			token := ""
			if callback {
				token = id[len("callback/"):]
			} else {
				if strings.TrimSpace(q.RequestID) == "" || strings.TrimSpace(q.InvoiceID) == "" {
					reply(w, 400, map[string]string{"error": "RequestId and InvoiceId are required."})
					return
				}
			}
			v, e := s.Confirm(ctx, q, token)
			if e != nil {
				var f *invoice.Fault
				if !callback && errors.As(e, &f) && f.Code == "PosTransactionReferenceRequired" {
					reply(w, 400, map[string]string{"error": "TransactionReference is required."})
					return
				}
				fail(e)
				return
			}
			if v == "" {
				w.WriteHeader(202)
			} else {
				reply(w, 201, map[string]string{"id": v})
			}
			return
		}
		if read {
			analysis := me && op == "purchaseanalysis"
			page := me && (id == "" || analysis) || !me && op == "paged"
			var f invoice.Filter
			var months int
			if page {
				f, months, ok = invoiceFilter(w, r, me, analysis)
				if !ok {
					return
				}
			}
			if me {
				customer, e := s.CustomerID(ctx, p.VerifiedPhone)
				if e != nil {
					fail(e)
					return
				}
				if strings.TrimSpace(customer) == "" {
					if page {
						reply(w, 200, invoice.Page[invoice.Document]{Items: []invoice.Document{}, Page: f.Page, Size: f.Size})
					} else {
						problem(w, nil)
					}
					return
				}
				f.Customer = customer
			}
			if page {
				var issues violations
				if f.Page < 1 {
					msg := "Page number must be greater than 0."
					if analysis {
						msg = "شماره صفحه باید بزرگتر یا مساوی ۱ باشد"
					}
					issues.add("PageNumber", msg)
				}
				if f.Size < 1 || f.Size > 100 {
					msg := "Page size must be between 1 and 100."
					if analysis {
						msg = "اندازه صفحه باید بین ۱ تا ۱۰۰ باشد"
					}
					issues.add("PageSize", msg)
				}
				if issues.reject(w, r) {
					return
				}
				if analysis {
					reply(w, 200, s.Analysis(ctx, f, months, time.Now()))
					return
				}
				v, e := s.Store.ListInvoices(ctx, f)
				if e != nil {
					fail(e)
					return
				}
				reply(w, 200, v)
				return
			}
			d, e := s.Store.FindInvoice(ctx, id)
			if e != nil {
				fail(e)
				return
			}
			if d == nil || me && !strings.EqualFold(d.Customer, f.Customer) {
				problem(w, nil)
				return
			}
			reply(w, 200, d)
			return
		}
		var result invoice.Document
		switch op {
		case "basedonorder", "basedonquotation":
			var q struct{ OrderID, QuotationID string }
			if !invoiceBody(w, r, &q) {
				return
			}
			quotation := op == "basedonquotation"
			source := q.OrderID
			if quotation {
				source = q.QuotationID
			}
			v, e := s.FromOrder(ctx, source, quotation)
			if e != nil {
				fail(e)
				return
			}
			if !quotation {
				w.WriteHeader(501)
				return
			}
			result = v
		case "batch":
			var q struct{ Invoices []invoice.Document }
			if !invoiceBody(w, r, &q) {
				return
			}
			rows, e := s.Create(ctx, q.Invoices, true)
			if e != nil {
				fail(e)
				return
			}
			reply(w, 201, rows)
			return
		default:
			var q invoice.Document
			if !invoiceBody(w, r, &q) {
				return
			}
			rows, e := s.Create(ctx, []invoice.Document{q}, false)
			if e != nil {
				fail(e)
				return
			}
			result = rows[0]
		}
		w.Header().Set("Location", "/v1/api/Invoice/"+url.PathEscape(result.ID))
		reply(w, 201, map[string]string{"id": result.ID})
	})
}
func invoiceBody(w http.ResponseWriter, r *http.Request, v any) bool {
	return contractBody(w, r, v, invoiceTypes)
}
func invoiceFilter(w http.ResponseWriter, r *http.Request, me, analysis bool) (invoice.Filter, int, bool) {
	f := invoice.Filter{Page: 1, Size: 20}
	months := 1
	fields := map[string][]string{}
	for key, vs := range r.URL.Query() {
		v := vs[0]
		k := strings.ToLower(key)
		invalid := func(field string) { fields[field] = []string{"The value '" + v + "' is not valid."} }
		switch k {
		case "pagenumber", "pagesize":
			n, e := strconv.ParseInt(strings.TrimSpace(v), 10, 32)
			if k == "pagenumber" {
				if e != nil {
					invalid("pageNumber")
				}
				f.Page = int(n)
			} else {
				if e != nil {
					invalid("pageSize")
				}
				f.Size = int(n)
			}
		case "timeframe":
			if analysis {
				switch strings.ToLower(v) {
				case "1", "onemonth":
					months = 1
				case "3", "threemonths":
					months = 3
				case "6", "sixmonths":
					months = 6
				default:
					invalid("timeframe")
				}
			}
		case "customerid":
			if !me {
				f.Customer = v
			}
		case "orderid":
			if !analysis {
				f.Order = v
			}
		case "ispaid", "fresh":
			if analysis || k == "fresh" && !me || k == "ispaid" && v == "" {
				continue
			}
			b := strings.EqualFold(v, "true")
			if !b && !strings.EqualFold(v, "false") {
				if k == "fresh" {
					invalid("fresh")
				} else {
					invalid("isPaid")
				}
			} else if k == "ispaid" {
				f.Paid = &b
			}
		case "fromdate", "todate":
			if analysis || v == "" {
				continue
			}
			t, e := time.Parse(time.RFC3339, v)
			if e != nil {
				t, e = time.Parse("2006-01-02", v)
			}
			if k == "fromdate" {
				if e != nil {
					invalid("fromDate")
				}
				f.From = &t
			} else {
				if e != nil {
					invalid("toDate")
				}
				f.To = &t
			}
		}
	}
	if len(fields) != 0 {
		customerBinding(w, r, fields)
		return f, months, false
	}
	return f, months, true
}
