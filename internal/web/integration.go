package web

import (
	"carvanak/internal/identity"
	i "carvanak/internal/integration"
	"context"
	"encoding/json"
	"errors"
	"github.com/google/uuid"
	"io"
	"log"
	"mime"
	"net/http"
	"strconv"
	"strings"
	"time"
)

func integrationStatus(e error) (int, string) {
	var f i.Fault
	if !errors.As(e, &f) {
		return 500, "internal_error"
	}
	status := map[i.Fault]int{i.Invalid: 400, i.Unauthorized: 401, i.Forbidden: 403, i.Missing: 404, i.Conflict: 409, i.Expired: 410, i.Stale: 412, i.Required: 428}[f]
	if status == 0 {
		status = 400
	}
	return status, string(f)
}
func integrationVersion(raw string) int64 {
	if len(raw) < 3 || raw[0] != '"' || raw[len(raw)-1] != '"' {
		return 0
	}
	n, e := strconv.ParseInt(raw[1:len(raw)-1], 10, 64)
	if e != nil {
		return 0
	}
	return n
}
func integrationTag(n int64) string { return strconv.Quote(strconv.FormatInt(n, 10)) }

type batchMutation struct {
	i.Mutation
	Token   string `json:"idempotencyKey"`
	Version int64  `json:"version"`
}

