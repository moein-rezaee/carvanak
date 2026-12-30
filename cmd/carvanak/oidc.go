package main

import (
	"carvanak/internal/identity"
	"carvanak/internal/web"
	"context"
	"crypto/rand"
	"crypto/sha256"
	"encoding/json"
	"errors"
	"fmt"
	"github.com/coreos/go-oidc/v3/oidc"
	"golang.org/x/oauth2"
	"net/http"
	"net/url"
	"strings"
	"time"
)

type loginConfig struct {
	Issuer, ClientID, SecretEnv, Callback string
	Links                                 map[string]string
}
type providerLogin struct {
	config   oauth2.Config
	verifier *oidc.IDTokenVerifier
	client   *http.Client
}

// The protocol adapter needs no SQL access. StartLinkedStaff checks active
// membership and issues the session in a single storage operation.
type linkedSessions interface {
	PutSession(context.Context, [32]byte, int64) error
	StartLinkedStaff(context.Context, string, [32]byte, int64) error
}
type loginStore interface {
	identity.Store
	linkedSessions
}
type linkedAccounts struct {
	db             linkedSessions
	issuer, prefix string
	links          map[string]string
}

func httpsURL(raw string) bool {
	u, e := url.Parse(raw)
	return e == nil && u.Scheme == "https" && u.Hostname() != "" && u.User == nil && u.Fragment == "" && u.RawQuery == ""
}
func externalLogin(ctx context.Context, db loginStore, c loginConfig, secret string, client *http.Client) (web.PanelAuth, error) {
	if !httpsURL(c.Issuer) || !httpsURL(c.Callback) || !strings.HasSuffix(c.Callback, "/admin/auth/callback") || c.ClientID == "" || secret == "" || len(c.Links) == 0 {
		return web.PanelAuth{}, errors.New("invalid OIDC configuration")
	}
	p, e := oidc.NewProvider(oidc.ClientContext(ctx, client), c.Issuer)
	if e != nil {
		return web.PanelAuth{}, errors.New("OIDC discovery failed")
	}
	var meta struct {
		Keys string `json:"jwks_uri"`
	}
	if p.Claims(&meta) != nil || !httpsURL(meta.Keys) || !httpsURL(p.Endpoint().AuthURL) || !httpsURL(p.Endpoint().TokenURL) {
		return web.PanelAuth{}, errors.New("OIDC requires HTTPS endpoints")
	}
	l := &providerLogin{config: oauth2.Config{ClientID: c.ClientID, ClientSecret: secret, Endpoint: p.Endpoint(), RedirectURL: c.Callback, Scopes: []string{oidc.ScopeOpenID}}, verifier: p.Verifier(&oidc.Config{ClientID: c.ClientID}), client: client}
	return web.ExternalPanelAuth(db, c.Issuer, l, linkedAccounts{db, c.Issuer, loginPrefix(&c), c.Links})
}

const transactionCookie = "__Host-carvanak-login"

func (p *providerLogin) Begin(w http.ResponseWriter, r *http.Request) {
	state, nonce, verifier := rand.Text(), rand.Text(), oauth2.GenerateVerifier()
	http.SetCookie(w, &http.Cookie{Name: transactionCookie, Value: strings.Join([]string{state, nonce, verifier}, "."), MaxAge: 300, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteLaxMode})
	w.Header().Set("Cache-Control", "no-store")
	http.Redirect(w, r, p.config.AuthCodeURL(state, oidc.Nonce(nonce), oauth2.S256ChallengeOption(verifier)), 303)
}
func (p *providerLogin) Verify(r *http.Request) (web.ExternalSubject, error) {
	invalid := errors.New("invalid OIDC transaction")
	c, e := r.Cookie(transactionCookie)
	if e != nil {
		return web.ExternalSubject{}, invalid
	}
	parts := strings.Split(c.Value, ".")
	q := r.URL.Query()
	if len(parts) != 3 || parts[0] == "" || parts[1] == "" || parts[2] == "" || len(q["state"]) != 1 || q.Get("state") != parts[0] || q.Get("code") == "" || len(q["code"]) != 1 || q.Has("error") {
		return web.ExternalSubject{}, invalid
	}
	ctx := oidc.ClientContext(r.Context(), p.client)
	token, e := p.config.Exchange(ctx, q.Get("code"), oauth2.VerifierOption(parts[2]))
	if e != nil {
		return web.ExternalSubject{}, invalid
	}
	raw, _ := token.Extra("id_token").(string)
	id, e := p.verifier.Verify(ctx, raw)
	if e != nil || id.Nonce != parts[1] || id.Subject == "" || len(id.Audience) != 1 {
		return web.ExternalSubject{}, invalid
	}
	return web.ExternalSubject{Issuer: id.Issuer, Subject: id.Subject}, nil
}
func (s linkedAccounts) OpenPanelSession(ctx context.Context, subject web.ExternalSubject) (string, error) {
	id := s.links[subject.Subject]
	if subject.Issuer != s.issuer || id == "" || subject.Subject == "" {
		return "", errors.New("unlinked account")
	}
	token := s.prefix + rand.Text()
	key := sha256.Sum256([]byte(token))
	exp := time.Now().Add(12 * time.Hour).Unix()
	if id == "owner" {
		return token, s.db.PutSession(ctx, key, exp)
	}
	return token, s.db.StartLinkedStaff(ctx, id, key, exp)
}
func (*providerLogin) ClearTransaction(w http.ResponseWriter) {
	http.SetCookie(w, &http.Cookie{Name: transactionCookie, Path: "/", MaxAge: -1, Secure: true, HttpOnly: true, SameSite: http.SameSiteLaxMode})
}

// A session minted for another provider or mapping must never survive a
// configuration switch. The prefix is part of the stored session digest.
func loginPrefix(c *loginConfig) string {
	data, _ := json.Marshal(c)
	return fmt.Sprintf("oidc-%x-", sha256.Sum256(data))
}
func isolateLogin(c *loginConfig, next http.Handler) http.Handler {
	prefix := loginPrefix(c)
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		cookies := r.CookiesNamed("carvanak")
		if len(cookies) > 0 {
			v := cookies[0].Value
			if len(cookies) > 1 || c == nil && strings.HasPrefix(v, "oidc-") || c != nil && !strings.HasPrefix(v, prefix) {
				all := r.Cookies()
				r.Header.Del("Cookie")
				for _, cookie := range all {
					if cookie.Name != "carvanak" {
						r.AddCookie(cookie)
					}
				}
			}
		}
		next.ServeHTTP(w, r)
	})
}
