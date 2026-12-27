package ticketing

import (
	"context"
	"fmt"
	"github.com/google/uuid"
	"strconv"
	"strings"
	"time"
	"unicode/utf16"
)

type Fault string

func (f Fault) Error() string { return string(f) }

const (
	Support            = "AwaitingSupport"
	Customer           = "AwaitingCustomer"
	Resolved           = "Resolved"
	Closed             = "Closed"
	Missing      Fault = "ticket_not_found"
	Invalid      Fault = "invalid_ticket"
	IsClosed     Fault = "ticket_closed"
	InvalidState Fault = "ticket_not_resolved_or_closed"
	Forbidden    Fault = "management_access_required"
	Denied       Fault = "tenant_access_denied"
)

type Actor struct {
	Tenant, ID, Name string
	Operator         bool
	Staff            bool
}
type Metadata struct {
	ID      string     `json:"id"`
	Tenant  string     `json:"tenantId"`
	Created time.Time  `json:"createdAtUtc"`
	Updated *time.Time `json:"updatedAtUtc"`
}
type Ticket struct {
	Unread   int    `json:"unread,omitempty"`
	LastText string `json:"lastText,omitempty"`
	Metadata
	OwnerName    string    `json:"ownerName"`
	Product      *string   `json:"productSlug"`
	AssigneeName *string   `json:"assigneeName"`
	Last         time.Time `json:"lastMessageAtUtc"`

	Number   int64   `json:"number"`
	Owner    string  `json:"ownerId"`
	Order    string  `json:"orderId,omitempty"`
	Subject  string  `json:"subject"`
	Category string  `json:"category"`
	Priority string  `json:"priority"`
	Status   string  `json:"status"`
	Assignee *string `json:"assigneeId"`

	ResolvedAt *time.Time `json:"resolvedAtUtc"`
	ClosedAt   *time.Time `json:"closedAtUtc"`
	Messages   []Message  `json:"-"`
}
type Message struct {
	Attachments []string `json:"attachments,omitempty"`
	Read        bool     `json:"read,omitempty"`
	Metadata
	TicketID   string    `json:"ticketId"`
	Author     string    `json:"author"`
	AuthorID   string    `json:"authorId"`
	AuthorName string    `json:"authorName"`
	Body       string    `json:"text"`
	Attachment *string   `json:"attachment"`
	Internal   bool      `json:"isInternal"`
	Posted     time.Time `json:"postedAtUtc"`
}
type Event struct {
	Metadata
	TicketID string    `json:"ticketId"`
	Actor    string    `json:"actor"`
	Action   string    `json:"action"`
	Outcome  string    `json:"outcome"`
	Detail   string    `json:"detail"`
	Occurred time.Time `json:"occurredAtUtc"`
}
type Command struct {
	Attachments  []string `json:"attachments,omitempty"`
	Action       string   `json:"-"`
	ID           string   `json:"id"`
	Subject      string   `json:"subject"`
	Order        string   `json:"orderId"`
	Category     string   `json:"category"`
	Priority     string   `json:"priority"`
	Assignee     string   `json:"assigneeId"`
	Body         string   `json:"text"`
	Message      string   `json:"message"`
	Product      string   `json:"productSlug"`
	Attachment   string   `json:"attachment"`
	AssigneeName string   `json:"assigneeName"`
	Internal     bool     `json:"isInternal"`
}
type Filter struct {
	Preview                                                  bool
	ID, Subject, Status, Category, Priority, Assignee, Order string
	Owner                                                    string
	Unassigned                                               bool
	Page, Size                                               int
}
type Page[T any] struct {
	Items []T `json:"items"`
	Total int `json:"totalCount"`
}
type Stats struct {
	Open       int `json:"open"`
	Support    int `json:"awaitingSupport"`
	Customer   int `json:"awaitingCustomer"`
	Resolved   int `json:"resolved"`
	Closed     int `json:"closed"`
	Unassigned int `json:"unassigned"`
}
type Change struct {
	Message *Message
	Event   *Event
}