func WithIntegration(next http.Handler, s i.Service, sessions identity.Store) http.Handler {
	owner := ownerSession(sessions)
	return catalogRecovery(func(w http.ResponseWriter, r *http.Request) {
		op, ok := strings.CutPrefix(r.URL.Path, "/api/v1/")
		if !ok {
			next.ServeHTTP(w, r)
			return
		}
		admin := strings.HasPrefix(op, "integration/")
		single := strings.HasPrefix(op, "resources/")
		method := "GET"
		switch op {
		case "integration/keys":
			if r.Method == "POST" {
				method = "POST"
			}
		case "integration/audit", "changes", "connection":
		case "inventory/adjustments", "prices/updates", "inventory/adjustments/batch", "prices/updates/batch":
			method = "POST"
		default:
			if strings.HasPrefix(op, "integration/keys/") {
				method = "DELETE"
			} else if !single {
				next.ServeHTTP(w, r)
				return
			}
		}
		ctx := r.Context()
		a := i.Audit{Request: uuid.NewString(), Action: r.Method + " " + op, At: time.Now().UTC()}
		if single {
			a.Action = "GET resources"
		}
		if strings.HasPrefix(op, "integration/keys/") {
			a.Action = "DELETE integration/keys"
		}
		w.Header().Set("X-Request-ID", a.Request)
		w.Header().Set("Cache-Control", "no-store")
		defer func() {
			if a.Key == "" {
				return
			}
			c, cancel := context.WithTimeout(context.WithoutCancel(ctx), time.Second)
			defer cancel()
			if e := s.Keys.RecordIntegration(c, a); e != nil {
				log.Print("integration audit failed ", a.Request)
			}
		}()
		send := func(status int, v any) {
			a.Status = status
			if status == 204 {
				w.WriteHeader(status)
				return
			}
			reply(w, status, v)
		}
		problem := func(status int, code string) {
			if status == 401 && !admin {
				w.Header().Set("WWW-Authenticate", "Bearer")
			}
			send(status, map[string]string{"code": code, "requestId": a.Request, "message": "integration." + code})
		}
		fail := func(e error) { problem(integrationStatus(e)) }
		respond := func(v any, e error) {
			if e != nil {
				fail(e)
				return
			}
			send(200, v)
		}
		if r.Method != method {
			w.Header().Set("Allow", method)
			problem(405, "method_not_allowed")
			return
		}
		decode := func(v any) bool {
			typ, _, _ := mime.ParseMediaType(r.Header.Get("Content-Type"))
			if typ != "application/json" {
				problem(415, "json_required")
				return false
			}
			d := json.NewDecoder(http.MaxBytesReader(w, r.Body, 131072))
			d.DisallowUnknownFields()
			if d.Decode(v) != nil || d.Decode(new(any)) != io.EOF {
				fail(i.Invalid)
				return false
			}
			return true
		}
		if admin {
			if _, yes := owner(r); !yes {
				fail(i.Unauthorized)
				return
			}
			a.Key = "owner"
			if method != "GET" && r.Header.Get("X-Carvanak") != "1" {
				fail(i.Forbidden)
				return
			}
			switch {
			case op == "integration/audit":
				respond(s.Keys.IntegrationHistory(ctx))
			case method == "POST":
				var body struct {
					Name   string   `json:"name"`
					Scopes []string `json:"scopes"`
				}
				if !decode(&body) {
					return
				}
				key, secret, e := s.Issue(ctx, body.Name, body.Scopes)
				if e != nil {
					fail(e)
					return
				}
				a.Action += " " + key.ID
				send(201, map[string]any{"key": key, "token": secret})
			case method == "DELETE":
				id, e := uuid.Parse(strings.TrimPrefix(op, "integration/keys/"))
				if e != nil {
					fail(i.Invalid)
					return
				}
				a.Action += " " + id.String()
				if e = s.Keys.RevokeIntegrationKey(ctx, id.String(), time.Now().UTC()); e != nil {
					fail(e)
					return
				}
				send(204, nil)
			default:
				respond(s.Keys.IntegrationKeys(ctx))
			}
			return
		}
		scheme, token, _ := strings.Cut(r.Header.Get("Authorization"), " ")
		if !strings.EqualFold(scheme, "Bearer") {
			fail(i.Unauthorized)
			return
		}
		key, e := s.Authenticate(ctx, token)
		if e != nil {
			fail(e)
			return
		}
		a.Key = key.ID
		w.Header().Set("X-Shop-ID", key.Shop)
		if shop := r.Header.Get("X-Shop-ID"); shop != "" && shop != key.Shop {
			fail(i.Forbidden)
			return
		}
		switch {
		case op == "connection":
			send(200, key)
		case op == "changes":
			q := r.URL.Query()
			limit := 50
			if q.Has("limit") {
				limit, e = strconv.Atoi(q.Get("limit"))
				if e != nil {
					fail(i.Invalid)
					return
				}
			}
			respond(s.Pull(ctx, key, q.Get("cursor"), limit))
		case single:
			kind, id, _ := strings.Cut(strings.TrimPrefix(op, "resources/"), "/")
			scope, found := i.Resources[kind]
			if !found || id == "" || strings.Contains(id, "/") {
				fail(i.Missing)
				return
			}
			a.Action += " " + kind
			if !key.Allows(scope) {
				fail(i.Forbidden)
				return
			}
			v, e := s.Feed.Resource(ctx, kind, id)
			if e != nil {
				fail(e)
				return
			}
			w.Header().Set("ETag", integrationTag(v.Version))
			send(200, v)
		default:
			operation, _, _ := strings.Cut(op, "/")
			if !key.Allows(operation + ".write") {
				fail(i.Forbidden)
				return
			}
			if strings.HasSuffix(op, "/batch") {
				var body struct {
					Items []batchMutation `json:"items"`
				}
				if !decode(&body) {
					return
				}
				if len(body.Items) < 1 || len(body.Items) > 50 {
					fail(i.Invalid)
					return
				}
				results := make([]any, 0, len(body.Items))
				for _, x := range body.Items {
					v, e := s.Apply(ctx, key, i.Write{Mutation: x.Mutation, Token: x.Token, Version: x.Version, Operation: operation})
					if e != nil {
						status, code := integrationStatus(e)
						results = append(results, map[string]any{"status": status, "code": code, "requestId": a.Request, "message": "integration." + code})
					} else {
						results = append(results, map[string]any{"status": 200, "result": v})
					}
				}
				send(200, map[string]any{"items": results})
				return
			}
			var m i.Mutation
			if !decode(&m) {
				return
			}
			v, e := s.Apply(ctx, key, i.Write{Mutation: m, Token: r.Header.Get("Idempotency-Key"), Operation: operation, Version: integrationVersion(r.Header.Get("If-Match"))})
			if e != nil {
				fail(e)
				return
			}
			w.Header().Set("ETag", integrationTag(v.Version))
			send(200, v)
		}
	})
}
