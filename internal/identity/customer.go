package identity

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"regexp"
	"time"
)

type CustomerSessions interface {
	SaveCustomerSession(context.Context, [32]byte, string, int64) error
	CustomerPhone(context.Context, [32]byte, int64) (string, error)
}

// IssueVerified is for a trusted issuer after independent phone verification.
func IssueVerified(ctx context.Context, s CustomerSessions, phone string) (string, error) {
	if !regexp.MustCompile(`^\+?[0-9۰-۹٠-٩]{6,15}$`).MatchString(phone) {
		return "", Invalid
	}
	token := rand.Text()
	if e := s.SaveCustomerSession(ctx, sha256.Sum256([]byte(token)), phone, time.Now().Add(time.Hour).Unix()); e != nil {
		return "", e
	}
	return token, nil
}
