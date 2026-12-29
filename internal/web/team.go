package web

import (
	"bytes"
	"carvanak/internal/identity"
	"context"
	"crypto/sha256"
	_ "embed"
	"encoding/json"
	"fmt"
	"github.com/google/uuid"
	"image/jpeg"
	"io"
	"log"
	"net"
	"net/http"
	"slices"
	"strings"
	"sync"
	"time"
)

type staffKey struct{}
type workerKey struct{}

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
func audit(team identity.Team, w http.ResponseWriter, r *http.Request, action string, fn http.HandlerFunc) {
	out := &auditResponse{ResponseWriter: w}
	fn(out, r)
	ctx, cancel := context.WithTimeout(context.WithoutCancel(r.Context()), 2*time.Second)
	defer cancel()
	if err := team.RecordAccess(ctx, identity.Event{Actor: workerID(r), Operation: action, Status: out.status}); err != nil {
		log.Print("cannot record administration event")
	}
}
func delegable(id string) bool { return id != "identity" && id != "integration" && id != "theme" }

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
		return registered.modules
	}
	var out []module
	for _, m := range registered.modules {
		if granted(staffScopes(r), m.ID, false) {
			out = append(out, m)
		}
	}
	return out
}
func granted(scopes []string, id string, write bool) bool {
	if !delegable(id) {
		return false
	}
	readKey, writeKey := id+".read", id+".write"
	var state accessBits
	for _, scope := range scopes {
		state = state.add(scope, readKey, writeKey)
	}
	return state&canWrite != 0 || !write && state&canRead != 0
}

type accessBits uint8

const (
	canRead accessBits = 1 << iota
	canWrite
)

// A permission decision depends only on the two grants for the requested module.
func (state accessBits) add(scope, readKey, writeKey string) accessBits {
	switch scope {
	case readKey:
		return state | canRead
	case writeKey:
		return state | canWrite
	}
	return state
}

// Registration never accepts an actor, role, permissions or activation flag.
func signupHandler(store identity.Store, team identity.Team) http.Handler {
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
			var scopes []string
			for _, mod := range registered.modules {
				if delegable(mod.ID) {
					scopes = append(scopes, mod.ID+".read", mod.ID+".write")
				}
			}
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
			v.Name = strings.TrimSpace(v.Name)
			if v.ID == "" && !in.Remove {
				v.ID = uuid.NewString()
			}
			if v.ID == identity.UnassignedRole || uuid.Validate(v.ID) != nil || strings.EqualFold(v.Name, "SuperAdmin") || strings.EqualFold(v.Name, "owner") || v.Name == "" || len(v.Name) > 150 || len(v.Scopes) == 0 || len(v.Scopes) > 64 {
				w.WriteHeader(400)
				return
			}
			existing, err := team.TeamDirectory(r.Context())
			if err != nil {
				w.WriteHeader(503)
				return
			}
			var current []string
			for _, role := range existing.Roles {
				if role.ID == v.ID {
					current = role.Scopes
				}
			}
			for _, scope := range v.Scopes {
				id, op, _ := strings.Cut(scope, ".")
				if (!Enabled(id) && !slices.Contains(current, scope)) || !delegable(id) || (op != "read" && op != "write") {
					w.WriteHeader(400)
					return
				}
			}
			e = team.SaveRole(r.Context(), *v, in.Remove)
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
	for id, patterns := range approved {
		if !delegable(id) || !Enabled(id) {
			continue
		}
		for _, pattern := range patterns {
			method, _, _ := strings.Cut(pattern, " ")
			rules.HandleFunc(pattern, func(w http.ResponseWriter, r *http.Request) {
				write := method != "GET"
				if !granted(staffScopes(r), id, write) || write && r.Header.Get("X-Carvanak") != "1" {
					w.WriteHeader(403)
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
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		token := cookieValue(r, "carvanak")
		p := r.URL.Path
		if token == "" || p == "/logout" || p == "/login" || strings.HasPrefix(p, "/assets/") || p == "/" {
			m.ServeHTTP(w, r)
			return
		}
		actor, scopes, e := team.StaffAccess(r.Context(), sha256.Sum256([]byte(token)))
		if e != nil {
			w.WriteHeader(503)
			return
		}
		if scopes == nil {
			m.ServeHTTP(w, r)
			return
		}
		restricted := r.WithContext(context.WithValue(context.WithValue(r.Context(), workerKey{}, actor), staffKey{}, scopes))
		if p == "/admin/api/ticket-assignees" || p == "/admin/api/me" || p == "/admin/api/me/notices" || r.Method == "GET" && (p == "/admin" || p == "/admin/signup" || p == "/admin/modules") {
			m.ServeHTTP(w, restricted)
			return
		}
		if strings.HasPrefix(p, "/admin/docs/") {
			id, _, _ := strings.Cut(strings.TrimPrefix(p, "/admin/docs/"), "/")
			if granted(scopes, id, false) {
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

func staffCardRoutes(m *http.ServeMux, store identity.Store, team identity.Team) {
	handle := http.NewCrossOriginProtection().Handler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "private, no-store")
		if !staffAuthorized(r) {
			if _, ok := ownerSession(store)(r); !ok {
				w.WriteHeader(401)
				return
			}
		}
		id := workerID(r)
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
		if v.Email != "" || v.Role != "" || len([]rune(v.Name)) > 90 || len(v.Phone) > 20 || strings.ContainsAny(v.Name, "\r\n\x00") || strings.Trim(v.Phone, "+0123456789 -") != "" {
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
