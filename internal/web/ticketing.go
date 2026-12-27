package web

import (
	"carvanak/internal/identity"
	"carvanak/internal/media"
	t "carvanak/internal/ticketing"
	"encoding/json"
	"errors"
	"github.com/google/uuid"
	"io"
	"mime"
	"net/http"
	"slices"
	"strconv"
	"strings"
)

var ticketRoutes = map[string]string{
	"my-tickets/create": "POST", "my-tickets/find": "GET", "my-tickets/search": "GET", "my-tickets/reply": "POST", "my-tickets/resolve": "POST", "my-tickets/close": "POST", "my-tickets/reopen": "POST",
	"tickets/find": "GET", "tickets/search": "GET", "tickets/stats": "GET", "tickets/reply": "POST", "tickets/assign": "POST", "tickets/release": "POST", "tickets/triage": "POST", "tickets/resolve": "POST", "tickets/close": "POST", "tickets/reopen": "POST", "ticket-events/search": "GET",
}

func ticketError(w http.ResponseWriter, r *http.Request, e error) {
	var f t.Fault
	if !errors.As(e, &f) {
		unexpected(w, r)
		return
	}
	status := 400
	switch f {
	case t.Missing:
		status = 404
	case t.Forbidden, t.Denied:
		status = 403
	}
	serviceProblem(w, r, status, string(f), "Ticket request failed.", f.Error())
}
func WithTickets(next http.Handler, s t.Service, sessions identity.Store, profiles ReferralProfiles, verify CustomerVerifier, auth *BasketJWT, libraries ...*media.Service) http.Handler {
	parts := mediaParts{parts: make(map[string]*mediaPart)}
	owner := ownerSession(sessions)
	return catalogRecovery(func(w http.ResponseWriter, r *http.Request) {
		path := strings.ToLower(strings.TrimSuffix(r.URL.Path, "/"))
		op, ok := strings.CutPrefix(path, "/v1/api/")
		if !ok {
			op, ok = strings.CutPrefix(path, "/api/")
		}
		method := ticketRoutes[op]
		if len(libraries) > 0 {
			switch op {
			case "tickets/upload", "my-tickets/upload":
				method = "POST"
			case "tickets/download", "my-tickets/download":
				method = "GET"
			}
		}
		if !ok || method == "" {
			next.ServeHTTP(w, r)
			return
		}
		w.Header().Set("Cache-Control", "no-store")
		if catalogCORS(w, r) {
			return
		}
		if method != r.Method {
			w.Header().Set("Allow", method)
			w.WriteHeader(405)
			return
		}
		group, action, _ := strings.Cut(op, "/")
		ctx := r.Context()
		a := t.Actor{Staff: group != "my-tickets", Tenant: "local"}
		fail := func(e error) { ticketError(w, r, e) }
		challenge := "Bearer"
		if auth != nil {
			p, ch := auth.parseIdentity(r, tenantPolicyJWT)
			challenge = ch
			if ch == "" {
				perm := "ticketing.read"
				if method == "POST" {
					perm = "ticketing.write"
				}
				if !slices.Contains(p.Scopes, perm) && !slices.Contains(p.Permissions, perm) {
					fail(t.Forbidden)
					return
				}
				a.ID = p.Subject
				a.Name = p.DisplayName
				a.Tenant = p.Tenant
				a.Operator = a.Staff && (p.Role == "operator" || p.Role == "SuperAdmin")
				if a.Staff && !a.Operator && p.Role != "admin" && p.Role != "tenant-admin" {
					fail(t.Forbidden)
					return
				}
				if !a.Operator && strings.TrimSpace(a.Tenant) == "" {
					fail(t.Denied)
					return
				}
				if a.Operator && a.Tenant == "" {
					a.Tenant = "local"
				}
			}
		} else if a.Staff {
			if sessions != nil {
				if _, yes := owner(r); yes {
					if method == "POST" && r.Header.Get("X-Carvanak") != "1" {
						fail(t.Forbidden)
						return
					}
					a.ID = workerID(r)
					a.Name = "مدیر فروشگاه"
				}
			}
			if a.ID == "" && verify != nil {
				if _, yes := verify(r); yes {
					fail(t.Forbidden)
					return
				}
			}
		} else if verify != nil {
			if p, yes := verify(r); yes && p.VerifiedPhone != "" {
				id, _, e := profiles.BasketProfile(ctx, p.VerifiedPhone)
				if e != nil {
					fail(e)
					return
				}
				a.ID = id
				a.Name = "مشتری"
			}
		}
		if strings.TrimSpace(a.ID) == "" {
			w.Header().Set("WWW-Authenticate", challenge)
			w.WriteHeader(401)
			return
		}
		q := map[string]string{}
		for k, v := range r.URL.Query() {
			q[strings.ToLower(k)] = v[0]
		}
		if action == "upload" || action == "download" {
			id, err := uuid.Parse(q["id"])
			if err != nil {
				fail(t.Invalid)
				return
			}
			ticket, err := s.Store.FindTicket(ctx, a, id.String())
			if err != nil {
				fail(err)
				return
			}
			if action == "upload" {
				if auth == nil && r.Header.Get("X-Carvanak") != "1" {
					w.WriteHeader(403)
					return
				}
				finish := func(w http.ResponseWriter, r *http.Request) {
					uploadMedia(w, r, libraries[0], ticket.ID, strconv.FormatBool(a.Staff)+":"+a.ID)
				}
				if r.URL.Query().Has("part") {
					if !a.Staff || auth != nil {
						w.WriteHeader(403)
						return
					}
					size, e := strconv.ParseInt(q["total"], 10, 64)
					if e != nil || size > 8<<20 {
						w.WriteHeader(413)
						return
					}
					parts.receive(w, r, finish)
				} else {
					finish(w, r)
				}
				return
			}
			for _, m := range ticket.Messages {
				if (m.Attachment != nil && *m.Attachment == "media:"+q["file"]) || slices.Contains(m.Attachments, "media:"+q["file"]) {
					deliverMedia(w, r, libraries[0], q["file"], false, false, ticket.ID)
					return
				}
			}
			fail(t.Missing)
			return
		}
		if a.Staff && (action == "search" || action == "stats") {
			if auth != nil && !requiredInput(w, r, 0, "TenantId") {
				return
			}
			target := q["tenantid"]
			if target == "" && auth == nil {
				target = "local"
			}
			if strings.TrimSpace(target) == "" || len(target) > 512 {
				fail(t.Invalid)
				return
			}
			if target != a.Tenant && !a.Operator {
				fail(t.Denied)
				return
			}
			a.Tenant = target
		}
		respond := func(v any, e error) {
			if e != nil {
				fail(e)
				return
			}
			if auth != nil && method == "GET" {
				contractEnums(w, r, v, false)
				return
			}
			reply(w, 200, v)
		}
		if method == "GET" {
			switch action {
			case "find":
				if missingID(w, r, q["id"], "Id", "Id") {
					return
				}
				id, e := uuid.Parse(q["id"])
				if e != nil {
					fail(t.Invalid)
					return
				}
				find := s.Store.FindTicket
				if auth == nil && r.Header.Get("X-Carvanak") == "1" && (!a.Staff || q["view"] == "chat") {
					find = s.Store.ReadTicket
				}
				v, e := find(ctx, a, id.String())
				respond(map[string]any{"ticket": v, "messages": v.Messages}, e)
			case "stats":
				respond(s.Store.TicketStats(ctx, a, t.Filter{}))
			case "search":
				f := t.Filter{Page: 1, Size: 20, Preview: a.Staff && q["preview"] == "1"}
				for key, dest := range map[string]*int{"pagenumber": &f.Page, "pagesize": &f.Size} {
					if raw := q[key]; raw != "" {
						n, e := strconv.ParseInt(raw, 10, 32)
						if e != nil {
							fail(t.Invalid)
							return
						}
						*dest = int(n)
					}
				}
				if group == "ticket-events" {
					if raw := q["ticketid"]; raw != "" {
						id, e := uuid.Parse(raw)
						if e != nil {
							fail(t.Invalid)
							return
						}
						f.ID = id.String()
					}
					respond(s.Store.TicketEvents(ctx, a, f))
					return
				}
				f.Subject = q["query"]
				for key, dest := range map[string]*string{"status": &f.Status, "category": &f.Category, "priority": &f.Priority} {
					if !a.Staff && key != "status" {
						continue
					}
					if raw := q[key]; raw != "" {
						*dest = t.Enum(key, raw)
						if *dest == "" {
							fail(t.Invalid)
							return
						}
					}
				}
				if a.Staff {
					f.Assignee = q["assigneeid"]
					f.Owner = q["ownerid"]
					if raw := q["unassigned"]; raw != "" {
						b, e := strconv.ParseBool(raw)
						if e != nil {
							fail(t.Invalid)
							return
						}
						f.Unassigned = b
					}
				}
				respond(s.Store.Tickets(ctx, a, f))
			}
			return
		}
		if typ, _, _ := mime.ParseMediaType(r.Header.Get("Content-Type")); typ != "application/json" && !strings.HasSuffix(typ, "+json") {
			w.WriteHeader(415)
			return
		}
		if action == "create" && !requiredInput(w, r, 65536, "Message", "Subject") {
			return
		}
		if action == "reply" && !requiredInput(w, r, 65536, "Text") {
			return
		}
		var c t.Command
		var input struct {
			*t.Command
			Category json.RawMessage `json:"category"`
			Priority json.RawMessage `json:"priority"`
		}
		input.Command = &c
		dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 65536))
		if dec.Decode(&input) != nil || dec.Decode(new(any)) != io.EOF {
			fail(t.Invalid)
			return
		}
		for dest, raw := range map[*string]json.RawMessage{&c.Category: input.Category, &c.Priority: input.Priority} {
			if len(raw) == 0 {
				continue
			}
			if json.Unmarshal(raw, dest) != nil {
				var n int
				if json.Unmarshal(raw, &n) != nil {
					fail(t.Invalid)
					return
				}
				*dest = strconv.Itoa(n)
			}
		}
		if action == "assign" && auth == nil {
			c.AssigneeName = ""
			target := strings.TrimSpace(c.Assignee)
			if target == "" {
				target = a.ID
			}
			if target == "owner" && a.ID == "owner" {
				c.Assignee = ""
			} else {
				directory, ok := sessions.(identity.Candidates)
				if !ok {
					fail(t.Forbidden)
					return
				}
				choices, err := directory.EligibleStaff(ctx, "ticketing.write", target)
				if err != nil {
					w.WriteHeader(503)
					return
				}
				if len(choices) != 1 {
					fail(t.Forbidden)
					return
				}
				c.Assignee = choices[0].ID
				c.AssigneeName = choices[0].Name
				if c.AssigneeName == "" {
					c.AssigneeName = "پشتیبان"
				}
			}
		}
		c.Action = action
		if action != "create" {
			if missingID(w, r, c.ID, "Id", "Id") {
				return
			}
			id, e := uuid.Parse(c.ID)
			if e != nil || id == uuid.Nil {
				fail(t.Invalid)
				return
			}
			c.ID = id.String()
		}
		c.Internal = a.Staff && action == "reply" && c.Internal
		v, e := s.Execute(ctx, a, c)
		if e != nil {
			fail(e)
			return
		}
		switch action {
		case "create":
			reply(w, 200, map[string]any{"ticketId": v.ID, "number": v.Number})
		case "reply":
			reply(w, 200, map[string]any{"messageId": v.Messages[0].ID})
		default:
			w.WriteHeader(204)
		}
	})
}
