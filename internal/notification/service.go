package notification

import (
	"context"
	"errors"
	"fmt"
	"github.com/google/uuid"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"time"
)

type Preferences struct {
	ID   uuid.UUID `json:"id"`
	User uuid.UUID `json:"userId"`
	Options
	Updated time.Time `json:"updatedAt"`
}
type Options struct {
	Orders    bool `json:"orders"`
	Discounts bool `json:"discounts"`
	Stock     bool `json:"stock"`
	News      bool `json:"news"`
}

func Defaults() Options { return Options{Orders: true, Discounts: true} }
func (o Options) allows(category string) bool {
	switch strings.ToLower(category) {
	case "order", "orders":
		return o.Orders
	case "discount", "discounts", "promotion":
		return o.Discounts
	case "stock", "availability":
		return o.Stock
	case "news", "update":
		return o.News
	}
	return true
}

type Subscription struct {
	ID                                             uuid.UUID
	User                                           *uuid.UUID
	Phone, Endpoint, P256dh, Auth, Agent, Platform string
	Expiration                                     *time.Time
	Revision                                       int
}
type Action struct {
	Action string `json:"action"`
	Title  string `json:"title"`
	Icon   string `json:"icon,omitempty"`
}
type Payload struct {
	Title    string         `json:"title"`
	Body     string         `json:"body"`
	Icon     string         `json:"icon,omitempty"`
	Image    string         `json:"image,omitempty"`
	Badge    string         `json:"badge,omitempty"`
	URL      string         `json:"url,omitempty"`
	Category string         `json:"category,omitempty"`
	Data     map[string]any `json:"data,omitempty"`
	Actions  []Action       `json:"actions,omitempty"`
}
type Store interface {
	Subscribe(context.Context, Subscription) (uuid.UUID, bool, error)
	Unsubscribe(context.Context, Subscription) (bool, error)
	ActiveSubscriptions(context.Context, *uuid.UUID, string) ([]Subscription, error)
	RecordDelivery(context.Context, Subscription, bool) error
	Preferences(context.Context, uuid.UUID) (*Preferences, error)
	SavePreferences(context.Context, Preferences) error
}
type Push interface {
	PublicKey() string
	Deliver(context.Context, Subscription, Payload) (bool, error)
}
type SMS interface {
	Send(context.Context, string, string, []string) SMSResult
}
type Template struct{ ID, Title, Body, Category, URL string }
type Service struct {
	Store     Store
	Push      Push
	SMS       SMS
	Templates map[string]Template
}
type Result struct {
	Success bool   `json:"success"`
	Sent    int    `json:"sentCount"`
	Failed  int    `json:"failedCount"`
	Message string `json:"message"`
}

func (s Service) Preferences(ctx context.Context, user uuid.UUID, update *Options) (Preferences, error) {
	p := Preferences{User: user, Options: Defaults(), Updated: time.Now().UTC()}
	if update != nil {
		p.Options = *update
		p.ID = uuid.New()
		return p, s.Store.SavePreferences(ctx, p)
	}
	old, e := s.Store.Preferences(ctx, user)
	if old != nil {
		return *old, e
	}
	return p, e
}
func (s Service) Send(ctx context.Context, user *uuid.UUID, broadcast bool, p Payload) (Result, error) {
	if broadcast {
		user = nil
	} else if user == nil {
		return Result{Message: "باید UserId یا Broadcast مشخص شود"}, nil
	} else if p.Category != "" {
		pref, e := s.Store.Preferences(ctx, *user)
		if e != nil {
			return Result{}, e
		}
		if pref != nil && !pref.allows(p.Category) {
			return Result{Success: true, Message: "کاربر این نوع اعلان را غیرفعال کرده است"}, nil
		}
	}
	n, e := s.deliver(ctx, user, "", p)
	if n == 0 {
		return Result{Message: "هیچ اشتراک فعالی یافت نشد"}, e
	}
	return Result{Success: true, Sent: n, Message: fmt.Sprintf("%d اعلان ارسال شد", n)}, e
}
func (s Service) deliver(ctx context.Context, user *uuid.UUID, phone string, p Payload) (int, error) {
	if s.Push == nil {
		return 0, nil
	}
	if box, ok := s.Store.(Inbox); ok && phone != "" && user == nil {
		pref, e := box.Channels(ctx, phone)
		if e != nil || !pref.Push {
			return 0, e
		}
	}
	subs, e := s.Store.ActiveSubscriptions(ctx, user, phone)
	if e != nil {
		return 0, e
	}
	// Keep broadcasts parallel without spawning a goroutine per device.
	var sent atomic.Int64
	var wg sync.WaitGroup
	workers := min(4, len(subs))
	for i := range workers {
		wg.Go(func() {
			for j := i; j < len(subs) && ctx.Err() == nil; j += workers {
				sub := subs[j]
				ok, err := s.Push.Deliver(ctx, sub, p)
				if err == nil && s.Store.RecordDelivery(ctx, sub, ok) == nil && ok {
					sent.Add(1)
				}
			}
		})
	}
	wg.Wait()
	return int(sent.Load()), ctx.Err()
}

