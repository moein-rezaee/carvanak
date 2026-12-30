package main

import (
	"bytes"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/users"
	"carvanak/internal/web"
	"context"
	"crypto/sha256"
	"crypto/tls"
	"crypto/x509"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"strings"
	"time"

	"golang.org/x/oauth2"
	"golang.org/x/oauth2/clientcredentials"
)

type runtimeConfig struct {
	Login                            *loginConfig
	Certificate, TLSKey, TrustBundle string
	Remote                           *remoteConfig
}
type remoteConfig struct {
	Tenant, UsersURL, IAMURL, TokenURL, ClientID, ClientSubject, SecretEnv, SigningKey, Kid string
	Panel, Machine                                                                          trust
}

func readRuntime(path string) (runtimeConfig, error) {
	var c runtimeConfig
	if path == "" {
		return c, nil
	}
	f, e := os.Open(path)
	if e != nil {
		return c, e
	}
	defer f.Close()
	dec := json.NewDecoder(f)
	dec.DisallowUnknownFields()
	if dec.Decode(&c) != nil || dec.Decode(new(any)) != io.EOF || c.Certificate == "" || c.TLSKey == "" || c.Remote == nil && c.Login == nil {
		return c, errors.New("invalid authentication config or missing HTTPS key pair")
	}
	return c, nil
}
func trustedClient() *http.Client {
	return &http.Client{Timeout: 8 * time.Second, CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
}

func (c runtimeConfig) httpClient() (*http.Client, error) {
	client := trustedClient()
	if c.TrustBundle != "" {
		data, err := os.ReadFile(c.TrustBundle)
		if err != nil {
			return nil, err
		}
		roots := x509.NewCertPool()
		if !roots.AppendCertsFromPEM(data) {
			return nil, errors.New("invalid trust bundle")
		}
		transport := http.DefaultTransport.(*http.Transport).Clone()
		transport.TLSClientConfig = &tls.Config{RootCAs: roots, MinVersion: tls.VersionTLS12}
		client.Transport = transport
	}
	return client, nil
}

var errIAMUnavailable = errors.New("IAM unavailable")

const iamPrefix = web.IAMPrefix
const grantHeader = "Carvanak-Delegation"

var iamScope = web.IAMScope("users")

func (c remoteConfig) validate() error {
	if _, e := c.Panel.keys(); e != nil {
		return e
	}
	if c.Tenant == "" || c.ClientID == "" || c.ClientSubject == "" || c.ClientSubject == "owner" || !httpsURL(c.UsersURL) || !httpsURL(c.IAMURL) || !httpsURL(c.TokenURL) || c.Panel.Issuer == c.Machine.Issuer {
		return rejected
	}
	for _, s := range []string{c.UsersURL, c.IAMURL} {
		u, _ := url.Parse(s)
		if u.Path != "" {
			return rejected
		}
	}
	if c.UsersURL == c.IAMURL {
		return rejected
	}
	_, e := c.Machine.keys()
	return e
}

func readPayload(r *http.Request) ([]byte, string, error) {
	b, e := io.ReadAll(io.LimitReader(r.Body, 180001))
	if e != nil || len(b) > 180000 {
		return nil, "", errors.New("invalid body")
	}
	r.Body = io.NopCloser(bytes.NewReader(b))
	h := sha256.New()
	method := r.Method
	if method == "HEAD" {
		method = "GET"
	}
	fmt.Fprintf(h, "%s\n%s\n", method, r.URL.RequestURI())
	h.Write(b)
	return b, fmt.Sprintf("%x", h.Sum(nil)), nil
}
func bearer(r *http.Request) string {
	scheme, value, _ := strings.Cut(r.Header.Get("Authorization"), " ")
	if len(r.Header.Values("Authorization")) != 1 || !strings.EqualFold(scheme, "Bearer") {
		return ""
	}
	return value
}
func send(client *http.Client, r *http.Request, origin string, b []byte, token, grant string) (*http.Response, error) {
	out, e := http.NewRequestWithContext(r.Context(), r.Method, origin+r.URL.RequestURI(), bytes.NewReader(b))
	if e != nil {
		return nil, e
	}
	if r.Method == "HEAD" {
		out.Method = "GET"
	}
	if lang := r.Header.Get("Accept-Language"); lang != "" {
		out.Header.Set("Accept-Language", lang)
	}
	out.Header.Set("Authorization", "Bearer "+token)
	out.Header.Set(grantHeader, grant)
	out.Header.Set("Content-Type", "application/json")
	return client.Do(out)
}
func relay(w http.ResponseWriter, r *http.Request, res *http.Response, e error) {
	if e != nil {
		web.ModuleProblem(w, r, 503)
		return
	}
	defer res.Body.Close()
	if res.StatusCode >= 300 && res.StatusCode < 400 {
		web.ModuleProblem(w, r, 503)
		return
	}
	w.Header().Set("Cache-Control", "private, no-store")
	if lang := res.Header.Get("Content-Language"); lang != "" {
		w.Header().Set("Content-Language", lang)
		w.Header().Add("Vary", "Accept-Language")
	}
	if typ := res.Header.Get("Content-Type"); typ != "" {
		w.Header().Set("Content-Type", typ)
	}
	w.WriteHeader(res.StatusCode)
	io.Copy(w, res.Body)
}

// The panel has already checked the live owner session, origin and write header.
// No request-supplied identity headers, cookies or credentials cross this boundary.
func (c remoteConfig) forward(key string, s delegation, client *http.Client) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// The remote signer represents only the owner. Never upgrade a staff session.
		if web.StaffActor(r) != "owner" {
			web.ModuleProblem(w, r, 403)
			return
		}
		b, hash, e := readPayload(r)
		if e != nil {
			web.ModuleProblem(w, r, 400)
			return
		}
		token, e := s.issue(c.UsersURL, key, hash)
		if e != nil {
			web.ModuleProblem(w, r, 500)
			return
		}
		grant, e := s.issue(c.IAMURL, key, hash)
		if e != nil {
			web.ModuleProblem(w, r, 500)
			return
		}
		res, e := send(client, r, c.UsersURL, b, token, grant)
		if e == nil && (res.StatusCode == 401 || res.StatusCode == 403) {
			res.Body.Close()
			web.ModuleProblem(w, r, 503)
			return
		}
		relay(w, r, res, e)
	})
}

