package main

import (
	"carvanak/internal/notification"
	"carvanak/internal/platform/notify"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/web"
	"context"
	"crypto/ecdh"
	"encoding/base64"
	"encoding/json"
	"errors"
	"net/http"
	"strings"
	"time"
)

func notifications(next http.Handler, db sqlite.DB, verify web.CustomerVerifier, get func(string) string, out *notification.Service) (http.Handler, error) {
	env := func(k string) string { return get("CARVANAK_NOTIFICATION_" + k) }
	auth, e := web.NewBasketJWT(env("JWT_ISSUER"), env("JWT_AUDIENCE"), env("JWT_SECRET"))
	if e != nil {
		return nil, errors.New("invalid notification JWT configuration")
	}
	s := notification.Service{Store: db, Templates: map[string]notification.Template{}}
	if raw := env("TEMPLATES"); raw != "" {
		var items map[string]notification.Template
		if json.Unmarshal([]byte(raw), &items) != nil {
			return nil, errors.New("invalid notification templates")
		}
		for key, v := range items {
			k := strings.ToLower(key)
			if _, exists := s.Templates[k]; exists {
				return nil, errors.New("duplicate notification template")
			}
			s.Templates[k] = v
		}
	}
	client := &http.Client{Timeout: 8 * time.Second, CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	key := env("INTERNAL_KEY")
	user, pass := env("FARAPAYAMAK_USERNAME"), env("FARAPAYAMAK_PASSWORD")
	switch strings.ToLower(strings.TrimSpace(env("SMS_PROVIDER"))) {
	case "kavenegar":
		if len(strings.TrimSpace(key)) < 32 {
			return nil, errors.New("notification internal key must be at least 32 bytes")
		}
		s.SMS = notify.Kavenegar{APIKey: env("KAVENEGAR_API_KEY"), Sender: env("KAVENEGAR_SENDER")}
	case "", "farapayamak":
		if user != "" || pass != "" || env("SMS_PROVIDER") != "" {
			if strings.TrimSpace(user) == "" || strings.TrimSpace(pass) == "" || len(strings.TrimSpace(key)) < 32 {
				return nil, errors.New("Farapayamak requires credentials and a notification internal key of at least 32 bytes")
			}
			s.SMS = notify.Farapayamak{Username: user, Password: pass, Client: client}
		}
	default:
		return nil, errors.New("unknown SMS provider")
	}
	pub, priv, contact := env("VAPID_PUBLIC"), env("VAPID_PRIVATE"), env("VAPID_SUBSCRIBER")
	if pub != "" || priv != "" || contact != "" {
		raw, err := base64.RawURLEncoding.DecodeString(priv)
		secret, invalid := ecdh.P256().NewPrivateKey(raw)
		if err != nil || invalid != nil || base64.RawURLEncoding.EncodeToString(secret.PublicKey().Bytes()) != pub || strings.TrimSpace(contact) == "" {
			return nil, errors.New("invalid notification VAPID key pair or contact")
		}
		s.Push = notify.WebPush{Public: pub, Private: priv, Subscriber: strings.TrimPrefix(contact, "mailto:"), Client: client}
	}
	if out != nil {
		*out = s
	}
	return web.WithNotifications(next, s, db, verify, auth, key), nil
}

type loginSMS struct{ alerts notification.Service }

func (a loginSMS) SendLogin(ctx context.Context, phone, code string) error {
	if !a.alerts.SendSMS(ctx, notification.Message{PhoneNumber: phone, TemplateKey: "otp", Parameters: []string{code}}).Success {
		return errors.New("SMS unavailable")
	}
	return nil
}
