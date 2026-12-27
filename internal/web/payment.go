package web

import (
	"crypto/subtle"
	"errors"
	"net/http"
	"net/url"
	"slices"
	"strconv"
	"strings"
	"time"

	"carvanak/internal/identity"
	"carvanak/internal/payment"
	"github.com/google/uuid"
)

func shopperPayment(p payment.Payment) payment.Payment {
	return payment.Payment{ID: p.ID, Invoice: p.Invoice, Order: p.Order, Amount: p.Amount, Status: p.Status, Receipt: p.Receipt, Tracking: p.Tracking, Created: p.Created, Updated: p.Updated, Provider: p.Provider}
}

type PaymentAPI struct {
	shopperView            bool
	Origins                []string
	Service                *payment.Service
	JWT                    *BasketJWT
	IranSecret, ReceiptURL string
}

func (a PaymentAPI) Wrap(next http.Handler, sessions identity.Store, verify CustomerVerifier) http.Handler {
	owner := ownerSession(sessions)
	return catalogRecovery(func(w http.ResponseWriter, r *http.Request) {
		path := strings.ToLower(strings.TrimSuffix(r.URL.Path, "/"))
		const root = "/v1/api/payment"
		const mine = "/v1/api/me/payments"
		me := path == mine || strings.HasPrefix(path, mine+"/")
		iran := path == "/callback/irantarakonesh"
		if !iran && !me && path != root && !strings.HasPrefix(path, root+"/") {
			next.ServeHTTP(w, r)
			return
		}
		w.Header().Set("Cache-Control", "no-store")
		if a.cors(w, r) {
			return
		}
		op := strings.TrimPrefix(strings.TrimPrefix(path, root), "/")
		if me {
			op = strings.TrimPrefix(strings.TrimPrefix(path, mine), "/")
			if op == "" {
				op = "paged"
			}
		} else if iran {
			op = "iran"
		}
		if op == "iran" && !iran || me && op == "paged" && path != mine {
			w.WriteHeader(404)
			return
		}
		method, scope := "POST", "payment.self"
		var id uuid.UUID
		switch op {
		case "", "wallettopups", "callback/sep", "iran":
		case "verify":
			scope = "payment.verify"
		case "refund":
			scope = "payment.write"
		case "paged":
			method = "GET"
			scope = "payment.read"
		default:
			var err error
			id, err = uuid.Parse(op)
			if err != nil {
				if !strings.Contains(op, "/") && r.Method != "GET" {
					w.Header().Set("Allow", "GET")
					w.WriteHeader(405)
					return
				}
				w.WriteHeader(404)
				return
			}
			op = "get"
			method = "GET"
			scope = "payment.read"
		}
		if me {
			if op != "get" && !(op == "paged" && path == mine) {
				w.WriteHeader(404)
				return
			}
			scope = "payment.self"
		}
		if r.Method != method {
			w.Header().Set("Allow", method)
			w.WriteHeader(405)
			return
		}
		if iran {
			a.iran(w, r)
			return
		}
		if op == "callback/sep" {
			a.sep(w, r)
			return
		}
		var p CustomerIdentity
		if a.JWT != nil {
			var challenge string
			p, challenge = a.JWT.parseIdentity(r, paymentPolicyJWT)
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
			if !ok && scope != "payment.self" && sessions != nil {
				if principal, yes := owner(r); yes {
					if method != "GET" && r.Header.Get("X-Carvanak") != "1" {
						w.WriteHeader(403)
						return
					}
					p.Role = principal.Role
					ok = true
				}
			}
			if !ok {
				w.Header().Set("WWW-Authenticate", "Bearer")
				w.WriteHeader(401)
				return
			}
		}
		admin := p.Role == "SuperAdmin"
		has := func(k string) bool { return slices.Contains(p.Scopes, k) }
		if !admin && p.Role != "operator" && !has(scope) && !(scope == "payment.verify" && (has("payment.self") || has("payment.write"))) && !(scope == "payment.read" && has("payment.write")) {
			w.WriteHeader(403)
			return
		}
		missingSubject := strings.TrimSpace(p.Subject) == ""
		if me && missingSubject {
			paymentUnauthorized(w)
			return
		}
		ctx := r.Context()
		s := a.Service
		respond := func(v any, e error) {
			if e == nil {
				reply(w, 200, v)
				return
			}
			var f *payment.Fault
			if errors.As(e, &f) {
				serviceProblem(w, r, f.Status, f.Code, f.Detail, f.Detail)
			} else {
				unexpected(w, r)
			}
		}
		switch op {
		case "", "wallettopups":
			var q payment.Start
			wallet := op == "wallettopups"
			if wallet {
				q.Provider = payment.Sep
			}
			if !contractBody(w, r, &q, paymentTypes) {
				return
			}
			if wallet && !s.WalletEnabled {
				reply(w, 404, map[string]string{"message": "Wallet top-up is not available for this deployment"})
				return
			}
			if missingSubject {
				paymentUnauthorized(w)
				return
			}
			respond(s.Start(ctx, p.Subject, p.VerifiedPhone, q, wallet))
		case "verify":
			var q struct {
				PaymentID                       uuid.UUID
				ReferenceNumber, RefNum, ResNum string
			}
			if !contractBody(w, r, &q, paymentTypes) {
				return
			}
			if q.PaymentID == uuid.Nil {
				q.PaymentID, _ = uuid.Parse(q.ResNum)
			}
			if strings.TrimSpace(q.ReferenceNumber) == "" {
				q.ReferenceNumber = q.RefNum
			}
			if !admin && missingSubject {
				respond(nil, payment.Missing(q.PaymentID))
				return
			}
			user := p.Subject
			if admin {
				user = ""
			}
			respond(s.Verify(ctx, q.PaymentID, user, q.ReferenceNumber, 0))
		case "refund":
			var q struct{ PaymentID uuid.UUID }
			if !contractBody(w, r, &q, paymentTypes) {
				return
			}
			respond(nil, s.Refund(ctx, q.PaymentID))
		case "get":
			record, e := s.Store.FindPayment(ctx, id)
			if e != nil {
				unexpected(w, r)
				return
			}
			if record == nil || me && record.User != p.Subject {
				problem(w, nil)
				return
			}
			if !publicOwners(w, r, sessions, &record.User) {
				return
			}
			if a.shopperView {
				record.Payment = shopperPayment(record.Payment)
			}
			reply(w, 200, record.Payment)
		case "paged":
			f, ok := paymentFilter(w, r)
			if !ok {
				return
			}
			if me {
				f.User = p.Subject
			}
			if !me && sessions != nil && f.User != "" {
				if phoneSubject.MatchString(f.User) {
					bad(w, "InvalidUserID")
					return
				}
				key, err := sessions.UserSubject(ctx, f.User)
				if err != nil {
					unexpected(w, r)
					return
				}
				f.User = key
			}
			page, err := s.Store.Payments(ctx, f)
			if err == nil {
				owners := make([]*string, len(page.Items))
				for j := range page.Items {
					owners[j] = &page.Items[j].User
				}
				if !publicOwners(w, r, sessions, owners...) {
					return
				}
			}
			if a.shopperView {
				for i, p := range page.Items {
					page.Items[i] = shopperPayment(p)
				}
			}
			respond(page, err)
		}
	})
}
func paymentFilter(w http.ResponseWriter, r *http.Request) (payment.Filter, bool) {
	f := payment.Filter{Page: 1, Size: 20}
	fields := map[string][]string{}
	for key, vals := range r.URL.Query() {
		v := vals[0]
		k := strings.ToLower(key)
		if canonical, ok := map[string]string{"pagenumber": "pageNumber", "pagesize": "pageSize", "status": "status", "provider": "provider", "fromdate": "fromDate", "todate": "toDate"}[k]; ok {
			key = canonical
		}
		switch k {
		case "purpose":
			switch v {
			case "wallet":
				f.Purpose = payment.Wallet
			case "checkout":
				f.Purpose = payment.Checkout
			case "":
			default:
				bad(w, "InvalidPurpose")
				return f, false
			}
		case "userid":
			f.User = v
		case "invoiceid":
			f.Invoice = v
		case "fromdate", "todate":
			if v == "" {
				continue
			}
			t, e := time.Parse(time.RFC3339, v)
			if e != nil {
				t, e = time.Parse("2006-01-02", v)
			}
			if e != nil {
				fields[key] = []string{"The value '" + v + "' is not valid."}
			} else if k == "fromdate" {
				f.From = &t
			} else {
				f.To = &t
			}
		case "provider", "status", "pagenumber", "pagesize":
			n, e := strconv.ParseInt(strings.TrimSpace(v), 10, 32)
			var names []string
			if k == "provider" {
				names = []string{"Sep", "IranTarakonesh"}
			} else if k == "status" {
				names = []string{"Created", "PendingVerification", "Succeeded", "Failed", "Cancelled", "Expired"}
			}
			if len(names) > 0 {
				if v == "" {
					continue
				}
				for i, name := range names {
					if strings.EqualFold(name, v) {
						n = int64(i + 1)
						e = nil
					}
				}
			}
			if v == "" || e == nil && len(names) > 0 && (n < 1 || n > int64(len(names))) {
				fields[key] = []string{"The value '" + v + "' is invalid."}
				continue
			}
			if e != nil {
				fields[key] = []string{"The value '" + v + "' is not valid."}
				continue
			}
			switch k {
			case "provider":
				f.Provider = int(n)
			case "status":
				f.Status = int(n)
			case "pagenumber":
				f.Page = int(n)
			case "pagesize":
				f.Size = int(n)
			}
		}
	}
	if len(fields) > 0 {
		customerBinding(w, r, fields)
		return f, false
	}
	return f, true
}
func (a PaymentAPI) iran(w http.ResponseWriter, r *http.Request) {
	var q struct {
		RefNum string
		Status nullableBankInt
		Amount *nullableBankInt
	}
	if !contractBody(w, r, &q, paymentTypes) {
		return
	}
	if a.IranSecret == "" || len(r.Header.Values("Authorization")) != 1 || subtle.ConstantTimeCompare([]byte(r.Header.Get("Authorization")), []byte("Bearer "+a.IranSecret)) != 1 {
		paymentUnauthorized(w)
		return
	}
	ref := q.RefNum
	ack := func(msg string) { reply(w, 200, map[string]any{"status": 200, "message": msg}) }
	if strings.TrimSpace(ref) == "" {
		ack("Missing refNum, ignored")
		return
	}
	s := a.Service
	ctx := r.Context()
	p, e := s.Store.PaymentByToken(ctx, payment.IranTarakonesh, ref)
	if e != nil {
		unexpected(w, r)
		return
	}
	if p == nil {
		ack("Unknown refNum, ignored")
		return
	}
	if q.Amount != nil && int64(*q.Amount) != p.Amount.IntPart() {
		bad(w, "AmountMismatch")
		return
	}
	switch q.Status {
	case 200:
		_, e = s.Verify(ctx, p.ID, "", ref, payment.IranTarakonesh)
	case 402:
		e = s.FailCallback(ctx, p.ID, payment.IranTarakonesh, "Cancelled")
	}
	if e != nil {
		w.WriteHeader(503)
		return
	}
	ack("Received")
}
func (a PaymentAPI) sep(w http.ResponseWriter, r *http.Request) {
	r.Body = http.MaxBytesReader(w, r.Body, 1<<20)
	if strings.HasPrefix(r.Header.Get("Content-Type"), "multipart/form-data") {
		if r.ParseMultipartForm(1<<20) != nil {
			bad(w, "InvalidBody")
			return
		}
	} else if r.ParseForm() != nil {
		bad(w, "InvalidBody")
		return
	}
	read := func(name string) string {
		for k, v := range r.PostForm {
			if strings.EqualFold(k, name) {
				return v[0]
			}
		}
		return ""
	}
	fields := map[string][]string{}
	for _, name := range []string{"Amount", "Wage"} {
		v := read(name)
		if strings.TrimSpace(v) != "" {
			if _, err := strconv.ParseInt(strings.TrimSpace(v), 10, 64); err != nil {
				fields[name] = []string{"The value '" + v + "' is not valid for " + name + "."}
			}
		}
	}
	if len(fields) > 0 {
		customerBinding(w, r, fields)
		return
	}
	id, e := uuid.Parse(read("ResNum"))
	if e != nil {
		reply(w, 400, map[string]string{"message": "Invalid payment reference"})
		return
	}
	state, ref := read("State"), read("RefNum")
	status := "failed"
	if !strings.EqualFold(state, "OK") || strings.TrimSpace(ref) == "" {
		if e = a.Service.FailCallback(r.Context(), id, payment.Sep, state); e != nil {
			w.WriteHeader(503)
			return
		}
	} else if v, e := a.Service.Verify(r.Context(), id, "", ref, payment.Sep); e == nil && v.Status == payment.Succeeded {
		status = "succeeded"
	}
	u, e := url.Parse(a.ReceiptURL)
	if e != nil || u.Host == "" || u.Scheme != "https" && u.Scheme != "http" {
		reply(w, 400, map[string]string{"message": "Payment receipt URL is not configured"})
		return
	}
	q := u.Query()
	q.Set("paymentId", id.String())
	q.Set("status", status)
	u.RawQuery = q.Encode()
	w.Header().Set("Location", u.String())
	w.WriteHeader(303)
}
