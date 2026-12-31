package web

import (
	"carvanak/internal/identity"
	n "carvanak/internal/notification"
	"crypto/subtle"

	"github.com/google/uuid"
	"net/http"

	"strings"
	"time"
)

// Both Market controllers declare Produces(application/json), including validation failures.
type notificationResponse struct{ http.ResponseWriter }

func (w notificationResponse) WriteHeader(code int) {
	if code == 400 && w.Header().Get("Content-Type") == "application/problem+json" {
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
	}
	w.ResponseWriter.WriteHeader(code)
}

type subscriptionInput struct {
	UserID             *uuid.UUID
	Endpoint, Platform string
	Keys               struct{ P256dh, Auth string }
	ExpirationTime     *time.Time
}
type pushInput struct {
	n.Payload
	UserID    *uuid.UUID
	Broadcast bool
}

func WithNotifications(next http.Handler, s n.Service, sessions identity.Store, verify CustomerVerifier, auth *BasketJWT, smsKey string) http.Handler {
	owner := ownerSession(sessions)
	return catalogRecovery(func(w http.ResponseWriter, r *http.Request) {
		path := strings.ToLower(strings.TrimSuffix(r.URL.Path, "/"))
		const prefix = "/v1/api/push/"
		if !strings.HasPrefix(path, prefix) && path != "/v1/api/notifications/send" {
			next.ServeHTTP(w, r)
			return
		}
		w = notificationResponse{w}
		w.Header().Set("Cache-Control", "no-store")
		if catalogCORS(w, r) {
			return
		}
		op := strings.TrimPrefix(path, prefix)
		method := "POST"
		var user uuid.UUID
		switch {
		case op == "vapid-public-key":
			method = "GET"
		case op == "/v1/api/notifications/send":
			op = "sms"
		case op == "subscribe" || op == "unsubscribe" || op == "send":
		case strings.HasPrefix(op, "preferences/"):
			id, e := uuid.Parse(strings.TrimPrefix(op, "preferences/"))
			if e != nil {
				w.WriteHeader(404)
				return
			}
			user = id
			op = "preferences"
			method = "GET, PUT"
		default:
			w.WriteHeader(404)
			return
		}
		if method != r.Method && !(op == "preferences" && (r.Method == "GET" || r.Method == "PUT")) {
			w.Header().Set("Allow", method)
			w.WriteHeader(405)
			return
		}
		if op == "sms" && smsKey != "" && subtle.ConstantTimeCompare([]byte(smsKey), []byte(r.Header.Get("X-Carvanak-Notification-Key"))) != 1 {
			w.WriteHeader(403)
			return
		}
		var p CustomerIdentity
		ok := false
		challenge := "Bearer"
		if auth != nil {
			p, challenge = auth.parseIdentity(r, notificationPolicyJWT)
			ok = challenge == ""
		} else if verify != nil {
			p, ok = verify(r)
		}
		var binding n.Subscription
		if ok && (op == "subscribe" || op == "unsubscribe") {
			if id, e := uuid.Parse(p.Subject); e == nil && id != uuid.Nil {
				binding.User = &id
			}
			if auth != nil {
				binding.Phone = p.VerifiedPhone
			}
			if binding.User == nil && binding.Phone == "" {
				w.WriteHeader(403)
				return
			}
		}
		if op == "send" || op == "preferences" {
			if !ok && auth == nil && sessions != nil {
				if a, yes := owner(r); yes {
					if r.Method != "GET" && r.Header.Get("X-Carvanak") != "1" {
						w.WriteHeader(403)
						return
					}
					p.Role = a.Role
					ok = true
				}
			}
			if !ok {
				w.Header().Set("WWW-Authenticate", challenge)
				w.WriteHeader(401)
				return
			}
			if p.Role != "SuperAdmin" {
				w.WriteHeader(403)
				return
			}
		}
		ctx := r.Context()
		bind := func(v any) bool { return contractBody(w, r, v, notificationFields) }
		switch op {
		case "sms":
			var m n.Message
			if !bind(&m) || !validSMS(w, r, m) {
				return
			}
			result := s.SendSMS(ctx, m)
			if !result.Success {
				reply(w, 502, result)
				return
			}
			reply(w, 200, result)
		case "vapid-public-key":
			key := ""
			if s.Push != nil {
				key = s.Push.PublicKey()
			}
			reply(w, 200, map[string]string{"publicKey": key})
		case "subscribe":
			var q subscriptionInput
			if !bind(&q) {
				return
			}
			sub := n.Subscription{Endpoint: q.Endpoint, P256dh: q.Keys.P256dh, Auth: q.Keys.Auth, Agent: r.UserAgent(), Platform: q.Platform, Expiration: q.ExpirationTime}
			// Do not let an anonymous endpoint receive private messages for a supplied account.
			sub.User, sub.Phone = binding.User, binding.Phone
			id, updated, e := s.Store.Subscribe(ctx, sub)
			if e != nil {
				unexpected(w, r)
				return
			}
			if id == uuid.Nil {
				w.WriteHeader(404)
				return
			}
			msg := "اشتراک با موفقیت ثبت شد"
			if updated {
				msg = "اشتراک به‌روزرسانی شد"
			}
			reply(w, 200, map[string]any{"success": true, "message": msg, "subscriptionId": id})
		case "unsubscribe":
			var q struct{ Endpoint string }
			if !bind(&q) {
				return
			}
			binding.Endpoint = q.Endpoint
			deleted, e := s.Store.Unsubscribe(ctx, binding)
			if e != nil {
				unexpected(w, r)
				return
			}
			if !deleted {
				reply(w, 404, map[string]any{"success": false, "message": "اشتراکی یافت نشد"})
				return
			}
			reply(w, 200, map[string]any{"success": true, "message": "اشتراک با موفقیت لغو شد"})
		case "preferences":
			var update *n.Options
			if r.Method == "PUT" {
				v := n.Defaults()
				if !bind(&v) {
					return
				}
				update = &v
			}
			out, e := s.Preferences(ctx, user, update)
			if e != nil {
				unexpected(w, r)
				return
			}
			reply(w, 200, out)
		case "send":
			var q pushInput
			if !bind(&q) {
				return
			}
			out, e := s.Send(ctx, q.UserID, q.Broadcast, q.Payload)
			if e != nil {
				unexpected(w, r)
				return
			}
			reply(w, 200, out)
		}
	})
}

// Owner SMS uses configured business templates without exposing the internal delivery key.
func OwnerSMS(m *http.ServeMux, store identity.Store, s n.Service) {
	m.Handle("POST /v1/api/Notifications/Business", http.NewCrossOriginProtection().Handler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "private, no-store")
		if _, ok := ownerSession(store)(r); !ok {
			w.WriteHeader(401)
			return
		}
		if r.Header.Get("X-Carvanak") != "1" {
			w.WriteHeader(403)
			return
		}
		var input n.Message
		if !contractBody(w, r, &input, notificationFields) || !validSMS(w, r, input) {
			return
		}
		if strings.EqualFold(strings.TrimSpace(input.TemplateKey), "otp") {
			w.WriteHeader(403)
			return
		}
		result := s.SendSMS(r.Context(), input)
		if !result.Success {
			reply(w, 502, result)
			return
		}
		reply(w, 200, result)
	})))
}
