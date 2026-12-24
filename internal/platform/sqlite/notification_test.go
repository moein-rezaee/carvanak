package sqlite

import (
	"carvanak/internal/notification"
	"context"
	"database/sql"
	"errors"
	"github.com/google/uuid"
	"path/filepath"
	"testing"
)

type deliveryProbe struct {
	failure bool
	err     error
	sent    []notification.Subscription
	payload notification.Payload
	params  []string
}

func (p *deliveryProbe) PublicKey() string { return "fixture" }
func (p *deliveryProbe) Deliver(_ context.Context, s notification.Subscription, v notification.Payload) (bool, error) {
	p.sent = append(p.sent, s)
	p.payload = v
	return !p.failure, p.err
}
func (p *deliveryProbe) Send(_ context.Context, phone, id string, params []string) notification.SMSResult {
	p.params = params
	return notification.SMSResult{Success: !p.failure && id == "42"}
}
func TestNotificationUpgrade(t *testing.T) {
	path := filepath.Join(t.TempDir(), "shop.sqlite")
	legacy, e := sql.Open("sqlite", path)
	if e != nil {
		t.Fatal(e)
	}
	if _, e = legacy.Exec("CREATE TABLE legacy(v TEXT);INSERT INTO legacy VALUES('keep');PRAGMA user_version=8"); e != nil {
		t.Fatal(e)
	}
	legacy.Close()
	d, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	ctx := t.Context()
	id := uuid.New()
	sub := notification.Subscription{Endpoint: "test", User: &id, Auth: "old"}
	sid, updated, e := d.Subscribe(ctx, sub)
	if e != nil || updated {
		t.Fatal(e)
	}
	old, e := d.ActiveSubscriptions(ctx, &id, "")
	if e != nil || len(old) != 1 {
		t.Fatal(e)
	}
	sub.Auth = "new"
	if newID, update, err := d.Subscribe(ctx, sub); err != nil || !update || newID != sid {
		t.Fatal(err)
	}
	if e = d.RecordDelivery(ctx, old[0], false); e != nil {
		t.Fatal(e)
	}
	s := notification.Service{Store: d}
	pref, e := s.Preferences(ctx, id, &notification.Options{News: true})
	if e != nil {
		t.Fatal(e)
	}
	d.Close()
	d, e = Open(path)
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	var v string
	if e = d.QueryRow("SELECT v FROM legacy").Scan(&v); e != nil || v != "keep" {
		t.Fatal(e, v)
	}
	saved, e := d.Preferences(ctx, id)
	if e != nil || saved == nil || *saved != pref {
		t.Fatal(e, saved)
	}
	active, e := d.ActiveSubscriptions(ctx, &id, "")
	if e != nil || len(active) != 1 || active[0].Auth != "new" {
		t.Fatal(e, active)
	}
	if e = d.RecordDelivery(ctx, active[0], false); e != nil {
		t.Fatal(e)
	}
	active, e = d.ActiveSubscriptions(ctx, nil, "")
	if e != nil || len(active) != 0 {
		t.Fatal(e)
	}
}
func TestNotificationSMSFollowup(t *testing.T) {
	d, e := Open(filepath.Join(t.TempDir(), "shop.sqlite"))
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	ctx := t.Context()
	id := uuid.New()
	for _, sub := range []notification.Subscription{{Endpoint: "user", User: &id}, {Endpoint: "phone", Phone: "09120000000"}} {
		if _, _, e = d.Subscribe(ctx, sub); e != nil {
			t.Fatal(e)
		}
	}
	p := &deliveryProbe{err: errors.New("push unavailable")}
	s := notification.Service{Store: d, SMS: p, Push: p, Templates: map[string]notification.Template{"otp": {ID: "42", Title: "code", Body: "{{{0}}} {3}"}}}
	m := notification.Message{PhoneNumber: "09120000000", PushUserID: &id, PushPhoneNumber: "09120000000", TemplateKey: "Otp", Parameters: []string{"123", "2", "3", "4"}}
	if r := s.SendSMS(ctx, m); !r.Success || len(p.sent) != 1 || p.sent[0].Endpoint != "user" || p.payload.Body != "{123} 4" || p.payload.Data["code"] != "123" || len(p.params) != 4 {
		t.Fatal(r, p)
	}
	m.PushUserID = nil
	if r := s.SendSMS(ctx, m); !r.Success || len(p.sent) != 2 || p.sent[1].Endpoint != "phone" {
		t.Fatal(r, p)
	}
	p.failure = true
	if r := s.SendSMS(ctx, m); r.Success || len(p.sent) != 2 {
		t.Fatal(r, p)
	}
	p.failure = false
	m.Parameters = m.Parameters[:1]
	if r := s.SendSMS(ctx, m); !r.Success || len(p.sent) != 2 {
		t.Fatal(r, p)
	}
}
