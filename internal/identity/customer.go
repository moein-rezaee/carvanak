package identity

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"regexp"
	"time"
)

// ShopperPrincipal belongs to one shop. Phone is a verified contact only.
type ShopperPrincipal struct{ Subject, Phone string }
type CustomerSessions interface {
	SaveCustomerSession(context.Context, [32]byte, string, int64) error
	OpenShopperSession(context.Context, [32]byte, string, [32]byte, [32]byte, int64) error
	ShopperSession(context.Context, [32]byte, int64) (ShopperPrincipal, error)
}

var verifiedNumber = regexp.MustCompile(`^\+?[0-9۰-۹٠-٩]{6,15}$`)

// IssueVerified never restores an existing identity using a phone alone.
func IssueVerified(ctx context.Context, s CustomerSessions, phone string) (string, error) {
	token, _, err := issueShopper(ctx, s, phone, "")
	return token, err
}

func issueShopper(ctx context.Context, s CustomerSessions, phone, proof string) (string, string, error) {
	if !verifiedNumber.MatchString(phone) {
		return "", "", Invalid
	}
	next := rand.Text()
	token := rand.Text()
	if err := s.OpenShopperSession(ctx, sha256.Sum256([]byte(token)), phone, sha256.Sum256([]byte(proof)), sha256.Sum256([]byte(next)), time.Now().Add(time.Hour).Unix()); err != nil {
		return "", "", err
	}
	return token, next, nil
}