func (c remoteConfig) guard(key, permission string, iam bool, next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		deny := func() { web.ServiceProblem(w, r, 401) }
		if r.TLS == nil || len(r.Header.Values("Cookie")) != 0 || len(r.Header.Values(grantHeader)) != 1 {
			deny()
			return
		}
		raw, aud := bearer(r), c.UsersURL
		if iam {
			machine, e := c.Machine.verify(raw, c.IAMURL, c.Tenant, c.ClientID)
			if e != nil || machine.Subject != c.ClientSubject {
				deny()
				return
			}
			if machine.Scope != iamScope {
				web.ServiceProblem(w, r, 403)
				return
			}
			raw, aud = r.Header.Get(grantHeader), c.IAMURL
		}
		actor, e := c.Panel.verify(raw, aud, c.Tenant, "panel")
		if e != nil || actor.ExpiresAt.Sub(actor.IssuedAt.Time) > 30*time.Second {
			deny()
			return
		}
		if permission != "owner" || actor.Subject != "owner" || actor.Scope != key {
			web.ServiceProblem(w, r, 403)
			return
		}
		_, hash, e := readPayload(r)
		if e != nil || actor.Request != hash {
			web.ServiceProblem(w, r, 403)
			return
		}
		w.Header().Set("Cache-Control", "private, no-store")
		next.ServeHTTP(w, r)
	})
}

type iamCall struct {
	client               *http.Client
	origin, token, grant string
	request              *http.Request
	body                 []byte
}

func (a iamCall) do() (*http.Response, error) {
	return send(a.client, a.request, a.origin+iamPrefix, a.body, a.token, a.grant)
}

// IAM re-parses the original signed query, so the data service cannot be
// asked to read another member or broaden the query under the same grant.
func (a iamCall) ListMembers(ctx context.Context, _ users.Query) (users.Page, error) {
	var result users.Page
	a.request = a.request.WithContext(ctx)
	res, e := a.do()
	if e != nil {
		return result, errIAMUnavailable
	}
	defer res.Body.Close()
	if res.StatusCode != 200 {
		return result, errIAMUnavailable
	}
	e = json.NewDecoder(res.Body).Decode(&result)
	return result, e
}
func (c remoteConfig) service(client *http.Client, secret string) (http.Handler, error) {
	if e := c.validate(); e != nil {
		return nil, e
	}
	if secret == "" || c.SigningKey != "" {
		return nil, errors.New("service needs client credentials and must not hold panel signing keys")
	}
	credentials := clientcredentials.Config{ClientID: c.ClientID, ClientSecret: secret, TokenURL: c.TokenURL, Scopes: []string{iamScope}, AuthStyle: oauth2.AuthStyleInHeader, EndpointParams: url.Values{"resource": {c.IAMURL}}}
	mux := http.NewServeMux()
	web.MountService(mux, "users", func(key, permission string) http.Handler {
		return c.guard(key, permission, false, http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			ctx := context.WithValue(r.Context(), oauth2.HTTPClient, client)
			tok, e := credentials.Token(ctx)
			if e != nil || !strings.EqualFold(tok.Type(), "Bearer") {
				web.ModuleProblem(w, r, 503)
				return
			}
			b, _, e := readPayload(r)
			if e != nil {
				web.ModuleProblem(w, r, 400)
				return
			}
			call := iamCall{client, c.IAMURL, tok.AccessToken, r.Header.Get(grantHeader), r, b}
			if r.Method == "GET" || r.Method == "HEAD" {
				directoryHandler(call).ServeHTTP(w, r)
				return
			}
			execute := func(w http.ResponseWriter, r *http.Request) { res, e := call.do(); relay(w, r, res, e) }
			parseAction(nil, actionName(key), execute).ServeHTTP(w, r)
		}))
	})
	return mux, nil
}
func actionName(key string) string {
	return strings.TrimSuffix(strings.TrimPrefix(key, "users."), "-panel-member")
}
func (c remoteConfig) connect(m *http.ServeMux, db sqlite.DB, adapters map[string]http.Handler, client *http.Client) error {
	if e := c.validate(); e != nil {
		return e
	}
	signer, e := c.Panel.signing(c.SigningKey, c.Kid, c.Tenant)
	if e != nil {
		return e
	}
	private := http.NewServeMux()
	web.MountService(private, "users", func(key, permission string) http.Handler {
		original := adapters[key]
		if permission != "owner" || original == nil {
			adapters[key] = http.NotFoundHandler()
			return http.NotFoundHandler()
		}
		adapters[key] = c.forward(key, signer, client)
		if key == "users.list-members" || key == "users.panel-member-details" || key == "users.assignable-roles" {
			original = directoryView(db, true)
		}
		return c.guard(key, permission, true, original)
	})
	m.Handle(iamPrefix+"/", http.StripPrefix(iamPrefix, private))
	return nil
}