type SMSResult struct {
	Success      bool    `json:"success"`
	MessageID    *string `json:"messageId"`
	ErrorCode    *string `json:"errorCode"`
	ErrorMessage *string `json:"errorMessage"`
}

func Fail(code, msg string) SMSResult {
	r := SMSResult{ErrorMessage: &msg}
	if code != "" {
		r.ErrorCode = &code
	}
	return r
}

type Message struct {
	PhoneNumber, TemplateKey, PushPhoneNumber string
	Parameters                                []string
	PushUserID                                *uuid.UUID
}

func (s Service) SendSMS(ctx context.Context, m Message) SMSResult {
	key := strings.ToLower(m.TemplateKey)
	t := s.Templates[key]
	if strings.TrimSpace(t.ID) == "" {
		return Fail("template_not_configured", fmt.Sprintf("Notification template '%s' is not configured.", m.TemplateKey))
	}
	if s.SMS == nil {
		return Fail("", "Notification provider is unavailable.")
	}
	if box, ok := s.Store.(Inbox); ok && key != "otp" {
		pref, e := box.Channels(ctx, m.PhoneNumber)
		if e != nil {
			return Fail("preferences_unavailable", "Preferences unavailable.")
		}
		if !pref.SMS {
			return Fail("sms_disabled", "SMS disabled by recipient.")
		}
	}
	r := s.SMS.Send(ctx, m.PhoneNumber, t.ID, m.Parameters)
	if !r.Success || m.PushUserID == nil && strings.TrimSpace(m.PushPhoneNumber) == "" || strings.TrimSpace(t.Title) == "" || strings.TrimSpace(t.Body) == "" {
		return r
	}
	body, ok := format(t.Body, m.Parameters)
	if !ok {
		return r
	}
	p := Payload{Title: t.Title, Body: body, Category: t.Category, URL: t.URL, Icon: "/icons/icon-192.png", Badge: "/icons/icon-192.png"}
	if key == "otp" && len(m.Parameters) > 0 {
		p.Data = map[string]any{"type": "otp", "code": m.Parameters[0]}
	}
	if m.PushUserID != nil {
		m.PushPhoneNumber = ""
	}
	_, _ = s.deliver(ctx, m.PushUserID, m.PushPhoneNumber, p)
	return r
}
func format(v string, args []string) (string, bool) {
	var b strings.Builder
	for len(v) > 0 {
		if strings.HasPrefix(v, "{{") || strings.HasPrefix(v, "}}") {
			b.WriteByte(v[0])
			v = v[2:]
			continue
		}
		if v[0] == '}' {
			return "", false
		}
		if v[0] != '{' {
			b.WriteByte(v[0])
			v = v[1:]
			continue
		}
		index, rest, found := strings.Cut(v[1:], "}")
		i, e := strconv.Atoi(index)
		if !found || e != nil || i < 0 || i >= len(args) {
			return "", false
		}
		b.WriteString(args[i])
		v = rest
	}
	return b.String(), true
}

func (s Service) TicketReply(ctx context.Context, subject string, number int64) error {
	if subject == "" {
		return nil
	}
	id, err := uuid.Parse(subject)
	if err != nil || id == uuid.Nil {
		return errors.New("ticket requires a stable recipient")
	}
	if box, ok := s.Store.(Inbox); ok {
		if err = box.Notify(ctx, subject, "ticket", "پشتیبانی به تیکت شما پاسخ داد."); err != nil {
			return err
		}
		pref, err := box.Channels(ctx, subject)
		if err != nil || !pref.Push {
			return err
		}
	}
	_, err = s.deliver(ctx, &id, "", Payload{Title: "پشتیبانی", Body: "پشتیبانی به تیکت شما پاسخ داد.", Category: "ticket", Data: map[string]any{"number": number}})
	return err
}
