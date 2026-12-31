package web

import (
	"bytes"
	"carvanak/internal/identity"
	"context"
	"crypto/sha256"
	_ "embed"
	"encoding/json"
	"fmt"
	"image/jpeg"
	"io"
	"log"

	"net"
	"net/http"

	"strings"
	"sync"
	"time"
)

type staffKey struct{}
type workerKey struct{}

func StaffContext(r *http.Request) context.Context {
	return identity.WithStaffPrincipal(r.Context(), identity.StaffPrincipal{Actor: workerID(r), Grants: staffScopes(r)})
}

func StaffActor(r *http.Request) string { return workerID(r) }
func workerID(r *http.Request) string {
	if id, ok := r.Context().Value(workerKey{}).(string); ok {
		return id
	}
	return "owner"
}

type auditResponse struct {
	http.ResponseWriter
	status int
}

func (w *auditResponse) WriteHeader(code int) {
	if w.status == 0 {
		w.status = code
	}
	w.ResponseWriter.WriteHeader(code)
}
func (w *auditResponse) Write(b []byte) (int, error) {
	if w.status == 0 {
		w.status = 200
	}
	return w.ResponseWriter.Write(b)
}
func audit(team identity.AccessLog, w http.ResponseWriter, r *http.Request, action string, fn http.HandlerFunc) {
	out := &auditResponse{ResponseWriter: w}
	fn(out, r)
	ctx, cancel := context.WithTimeout(context.WithoutCancel(r.Context()), 2*time.Second)
	defer cancel()
	if err := team.RecordAccess(ctx, identity.Event{Actor: workerID(r), Operation: action, Status: out.status}); err != nil {
		log.Print("cannot record administration event")
	}
}
func staffScopes(r *http.Request) []string {
	v, _ := r.Context().Value(staffKey{}).([]string)
	return v
}
func staffAuthorized(r *http.Request) bool { return staffScopes(r) != nil }
func staffGrants(r *http.Request) string {
	if !staffAuthorized(r) {
		return "owner"
	}
	return strings.Join(staffScopes(r), " ")
}
func visibleModules(r *http.Request) []module {
	if !staffAuthorized(r) {
		return currentRegistry(r).modules
	}
	var out []module
	for _, m := range currentRegistry(r).modules {
		if granted(staffScopes(r), m.ID, false) {
			if m.Contribution != nil {
				pages := []adminPage{}
				for _, p := range m.Admin {
					if p.Permission != "owner" && granted(staffScopes(r), m.ID, p.Permission == m.ID+".write") {
						pages = append(pages, p)
					}
				}
				m.Admin = pages
			}
			out = append(out, m)
		}
	}
	return out
}
func granted(scopes []string, id string, write bool) bool {
	return Enabled(id) && identity.Allows(scopes, id, write)
}

// Registration never accepts an actor, role, permissions or activation flag.
func signupHandler(store identity.Store, team identity.Registration) http.Handler {
	var mu sync.Mutex
	attempts := map[string]int{}
	reset := time.Now().Add(time.Minute)
	return http.NewCrossOriginProtection().Handler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-store")
		if r.Header.Get("X-Carvanak") != "1" || !strings.HasPrefix(r.Header.Get("Content-Type"), "application/json") {
			w.WriteHeader(403)
			return
		}
		shop, err := store.Shop(r.Context())
		if err != nil || shop.Name == "" {
			w.WriteHeader(503)
			return
		}
		host, _, _ := net.SplitHostPort(r.RemoteAddr)
		mu.Lock()
		if time.Now().After(reset) {
			clear(attempts)
			reset = time.Now().Add(time.Minute)
		}
		if attempts[host] >= 15 || len(attempts) >= 4096 {
			mu.Unlock()
			w.WriteHeader(429)
			return
		}
		attempts[host]++
		mu.Unlock()
		var in struct{ FirstName, LastName, Phone, Email, Password, ConfirmPassword string }
		dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 4096))
		dec.DisallowUnknownFields()
		if dec.Decode(&in) != nil || dec.Decode(new(any)) != io.EOF {
			w.WriteHeader(400)
			return
		}
		err = identity.CreateAccount(r.Context(), team, in.FirstName, in.LastName, in.Phone, in.Email, in.Password, in.ConfirmPassword)
		if err == identity.Invalid {
			w.WriteHeader(400)
			return
		}
		if err != nil {
			w.WriteHeader(503)
			return
		}
		w.WriteHeader(204)
	}))
}

