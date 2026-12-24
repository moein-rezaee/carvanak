package web

import (
	"carvanak/internal/discount"
	"carvanak/internal/identity"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"strings"
)

func WithDiscounts(next http.Handler, s discount.Service, sessions identity.Store) http.Handler {
	owner := ownerSession(sessions)
	return catalogRecovery(func(w http.ResponseWriter, r *http.Request) {
		const prefix = "/v1/api/coupons"
		path := strings.ToLower(strings.TrimSuffix(r.URL.Path, "/"))
		if path != prefix && !strings.HasPrefix(path, prefix+"/") {
			next.ServeHTTP(w, r)
			return
		}
		w.Header().Set("Cache-Control", "no-store")
		if _, ok := owner(r); !ok {
			w.WriteHeader(401)
			return
		}
		if r.Method != "GET" && r.Header.Get("X-Carvanak") != "1" {
			w.WriteHeader(403)
			return
		}
		ctx := r.Context()
		code, action, _ := strings.Cut(strings.TrimPrefix(strings.TrimPrefix(path, prefix), "/"), "/")
		code = discount.Normalize(code)
		respond := func(result any, e error) {
			switch {
			case errors.Is(e, discount.Missing):
				serviceProblem(w, r, 404, "unknown_code", "Coupon not found.", "Coupon not found.")
			case errors.Is(e, discount.Conflict):
				serviceProblem(w, r, 409, "coupon_conflict", "Coupon conflict.", "Code already exists or limit is below recorded usage.")
			case e != nil:
				unexpected(w, r)
			default:
				reply(w, 200, result)
			}
		}
		if r.Method == "GET" {
			switch {
			case code == "":
				respond(s.Store.Coupons(ctx))
			case action == "redemptions":
				respond(s.Store.Redemptions(ctx, code))
			case action == "":
				c, _, _, e := s.Store.CouponUsage(ctx, code, "")
				if c == nil && e == nil {
					e = discount.Missing
				}
				respond(c, e)
			default:
				w.WriteHeader(404)
			}
			return
		}
		if action != "" {
			w.WriteHeader(404)
			return
		}
		if code == "" && r.Method != "POST" || code != "" && r.Method != "PUT" {
			if code == "" {
				w.Header().Set("Allow", "GET, POST")
			} else {
				w.Header().Set("Allow", "GET, PUT")
			}
			w.WriteHeader(405)
			return
		}
		var c discount.Coupon
		dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 16384))
		dec.DisallowUnknownFields()
		if dec.Decode(&c) != nil || dec.Decode(new(any)) != io.EOF {
			customerBinding(w, r, map[string][]string{"$": {"Invalid coupon document."}})
			return
		}
		if code != "" {
			if c.Code != "" && discount.Normalize(c.Code) != code {
				customerBinding(w, r, map[string][]string{"code": {"Coupon code cannot be changed."}})
				return
			}
			c.Code = code
		}
		if e := c.Validate(); e != nil {
			customerBinding(w, r, map[string][]string{"coupon": {e.Error()}})
			return
		}
		e := s.Store.SaveCoupon(ctx, c, code != "")
		if e == nil && code == "" {
			w.Header().Set("Location", "/v1/api/Coupons/"+c.Code)
			reply(w, 201, c)
			return
		}
		respond(c, e)
	})
}
