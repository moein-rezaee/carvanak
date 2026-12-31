package web

import (
	"carvanak/internal/identity"
	"crypto/sha256"
	"net/http"
	"regexp"
	"strings"
	"time"
)

// A local customer login only grants personal actions.
func LocalCustomer(s identity.CustomerSessions) CustomerVerifier {
	return func(r *http.Request) (CustomerIdentity, bool) {
		scheme, token, ok := strings.Cut(r.Header.Get("Authorization"), " ")
		if !ok || !strings.EqualFold(scheme, "Bearer") || token == "" {
			return CustomerIdentity{}, false
		}
		p, e := s.ShopperSession(r.Context(), sha256.Sum256([]byte(token)), time.Now().Unix())
		if e != nil || p.Subject == "" || p.Phone == "" {
			return CustomerIdentity{}, false
		}
		principal := CustomerIdentity{VerifiedPhone: p.Phone, Subject: p.Subject, Scopes: []string{"basket.self", "order.self", "payment.self", "invoice.self"}}
		for _, route := range customerRoutes {
			if route.Kind == "Me" {
				principal.Permissions = append(principal.Permissions, route.Permission)
			}
		}
		return principal, true
	}
}

var phoneSubject = regexp.MustCompile(`^[+0-9۰-۹٠-٩]+$`)

// Project only after authorization. Never persist these DTOs or use them for ownership checks.
func publicOwners(w http.ResponseWriter, r *http.Request, d identity.PublicUsers, owners ...*string) bool {
	var keys []string
	for _, s := range owners {
		if phoneSubject.MatchString(*s) {
			keys = append(keys, *s)
		}
	}
	if len(keys) == 0 {
		return true
	}
	if d == nil {
		w.WriteHeader(503)
		return false
	}
	ids, e := d.PublicUsers(r.Context(), keys)
	if e != nil {
		unexpected(w, r)
		return false
	}
	for _, s := range owners {
		if phoneSubject.MatchString(*s) {
			id := ids[*s]
			if id == "" {
				w.WriteHeader(503)
				return false
			}
			*s = id
		}
	}
	return true
}