func teamRoutes(m *http.ServeMux, store identity.Store, team identity.Team, local bool) {
	if registered.panelV1 && local {
		m.Handle("POST /admin/signup", signupHandler(store, team))
	}
	manage := func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "private, no-store")
		if staffAuthorized(r) {
			w.WriteHeader(403)
			return
		}
		if _, ok := ownerSession(store)(r); !ok {
			w.WriteHeader(401)
			return
		}
		if r.Method == "GET" {
			d, e := team.TeamDirectory(r.Context())
			if e != nil {
				w.WriteHeader(503)
				return
			}
			scopes := RolePermissions(r)
			reply(w, 200, map[string]any{"roles": d.Roles, "members": d.Members, "available": scopes, "events": d.Events})
			return
		}
		if r.Header.Get("X-Carvanak") != "1" || !strings.HasPrefix(r.Header.Get("Content-Type"), "application/json") {
			w.WriteHeader(403)
			return
		}
		var in struct {
			Role     *identity.Role
			Member   *identity.Member
			Password string
			Remove   bool
		}
		dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 16384))
		dec.DisallowUnknownFields()
		if dec.Decode(&in) != nil || dec.Decode(new(any)) != io.EOF || (in.Role == nil) == (in.Member == nil) {
			w.WriteHeader(400)
			return
		}
		var e error
		if v := in.Role; v != nil {
			e = identity.ManageRoleWithPermissions(r.Context(), team, *v, in.Remove, currentRegistry(r).has, activePermissions(r))
			if e == identity.ErrDirectoryUnavailable {
				w.WriteHeader(503)
				return
			}
		} else {
			e = identity.ManageMember(r.Context(), team, *in.Member, in.Password)
		}
		if e == identity.Invalid {
			w.WriteHeader(400)
			return
		}
		if e != nil {
			w.WriteHeader(409)
			return
		}
		w.WriteHeader(204)
	}
	m.HandleFunc("GET /admin/api/team", manage)
	m.Handle("POST /admin/api/team", http.NewCrossOriginProtection().Handler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if _, ok := ownerSession(store)(r); !ok {
			w.WriteHeader(401)
			return
		}
		audit(team, w, r, "identity.team", manage)
	})))
}

//go:embed staff-routes.json
var approvedStaffRoutes []byte

// Staff credentials are separate from owner sessions. Only a matched operation
// on an enabled module can grant the legacy handler its request-local privilege.
func TeamAccess(m *http.ServeMux, store identity.Store, team identity.Team) http.Handler {
	return LocalPanelAuth(store, identity.Service{Store: store}).TeamAccess(m, team)
}

func (a PanelAuth) TeamAccess(m *http.ServeMux, team identity.Team) http.Handler {
	return a.TeamAccessWith(m, team, identity.LocalPolicy{})
}

