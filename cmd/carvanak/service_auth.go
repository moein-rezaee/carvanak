package main

import (
	"crypto/rsa"
	"encoding/json"
	"errors"
	"os"
	"strings"
	"time"

	jose "github.com/go-jose/go-jose/v4"
	"github.com/golang-jwt/jwt/v5"
	"github.com/google/uuid"
)

// Each installation pins its issuers and public JWKS files. A mounted file
// is re-read on each request so rotation never needs a process restart.
type trust struct{ Issuer, JWKS string }
type accessClaims struct {
	jwt.RegisteredClaims
	Tenant  string `json:"tenant_id"`
	Client  string `json:"client_id"`
	Scope   string `json:"scope"`
	Request string `json:"request_hash,omitempty"`
}

var rejected = errors.New("invalid service credential")

func (t trust) keys() (jose.JSONWebKeySet, error) {
	var set jose.JSONWebKeySet
	data, err := os.ReadFile(t.JWKS)
	if err != nil || !httpsURL(t.Issuer) || json.Unmarshal(data, &set) != nil || len(set.Keys) == 0 {
		return set, rejected
	}
	seen := map[string]bool{}
	for _, j := range set.Keys {
		k, ok := j.Key.(*rsa.PublicKey)
		if !ok || !j.Valid() || k.N.BitLen() < 2048 || j.KeyID == "" || seen[j.KeyID] || j.Use != "" && j.Use != "sig" || j.Algorithm != "" && j.Algorithm != "RS256" {
			return set, rejected
		}
		seen[j.KeyID] = true
	}
	return set, nil
}
func (t trust) verify(raw, audience, tenant, client string) (accessClaims, error) {
	var c accessClaims
	if len(raw) > 16384 || tenant == "" || client == "" || audience == "" {
		return c, rejected
	}
	_, err := jwt.ParseWithClaims(raw, &c, func(token *jwt.Token) (any, error) {
		id, _ := token.Header["kid"].(string)
		typ, _ := token.Header["typ"].(string)
		if id == "" || !strings.EqualFold(typ, "at+jwt") || token.Header["crit"] != nil {
			return nil, rejected
		}
		set, e := t.keys()
		if e != nil {
			return nil, rejected
		}
		keys := set.Key(id)
		if len(keys) != 1 {
			return nil, rejected
		}
		return keys[0].Key, nil
	}, jwt.WithValidMethods([]string{"RS256"}), jwt.WithIssuer(t.Issuer), jwt.WithAudience(audience), jwt.WithExpirationRequired(), jwt.WithIssuedAt(), jwt.WithStrictDecoding())
	if err != nil || len(c.Audience) != 1 || c.Tenant != tenant || c.Client != client || c.IssuedAt == nil || c.Subject == "" || c.ID == "" || c.Scope == "" || !c.ExpiresAt.After(c.IssuedAt.Time) || c.ExpiresAt.Sub(c.IssuedAt.Time) > 5*time.Minute {
		return accessClaims{}, rejected
	}
	return c, nil
}

type delegation struct {
	key                 *rsa.PrivateKey
	kid, issuer, tenant string
}

func (s delegation) issue(aud, op, hash string) (string, error) {
	now := time.Now()
	claims := accessClaims{RegisteredClaims: jwt.RegisteredClaims{Issuer: s.issuer, Subject: "owner", Audience: jwt.ClaimStrings{aud}, ID: uuid.NewString(), IssuedAt: jwt.NewNumericDate(now), ExpiresAt: jwt.NewNumericDate(now.Add(30 * time.Second))}, Tenant: s.tenant, Client: "panel", Scope: op, Request: hash}
	token := jwt.NewWithClaims(jwt.SigningMethodRS256, claims)
	token.Header["kid"] = s.kid
	token.Header["typ"] = "at+jwt"
	return token.SignedString(s.key)
}
func (t trust) signing(path, kid, tenant string) (delegation, error) {
	raw, e := os.ReadFile(path)
	if e != nil {
		return delegation{}, e
	}
	key, e := jwt.ParseRSAPrivateKeyFromPEM(raw)
	set, err := t.keys()
	keys := set.Key(kid)
	if e != nil || err != nil || len(keys) != 1 || !key.PublicKey.Equal(keys[0].Key) {
		return delegation{}, rejected
	}
	return delegation{key, kid, t.Issuer, tenant}, nil
}
