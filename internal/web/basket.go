package web

import (
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"slices"
	"strconv"
	"strings"
	"sync"
	"time"

	"carvanak/internal/basket"
	"carvanak/internal/identity"
	"github.com/google/uuid"
)

func basketHTTP(s basket.Service, verify CustomerVerifier, owner catalogAuthenticator, next http.HandlerFunc, auth *BasketJWT, users ...identity.PublicUsers) http.HandlerFunc {
	var directory identity.PublicUsers
	if len(users) > 0 {
		directory = users[0]
	}
	var locks sync.Map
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
				w.Header().Set("Allow", "GET")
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
			case "quotecoupon":
				if s.Coupons == nil {
					w.WriteHeader(404)
					return
				}
				if method == "POST" {
					q.Operation = op
				}
			case "setaddress", "setpaymentmethod", "setdeliverymethod", "applycoupon", "merge", "checkout":
				if method == "POST" {
					if op == "applycoupon" && !Enabled("discount") {
						w.WriteHeader(404)
						return
					}
					q.Operation = op
				} else if method == "DELETE" && op == "applycoupon" && (s.Coupons != nil || !Enabled("discount")) {
					q.Operation = "removecoupon"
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
				allow := "POST"
				if op == "applycoupon" && (s.Coupons != nil || !Enabled("discount")) {
					allow = "DELETE, POST"
				} else if op == "" {
					allow = "DELETE, GET"
				} else if strings.HasPrefix(op, "items/") {
					allow = "DELETE, PUT"
				}
				w.Header().Set("Allow", allow)
				w.WriteHeader(405)
				return
			}
		}
		var p CustomerIdentity
		var ok bool
		if auth != nil {
			var challenge string
			p, challenge = auth.authenticate(r)
			if challenge != "" {
				w.Header().Set("WWW-Authenticate", challenge)
				w.WriteHeader(401)
				return
			}
			ok = true
		} else if verify != nil {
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
				basketPage(w, r, s, directory)
				return
			}
			c, e := s.Store.BasketByID(r.Context(), q.LineID.String())
			if e != nil {
				unexpected(w, r)
				return
			}
			if c == nil {
				problem(w, nil)
				return
			}
			if !publicOwners(w, r, directory, &c.User) {
				return
			}
			reply(w, 200, c)
			return
		}
		q.User = p.Subject
		q.Phone = p.VerifiedPhone
		if (method == "POST" || method == "PUT") && !bindBasket(w, r, &q) {
			return
		}
		if !Enabled("referral") && strings.TrimSpace(q.ReferralCode) != "" {
			w.WriteHeader(400)
			return
		}
		if strings.TrimSpace(q.User) == "" {
			w.Header().Set("Content-Type", "application/problem+json")
			w.WriteHeader(401)
			json.NewEncoder(w).Encode(map[string]any{"type": "https://tools.ietf.org/html/rfc9110#section-15.5.2", "status": 401, "title": "Unauthorized", "traceId": uuid.NewString()})
			return
		}
		release, ok := lockBasket(r.Context(), &locks, q.User)
		if !ok {
			msg := "یک عملیات دیگر روی سبد خرید در حال انجام است. لطفاً چند لحظه بعد دوباره تلاش کنید."
			serviceProblem(w, r, 409, "BasketMutationInProgress", msg, msg)
			return
		}
		defer release()
		result, e := s.Execute(r.Context(), q)
		if errors.Is(e, basket.Conflict) && q.Operation != "checkout" && q.Operation != "add" {
			msg := "یک عملیات همزمان روی سبد خرید رخ داد. لطفاً دوباره تلاش کنید."
			serviceProblem(w, r, 409, "BasketMutationInProgress", msg, msg)
			return
		}
		if e != nil {
			var f *basket.Fault
			if errors.As(e, &f) {
				serviceProblem(w, r, f.Status, f.Code, f.Detail, f.Detail)
			} else {
				unexpected(w, r)
			}
			return
		}
		if cart, ok := result.(*basket.Cart); ok && !publicOwners(w, r, directory, &cart.User) {
			return
		}
		reply(w, 200, result)
	})
}
func basketPage(w http.ResponseWriter, r *http.Request, s basket.Service, directory identity.PublicUsers) {
	fields := map[string][]string{}
	read := func(name string, def int) int {
		for k, a := range r.URL.Query() {
			if strings.EqualFold(name, k) {
				n, e := strconv.ParseInt(strings.TrimSpace(a[0]), 10, 32)
				if e != nil {
					fields[name] = []string{"The value '" + a[0] + "' is not valid."}
					return 0
				}
				return int(n)
			}
		}
		return def
	}
	page, size := read("pageNumber", 1), read("pageSize", 20)
	if len(fields) > 0 {
		customerBinding(w, r, fields)
		return
	}
	if size < 0 || (page-1)*size < 0 {
		unexpected(w, r)
		return
	}
	items, total, e := s.Store.BasketPage(r.Context(), page, size)
	if e != nil {
		unexpected(w, r)
		return
	}
	owners := make([]*string, len(items))
	for j := range items {
		owners[j] = &items[j].User
	}
	if !publicOwners(w, r, directory, owners...) {
		return
	}
	reply(w, 200, map[string]any{"items": items, "totalCount": total, "pageNumber": page, "pageSize": size})
}

// Waiters compete again after release. Delete the entry before waking them
// so an idle user retains no process-local state.
func lockBasket(ctx context.Context, locks *sync.Map, user string) (func(), bool) {
	wait, cancel := context.WithTimeout(ctx, 8*time.Second)
	defer cancel()
	done := make(chan struct{})
	for wait.Err() == nil {
		current, busy := locks.LoadOrStore(user, done)
		if !busy {
			return func() { locks.Delete(user); close(done) }, true
		}
		select {
		case <-current.(chan struct{}):
		case <-wait.Done():
		}
	}
	return nil, false
}