// TeamAccessWith uses the same installation-bound authorization path for
// password and redirect login. Never select providers from request headers.
func (a PanelAuth) TeamAccessWith(m *http.ServeMux, team identity.Team, policy identity.StaffPolicy) http.Handler {

	store := a.store
	if Enabled("ticketing") {
		m.HandleFunc("GET /admin/api/ticket-assignees", func(w http.ResponseWriter, r *http.Request) {
			w.Header().Set("Cache-Control", "private, no-store")
			if _, ok := ownerSession(store)(r); !ok {
				w.WriteHeader(401)
				return
			}
			if staffAuthorized(r) && !granted(staffScopes(r), "ticketing", true) {
				w.WriteHeader(403)
				return
			}
			candidates, ok := team.(identity.Candidates)
			if !ok {
				w.WriteHeader(503)
				return
			}
			list, err := candidates.EligibleStaff(r.Context(), "ticketing.write", "")
			if err != nil {
				w.WriteHeader(503)
				return
			}
			reply(w, 200, list)
		})
	}
	teamRoutes(m, store, team, a.local != nil)
	staffCardRoutes(m, store, team)
	rules := http.NewServeMux()
	var approved map[string][]string
	if e := json.Unmarshal(approvedStaffRoutes, &approved); e != nil {
		panic(e)
	}
	// New modules authorize their own compiled handlers. Do not let a
	// generated legacy allowlist implicitly delegate an owner-only operation.
	for _, mod := range registered.modules {
		if mod.Contribution != nil {
			delete(approved, mod.ID)
		}
	}
	for id, patterns := range approved {
		if !identity.Delegable(id) || !Enabled(id) {
			continue
		}
		for _, pattern := range patterns {
			method, _, _ := strings.Cut(pattern, " ")
			rules.HandleFunc(pattern, func(w http.ResponseWriter, r *http.Request) {
				write := method != "GET"
				allowed := granted(staffScopes(r), id, write)
				if id == "customer" {
					rt, found := customerPatterns[pattern]
					allowed = found && currentRegistry(r).has(id) && rt.staffAllowed(staffScopes(r))
				}
				if !allowed || write && r.Header.Get("X-Carvanak") != "1" {
					if id == "customer" {
						customerProblem(w, r, 403)
					} else {
						w.WriteHeader(403)
					}
					return
				}
				if write {
					audit(team, w, r, pattern, m.ServeHTTP)
					return
				}
				m.ServeHTTP(w, r)
			})
		}
	}
	return sessionAccess(m, team, policy, rules)
}

// PluginAPIAccess resolves the same grants without mounting team management routes.
func PluginAPIAccess(m *http.ServeMux, team identity.Team, policy identity.StaffPolicy) http.Handler {
	return sessionAccess(m, team, policy, nil)
}

type staffSessionPorts interface {
	identity.StaffSessions
	identity.AccessLog
}

func sessionAccess(m *http.ServeMux, team staffSessionPorts, policy identity.StaffPolicy, rules *http.ServeMux) http.Handler {
	access := identity.StaffAccessService{Membership: team, Policy: policy}
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if rules == nil && !pluginRequest(r.URL.Path) && !strings.HasPrefix(r.URL.Path, "/admin/api/modules/") {
			m.ServeHTTP(w, r)
			return
		}
		token := cookieValue(r, "carvanak")
		p := r.URL.Path
		if token == "" || p == "/logout" || p == "/login" || strings.HasPrefix(p, "/assets/") || p == "/" {
			m.ServeHTTP(w, r)
			return
		}
		principal, e := access.ResolveWithPermissions(r.Context(), token, currentRegistry(r).has, activePermissions(r))
		if e != nil {
			w.WriteHeader(503)
			return
		}
		if principal == nil {
			m.ServeHTTP(w, r)
			return
		}
		actor, scopes := principal.Actor, principal.Grants
		restricted := r.WithContext(context.WithValue(context.WithValue(r.Context(), workerKey{}, actor), staffKey{}, scopes))
		if pluginRequest(p) || strings.HasPrefix(p, "/admin/api/modules/") {
			if r.Method != "GET" && r.Method != "HEAD" {
				audit(team, w, restricted, p, m.ServeHTTP)
			} else {
				m.ServeHTTP(w, restricted)
			}
			return
		}
		if p == "/admin/api/ticket-assignees" || p == "/admin/api/me" || p == "/admin/api/me/notices" || r.Method == "GET" && (p == "/admin" || p == "/admin/signup" || p == "/admin/modules") {
			m.ServeHTTP(w, restricted)
			return
		}
		if strings.HasPrefix(p, "/admin/docs/") {
			id, _, _ := strings.Cut(strings.TrimPrefix(p, "/admin/docs/"), "/")
			if v := PluginRelease(r.Context(), id); granted(scopes, id, false) || id == "customer" && currentRegistry(r).has(id) && customerDocsAllowed(scopes) || v != nil && v.VisibleTo(scopes) {
				m.ServeHTTP(w, restricted)
				return
			}
			w.WriteHeader(403)
			return
		}
		if _, pattern := rules.Handler(r); pattern != "" {
			rules.ServeHTTP(w, restricted)
			return
		}
		m.ServeHTTP(w, r)
	})
}