func Enum(key, value string) string {
	var values []string
	switch key {
	case "category":
		values = []string{"Technical", "Billing", "Training", "Feature", "Other"}
	case "priority":
		values = []string{"Low", "Normal", "High", "Urgent"}
	case "status":
		values = []string{"Open", Support, Customer, Resolved, Closed}
	}
	for i, v := range values {
		if strings.EqualFold(value, v) || value == strconv.Itoa(i+1) {
			return v
		}
	}
	return ""
}
func optional(v string) *string {
	v = strings.TrimSpace(v)
	if v == "" {
		return nil
	}
	return &v
}
func length(v string) int { return len(utf16.Encode([]rune(v))) }
func (t *Ticket) Apply(a Actor, c Command, now time.Time) (Change, error) {
	var change Change
	if !a.Staff && (c.Internal || c.Action == "assign" || c.Action == "release" || c.Action == "triage") {
		return change, Forbidden
	}
	if t.Status == Closed && c.Action != "reopen" && c.Action != "close" && !(c.Action == "reply" && c.Internal) {
		return change, IsClosed
	}
	if a.Name == "" {
		a.Name = a.ID
	}
	if length(a.ID) > 128 || length(a.Name) > 200 || length(a.Tenant) > 64 {
		return change, Invalid
	}
	metadata := func() Metadata { return Metadata{ID: uuid.NewString(), Tenant: t.Tenant, Created: now} }
	c.Category = Enum("category", c.Category)
	c.Priority = Enum("priority", c.Priority)
	if c.Action == "create" || c.Action == "triage" {
		if c.Category == "" || c.Priority == "" {
			return change, Invalid
		}
	}
	if c.Action == "create" {
		c.Body = c.Message
	}
	if c.Action == "create" || c.Action == "reply" {
		if strings.TrimSpace(c.Body) == "" || length(c.Body) > 2000 || length(strings.TrimSpace(c.Attachment)) > 500 {
			return change, Invalid
		}
	}
	action := c.Action
	detail := fmt.Sprintf("number=%d", t.Number)
	update := true
	switch c.Action {
	case "create":
		subject := strings.TrimSpace(c.Subject)
		if t.Number < 1 || subject == "" || length(c.Subject) > 120 || length(strings.TrimSpace(c.Product)) > 64 || a.Staff {
			return change, Invalid
		}
		*t = Ticket{Metadata: Metadata{ID: uuid.NewString(), Tenant: a.Tenant, Created: now}, Number: t.Number, Owner: a.ID, OwnerName: a.Name, Order: c.Order, Subject: subject, Product: optional(c.Product), Category: c.Category, Priority: c.Priority, Status: Support, Last: now}
		update = false
	case "reply":
		if c.Internal {
			action = "note"
			update = false
		} else {
			t.Last = now
		}
		if !a.Staff {
			t.Status = Support
			t.ResolvedAt = nil
		} else if !c.Internal && t.Status != Resolved {
			t.Status = Customer
		}
	case "resolve":
		if t.Status == Resolved {
			update = false
			break
		}
		t.Status = Resolved
		t.ResolvedAt = &now
	case "close":
		if t.Status == Closed {
			update = false
			break
		}
		t.Status = Closed
		t.ClosedAt = &now
	case "reopen":
		if t.Status != Closed && t.Status != Resolved {
			return change, InvalidState
		}
		t.Status = "Open"
		t.ResolvedAt = nil
		t.ClosedAt = nil
	case "assign":
		target := strings.TrimSpace(c.Assignee)
		if target == "" {
			target = a.ID
		}
		name := strings.TrimSpace(c.AssigneeName)
		if name == "" {
			name = target
			if strings.TrimSpace(c.Assignee) == "" {
				name = a.Name
			}
		}
		if length(target) > 128 || length(name) > 200 {
			return change, Invalid
		}
		t.Assignee = &target
		t.AssigneeName = &name
		detail = "assignee=" + target
	case "release":
		t.Assignee = nil
		t.AssigneeName = nil
	case "triage":
		t.Category = c.Category
		t.Priority = c.Priority
		detail = "priority=" + c.Priority + ";category=" + c.Category
	default:
		return change, Invalid
	}
	if update {
		t.Updated = &now
	}
	if c.Action == "create" || c.Action == "reply" {
		author := "Customer"
		if a.Staff {
			author = "Support"
		}
		if len(c.Attachments) > 5 || len(c.Attachments) > 0 && c.Attachment != "" {
			return Change{}, Invalid
		}
		seen := map[string]bool{}
		for _, key := range c.Attachments {
			if seen[key] || !strings.HasPrefix(key, "media:m_") || len(key) > 100 {
				return Change{}, Invalid
			}
			seen[key] = true
		}
		if len(c.Attachments) > 0 {
			c.Attachment = c.Attachments[0]
		}
		change.Message = &Message{Attachments: c.Attachments, Metadata: metadata(), TicketID: t.ID, Author: author, AuthorID: a.ID, AuthorName: a.Name, Body: strings.TrimSpace(c.Body), Attachment: optional(c.Attachment), Internal: c.Internal, Posted: now}
	}
	change.Event = &Event{Metadata: metadata(), TicketID: t.ID, Actor: a.ID, Action: "ticket." + action, Outcome: "succeeded", Detail: detail, Occurred: now}
	return change, nil
}

type Store interface {
	ReadTicket(context.Context, Actor, string) (Ticket, error)
	WriteTicket(context.Context, Actor, Command) (Ticket, error)
	FindTicket(context.Context, Actor, string) (Ticket, error)
	Tickets(context.Context, Actor, Filter) (Page[Ticket], error)
	TicketStats(context.Context, Actor, Filter) (Stats, error)
	TicketEvents(context.Context, Actor, Filter) (Page[Event], error)
}
type Orders interface {
	OwnsOrder(context.Context, string, string) (bool, error)
}
type Alerts interface {
	TicketReply(context.Context, string, int64)
}
type Service struct {
	Store  Store
	Orders Orders
	Alerts Alerts
}

func (s Service) Execute(ctx context.Context, a Actor, c Command) (Ticket, error) {
	if strings.TrimSpace(a.ID) == "" || a.Tenant == "" {
		return Ticket{}, Forbidden
	}
	if c.Action == "create" {
		c.Order = strings.TrimSpace(c.Order)
		if c.Order != "" {
			if s.Orders == nil || a.Tenant != "local" {
				return Ticket{}, Missing
			}
			ok, e := s.Orders.OwnsOrder(ctx, c.Order, a.ID)
			if e != nil {
				return Ticket{}, e
			}
			if !ok {
				return Ticket{}, Missing
			}
		}
	}
	t, e := s.Store.WriteTicket(ctx, a, c)
	if e == nil && t.Tenant == "local" && s.Alerts != nil && a.Staff && c.Action == "reply" && !c.Internal {
		s.Alerts.TicketReply(ctx, t.Owner, t.Number)
	}
	return t, e
}
