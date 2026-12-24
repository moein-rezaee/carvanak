package web

import (
	"carvanak/internal/identity"
	"crypto/sha256"
	"net/http"
	"strings"
	"time"
)

// A local login only opens the eight personal actions, never geography administration.
func LocalCustomer(s identity.CustomerSessions) CustomerVerifier {
	return func(r *http.Request) (CustomerIdentity, bool) {
		scheme, token, ok := strings.Cut(r.Header.Get("Authorization"), " ")
		if !ok || !strings.EqualFold(scheme, "Bearer") || token == "" {
			return CustomerIdentity{}, false
		}
		p, e := s.CustomerPhone(r.Context(), sha256.Sum256([]byte(token)), time.Now().Unix())
		if e != nil || p == "" {
			return CustomerIdentity{}, false
		}
		principal := CustomerIdentity{VerifiedPhone: p, Subject: p, Scopes: []string{"basket.self", "order.self", "payment.self"}}
		for _, route := range customerRoutes {
			if route.Kind == "Me" {
				principal.Permissions = append(principal.Permissions, route.Permission)
			}
		}
		return principal, true
	}
}
