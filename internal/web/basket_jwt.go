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
	key                      []byte
	parser, compatibleParser *jwt.Parser
}

func NewBasketJWT(issuer, audience, secret string) (*BasketJWT, error) {
	if issuer == "" && audience == "" && secret == "" {
		return nil, nil
	}
	if strings.TrimSpace(issuer) == "" || strings.TrimSpace(audience) == "" || len(secret) < 32 || strings.TrimSpace(secret) == "" {
		return nil, errors.New("basket JWT requires issuer, audience and a secret of at least 32 bytes")
	}
	parser := func(aud ...string) *jwt.Parser {
		return jwt.NewParser(jwt.WithValidMethods([]string{"HS256", "HS384", "HS512"}), jwt.WithIssuer(issuer), jwt.WithAudience(aud...), jwt.WithExpirationRequired(), jwt.WithLeeway(time.Minute))
	}
	alternate := audience + "/"
	if strings.HasSuffix(audience, "/") && len(audience) > 1 {
		alternate = strings.TrimSuffix(audience, "/")
	}
	return &BasketJWT{key: []byte(secret), parser: parser(audience), compatibleParser: parser(audience, alternate)}, nil
}

type basketClaims struct {
	jwt.RegisteredClaims
	Tenant      json.RawMessage  `json:"tenant"`
	DisplayName json.RawMessage  `json:"name"`
	SubjectID   json.RawMessage  `json:"id"`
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
		case "tenant", "name", "id", "permission", "mobile", "phone_number", "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/mobilephone", "http://schemas.microsoft.com/ws/2008/06/identity/claims/role", "iss", "aud", "exp", "nbf", "sub", "phone", "scope", "role", "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier":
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
	if orderPolicy {
		return a.parseIdentity(r, orderPolicyJWT)
	}
	return a.parseIdentity(r, basketPolicyJWT)
}

type jwtPolicy int

const (
	basketPolicyJWT jwtPolicy = iota
	orderPolicyJWT
	paymentPolicyJWT
	invoicePolicyJWT
	notificationPolicyJWT
	referralPolicyJWT
	tenantPolicyJWT
)

func (a *BasketJWT) parseIdentity(r *http.Request, policy jwtPolicy) (CustomerIdentity, string) {
	scheme, raw, _ := strings.Cut(r.Header.Get("Authorization"), " ")
	raw = strings.TrimSpace(raw)
	if !strings.EqualFold(scheme, "Bearer") || raw == "" {
		return CustomerIdentity{}, "Bearer"
	}
	var c basketClaims
	parser := a.parser
	compatible := policy == paymentPolicyJWT || policy == invoicePolicyJWT || policy == notificationPolicyJWT
	if compatible {
		parser = a.compatibleParser
	}
	_, err := parser.ParseWithClaims(raw, &c, func(t *jwt.Token) (any, error) {
		if len(a.key) < t.Method.(*jwt.SigningMethodHMAC).Hash.Size() {
			return nil, jwt.ErrTokenSignatureInvalid
		}
		return a.key, nil
	})
	if compatible && (err == nil || errors.Is(err, jwt.ErrTokenInvalidClaims)) {
		if c.NotBefore != nil && c.ExpiresAt != nil && c.NotBefore.After(c.ExpiresAt.Time) {
			const layout = "01/02/2006 15:04:05"
			return CustomerIdentity{}, invalidBearer + `, error_description="The token lifetime is invalid; NotBefore: '` + c.NotBefore.UTC().Format(layout) + `', Expires: '` + c.ExpiresAt.UTC().Format(layout) + `'"`
		}
		if errors.Is(err, jwt.ErrTokenRequiredClaimMissing) && c.ExpiresAt != nil {
			if len(c.Audience) == 0 {
				c.Audience = jwt.ClaimStrings{"empty"}
				err = jwt.ErrTokenInvalidAudience
			} else if c.Issuer == "" {
				err = jwt.ErrTokenInvalidIssuer
			}
		}
	}
	if err != nil {
		return CustomerIdentity{}, jwtChallenge(err, c)
	}
	if c.NotBefore != nil && c.NotBefore.After(c.ExpiresAt.Time) {
		return CustomerIdentity{}, invalidBearer
	}
	if policy == notificationPolicyJWT && c.Subject == "" {
		_ = json.Unmarshal(c.SubjectID, &c.Subject)
	}
	if c.Subject == "" {
		c.Subject = c.NameID
	}
	role := ""
	if len(c.Role) > 0 {
		role = c.Role[0]
	}
	// OrderService checks all role claims. BasketService checks only the first short role.
	if policy != basketPolicyJWT && (slices.Contains(c.Role, "SuperAdmin") || slices.Contains(c.LegacyRoles, "SuperAdmin")) {
		role = "SuperAdmin"
	}
	if policy == notificationPolicyJWT {
		if !slices.Contains(c.Role, "SuperAdmin") {
			role = ""
		}
		if c.PhoneNumber != "" {
			c.Phone = c.PhoneNumber
		} else if c.Phone == "" {
			c.Phone = c.LegacyPhone
		}
	}
	if policy == tenantPolicyJWT {
		p := CustomerIdentity{Subject: c.Subject, Permissions: c.Permissions}
		_ = json.Unmarshal(c.Tenant, &p.Tenant)
		_ = json.Unmarshal(c.DisplayName, &p.DisplayName)
		for _, scope := range c.Scope {
			p.Scopes = append(p.Scopes, strings.Fields(scope)...)
		}
		for _, candidate := range []string{"SuperAdmin", "operator", "tenant-admin", "admin"} {
			if slices.Contains(c.Role, candidate) {
				p.Role = candidate
				break
			}
		}
		return p, ""
	}
	if policy == referralPolicyJWT {
		var tenant string
		_ = json.Unmarshal(c.Tenant, &tenant)
		role = ""
		if slices.Contains(c.Role, "SuperAdmin") {
			role = "SuperAdmin"
		}
		var scopes []string
		for _, scope := range c.Scope {
			scopes = append(scopes, strings.Fields(scope)...)
		}
		c.Scope = scopes
		if c.Phone == "" {
			c.Phone = c.PhoneNumber
		}
		return CustomerIdentity{Subject: c.Subject, VerifiedPhone: c.Phone, Role: role, Scopes: c.Scope, Tenant: tenant, Permissions: c.Permissions}, ""
	}
	if policy == paymentPolicyJWT {
		// Kit grants permissions from short role claims only. The controller's
		// ownership override requires exact SuperAdmin casing.
		role = ""
		for _, v := range c.Role {
			if v == "SuperAdmin" {
				role = v
				break
			}
			if strings.EqualFold(v, "SuperAdmin") || strings.EqualFold(v, "operator") {
				role = "operator"
			}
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
