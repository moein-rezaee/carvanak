package web

import (
	"encoding/json"
	"errors"
	"net/http"
	"slices"
	"strings"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

// BasketJWT is opt-in. When enabled only the configured issuer can supply
// basket identities. Local cookies and sessions are not fallback credentials.
type BasketJWT struct {
	key    []byte
	parser *jwt.Parser
}

func NewBasketJWT(issuer, audience, secret string) (*BasketJWT, error) {
	if issuer == "" && audience == "" && secret == "" {
		return nil, nil
	}
	if strings.TrimSpace(issuer) == "" || strings.TrimSpace(audience) == "" || len(secret) < 32 || strings.TrimSpace(secret) == "" {
		return nil, errors.New("basket JWT requires issuer, audience and a secret of at least 32 bytes")
	}
	return &BasketJWT{[]byte(secret), jwt.NewParser(jwt.WithValidMethods([]string{"HS256", "HS384", "HS512"}), jwt.WithIssuer(issuer), jwt.WithAudience(audience), jwt.WithExpirationRequired(), jwt.WithLeeway(time.Minute))}, nil
}

type basketClaims struct {
	jwt.RegisteredClaims
	Permissions jwt.ClaimStrings `json:"permission"`
	Mobile      string           `json:"mobile"`
	PhoneNumber string           `json:"phone_number"`
	LegacyPhone string           `json:"http://schemas.xmlsoap.org/ws/2005/05/identity/claims/mobilephone"`
	Phone       string           `json:"phone"`
	Role        jwt.ClaimStrings `json:"role"`
	LegacyRoles jwt.ClaimStrings `json:"http://schemas.microsoft.com/ws/2008/06/identity/claims/role"`
	Scope       jwt.ClaimStrings `json:"scope"`
	NameID      string           `json:"http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"`
}

// JWT claim names are case-sensitive. Go struct decoding otherwise accepts
// alternate spellings of security-sensitive claims such as role and scope.
func (c *basketClaims) UnmarshalJSON(data []byte) error {
	var fields map[string]json.RawMessage
	if err := json.Unmarshal(data, &fields); err != nil {
		return err
	}
	for k := range fields {
		switch k {
		case "permission", "mobile", "phone_number", "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/mobilephone", "http://schemas.microsoft.com/ws/2008/06/identity/claims/role", "iss", "aud", "exp", "nbf", "sub", "phone", "scope", "role", "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier":
		default:
			delete(fields, k)
		}
	}
	raw, err := json.Marshal(fields)
	if err != nil {
		return err
	}
	type exact basketClaims
	return json.Unmarshal(raw, (*exact)(c))
}

func (a *BasketJWT) authenticate(r *http.Request) (CustomerIdentity, string) {
	return a.authenticateFor(r, false)
}
func (a *BasketJWT) authenticateFor(r *http.Request, orderPolicy bool) (CustomerIdentity, string) {
	return a.parseIdentity(r, orderPolicy, false)
}
func (a *BasketJWT) parseIdentity(r *http.Request, orderPolicy, paymentPolicy bool) (CustomerIdentity, string) {
	scheme, raw, _ := strings.Cut(r.Header.Get("Authorization"), " ")
	raw = strings.TrimSpace(raw)
	if !strings.EqualFold(scheme, "Bearer") || raw == "" {
		return CustomerIdentity{}, "Bearer"
	}
	var c basketClaims
	_, err := a.parser.ParseWithClaims(raw, &c, func(t *jwt.Token) (any, error) {
		if len(a.key) < t.Method.(*jwt.SigningMethodHMAC).Hash.Size() {
			return nil, jwt.ErrTokenSignatureInvalid
		}
		return a.key, nil
	})
	if err != nil {
		return CustomerIdentity{}, jwtChallenge(err, c)
	}
	if c.NotBefore != nil && c.NotBefore.After(c.ExpiresAt.Time) {
		return CustomerIdentity{}, invalidBearer
	}
	if c.Subject == "" {
		c.Subject = c.NameID
	}
	role := ""
	if len(c.Role) > 0 {
		role = c.Role[0]
	}
	// OrderService checks all role claims. BasketService checks only the first short role.
	if orderPolicy && (slices.Contains(c.Role, "SuperAdmin") || slices.Contains(c.LegacyRoles, "SuperAdmin")) {
		role = "SuperAdmin"
	}
	if paymentPolicy {
		if role != "SuperAdmin" && (slices.Contains(c.Role, "operator") || slices.Contains(c.LegacyRoles, "operator")) {
			role = "operator"
		}
		var granted []string
		for _, scope := range c.Scope {
			for _, k := range strings.Split(scope, " ") {
				granted = append(granted, strings.ToLower(k))
			}
		}
		for _, k := range c.Permissions {
			granted = append(granted, strings.ToLower(k))
		}
		c.Scope = granted
		if c.Phone == "" {
			c.Phone = c.PhoneNumber
		}
		if c.Phone == "" {
			c.Phone = c.Mobile
		}
		if c.Phone == "" {
			c.Phone = c.LegacyPhone
		}
	}
	return CustomerIdentity{Subject: c.Subject, VerifiedPhone: c.Phone, Role: role, Scopes: c.Scope}, ""
}

const invalidBearer = `Bearer error="invalid_token"`

func jwtChallenge(err error, c basketClaims) string {
	const layout = "01/02/2006 15:04:05"
	var msg string
	switch {
	case errors.Is(err, jwt.ErrTokenSignatureInvalid):
		msg = "The signature key was not found"
	case errors.Is(err, jwt.ErrTokenRequiredClaimMissing) && c.ExpiresAt == nil:
		msg = "The token has no expiration"
	case errors.Is(err, jwt.ErrTokenNotValidYet) && c.NotBefore != nil:
		msg = "The token is not valid before '" + c.NotBefore.UTC().Format(layout) + "'"
	case errors.Is(err, jwt.ErrTokenExpired) && c.ExpiresAt != nil:
		msg = "The token expired at '" + c.ExpiresAt.UTC().Format(layout) + "'"
	case errors.Is(err, jwt.ErrTokenInvalidAudience):
		msg = "The audience '" + strings.Join(c.Audience, ", ") + "' is invalid"
	case errors.Is(err, jwt.ErrTokenInvalidIssuer):
		msg = "The issuer '" + c.Issuer + "' is invalid"
	default:
		return invalidBearer
	}
	if len(msg) > 512 || strings.ContainsAny(msg, "\r\n\"\\") {
		return invalidBearer
	}
	return invalidBearer + `, error_description="` + msg + `"`
}