func staffCardRoutes(m *http.ServeMux, store identity.Store, team interface {
	identity.ProfileStore
	identity.NoticeStore
}) {
	handle := http.NewCrossOriginProtection().Handler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "private, no-store")
		if !staffAuthorized(r) {
			if _, ok := ownerSession(store)(r); !ok {
				w.WriteHeader(401)
				return
			}
		}
		id := workerID(r)
		// Do not save an owner form into a staff session after an account switch.
		if r.Header.Get("X-Carvanak-Owner") == "1" && id != "owner" {
			w.WriteHeader(http.StatusForbidden)
			return
		}
		if r.URL.Path == "/admin/api/me/notices" {
			if r.Method == "GET" {
				ids, e := team.NoticeReads(r.Context(), id)
				if e != nil {
					w.WriteHeader(503)
					return
				}
				reply(w, 200, ids)
				return
			}
			if r.Header.Get("X-Carvanak") != "1" {
				w.WriteHeader(403)
				return
			}
			var v struct {
				Keys []string `json:"keys"`
			}
			if !taxonomyBody(w, r, &v) {
				return
			}
			if len(v.Keys) > 500 {
				w.WriteHeader(400)
				return
			}
			for _, key := range v.Keys {
				if len(key) > 128 || (!strings.HasPrefix(key, "reviews/") && !strings.HasPrefix(key, "ratings/")) {
					w.WriteHeader(400)
					return
				}
			}
			if team.ReadNotices(r.Context(), id, v.Keys) != nil {
				w.WriteHeader(503)
				return
			}
			w.WriteHeader(204)
			return
		}
		if r.Method == "GET" {
			v, e := team.StaffCard(r.Context(), id)
			if e != nil {
				w.WriteHeader(503)
				return
			}
			w.Header().Set("X-Admin-Scope", fmt.Sprintf("%x", sha256.Sum256([]byte(id))))
			reply(w, 200, v)
			return
		}
		if r.Header.Get("X-Carvanak") != "1" {
			w.WriteHeader(403)
			return
		}
		var v identity.StaffCard
		if !taxonomyBody(w, r, &v) {
			return
		}
		v.Name = strings.TrimSpace(v.Name)
		v.Phone = strings.TrimSpace(v.Phone)
		if v.JobTitle != nil || v.FirstName != "" || v.LastName != "" || v.Email != "" || v.Role != "" || len([]rune(v.Name)) > 90 || len(v.Phone) > 20 || strings.ContainsAny(v.Name, "\r\n\x00") || strings.Trim(v.Phone, "+0123456789 -") != "" {
			w.WriteHeader(400)
			return
		}
		if v.Portrait != nil && len(*v.Portrait) > 0 {
			raw := *v.Portrait
			cfg, err := jpeg.DecodeConfig(bytes.NewReader(raw))
			if err != nil || len(raw) > 128*1024 || cfg.Width != cfg.Height || cfg.Width > 320 {
				w.WriteHeader(400)
				return
			}
			img, err := jpeg.Decode(bytes.NewReader(raw))
			var buf bytes.Buffer
			if err != nil || jpeg.Encode(&buf, img, &jpeg.Options{Quality: 86}) != nil {
				w.WriteHeader(400)
				return
			}
			*v.Portrait = buf.Bytes()
		}
		if team.SaveStaffCard(r.Context(), id, v) != nil {
			w.WriteHeader(503)
			return
		}
		w.WriteHeader(204)
	}))
	m.Handle("GET /admin/api/me/notices", handle)
	m.Handle("PUT /admin/api/me/notices", handle)
	m.Handle("GET /admin/api/me", handle)
	m.Handle("PUT /admin/api/me", handle)
}
