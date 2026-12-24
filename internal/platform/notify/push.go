package notify

import (
	"carvanak/internal/notification"
	"context"
	"encoding/json"
	"github.com/SherClockHolmes/webpush-go"
	"net/http"
	"net/url"
	"strings"
)

type WebPush struct {
	Public, Private, Subscriber string
	Client                      *http.Client
}

func (w WebPush) PublicKey() string { return w.Public }

// Device endpoints are untrusted. Never send to arbitrary hosts or follow redirects.
func allowed(endpoint string) bool {
	u, e := url.Parse(endpoint)
	if e != nil || u.Scheme != "https" || u.User != nil || u.Port() != "" || u.Fragment != "" {
		return false
	}
	switch strings.ToLower(u.Host) {
	case "fcm.googleapis.com", "updates.push.services.mozilla.com", "web.push.apple.com", "push.services.mozilla.com":
		return true
	}
	return strings.HasSuffix(strings.ToLower(u.Host), ".notify.windows.com")
}
func pushData(p notification.Payload) []byte {
	data := map[string]any{"url": p.URL, "category": p.Category}
	if p.URL == "" {
		data["url"] = "/"
	}
	for k, v := range p.Data {
		data[k] = v
	}
	if p.Icon == "" {
		p.Icon = "/icons/icon-192x192.svg"
	}
	if p.Badge == "" {
		p.Badge = "/icons/icon-72x72.svg"
	}
	body := map[string]any{"title": p.Title, "body": p.Body, "data": data, "icon": p.Icon, "badge": p.Badge, "tag": nil, "requireInteraction": false, "renotify": false, "vibrate": []int{100, 50, 100}}
	if p.Image != "" {
		body["image"] = p.Image
	}
	if len(p.Actions) > 0 {
		body["actions"] = p.Actions
	}
	raw, _ := json.Marshal(body)
	return raw
}
func (w WebPush) Deliver(ctx context.Context, s notification.Subscription, p notification.Payload) (bool, error) {
	if !allowed(s.Endpoint) {
		return false, nil
	}
	r, e := webpush.SendNotificationWithContext(ctx, pushData(p), &webpush.Subscription{Endpoint: s.Endpoint, Keys: webpush.Keys{Auth: s.Auth, P256dh: s.P256dh}}, &webpush.Options{HTTPClient: w.Client, Subscriber: w.Subscriber, VAPIDPublicKey: w.Public, VAPIDPrivateKey: w.Private, TTL: 86400, Urgency: webpush.UrgencyNormal})
	if e != nil {
		return false, ctx.Err()
	}
	defer r.Body.Close()
	return r.StatusCode >= 200 && r.StatusCode < 300, nil
}
