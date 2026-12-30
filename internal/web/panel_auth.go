package web

import (
	"carvanak/internal/identity"
	"context"
	"errors"
	"net/http"
	"strings"
)

// PasswordLogin is exclusively a local credential exchange for a CMS session.
type PasswordLogin interface {
	Login(context.Context, string, string) (string, error)
}

type Installer interface {
	SetupAndLogin(context.Context, identity.Shop, string, string) (string, error)
}

type LocalLogin interface {
	PasswordLogin
	Installer
}

// ExternalSubject is a verified identity, never an authorization decision.
type ExternalSubject struct{ Issuer, Subject string }

// RedirectLogin owns the browser-bound, single-use transaction and protocol
// validation. Begin must redirect only to its configured authorization server.
// Verify must consume the transaction before returning a verified subject.
type RedirectLogin interface {
	Begin(http.ResponseWriter, *http.Request)
	Verify(*http.Request) (ExternalSubject, error)
}

// ExternalSessions is bound to the installation by the composition root.
// It must check the explicit link and active membership before issuing a
// new opaque local session. Never use an upstream token as a CMS cookie.
type ExternalSessions interface {
	OpenPanelSession(context.Context, ExternalSubject) (string, error)
}

// PanelAuth is selected once, before the shop and team routes are mounted.
type PanelAuth struct {
	store     identity.Store
	local     PasswordLogin
	installer Installer
	redirect  RedirectLogin
	sessions  ExternalSessions
	issuer    string
}

func LocalPanelAuth(store identity.Store, service LocalLogin) PanelAuth {
	return PanelAuth{store: store, local: service, installer: service}
}

// WithPasswordLogin replaces only credential exchange, never bootstrap or
// redirect authentication. An invalid replacement cannot enable fallback.
func (a PanelAuth) WithPasswordLogin(login PasswordLogin) (PanelAuth, error) {
	if a.local == nil || login == nil || a.redirect != nil {
		return PanelAuth{}, errors.New("invalid password provider")
	}
	a.local = login
	return a, nil
}

// ExternalPanelAuth requires a provisioned installation. No password fallback.
func ExternalPanelAuth(store identity.Store, issuer string, provider RedirectLogin, sessions ExternalSessions) (PanelAuth, error) {
	if store == nil || strings.TrimSpace(issuer) == "" || provider == nil || sessions == nil {
		return PanelAuth{}, errors.New("incomplete external panel authentication")
	}
	return PanelAuth{store: store, redirect: provider, sessions: sessions, issuer: issuer}, nil
}

func (a PanelAuth) callback(w http.ResponseWriter, r *http.Request, secure bool) {
	w.Header().Set("Referrer-Policy", "no-referrer")
	if closer, ok := a.redirect.(interface{ ClearTransaction(http.ResponseWriter) }); ok {
		closer.ClearTransaction(w)
	}
	subject, err := a.redirect.Verify(r)
	if err != nil || subject.Issuer != a.issuer || strings.TrimSpace(subject.Subject) == "" {
		w.WriteHeader(http.StatusUnauthorized)
		return
	}
	token, err := a.sessions.OpenPanelSession(r.Context(), subject)
	if err != nil || token == "" {
		w.WriteHeader(http.StatusForbidden)
		return
	}
	panelCookie(w, r, secure, token, 43200)
	http.Redirect(w, r, "/admin", http.StatusSeeOther)
}

func panelCookie(w http.ResponseWriter, r *http.Request, secure bool, value string, age int) {
	http.SetCookie(w, &http.Cookie{Name: "carvanak", Value: value, Path: "/", HttpOnly: true, Secure: secure || r.TLS != nil, SameSite: http.SameSiteStrictMode, MaxAge: age})
}
