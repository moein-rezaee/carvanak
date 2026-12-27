package sqlite

import (
	t "carvanak/internal/ticketing"
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"strconv"
	"strings"
	"time"
)

const ticketSchema = `
CREATE TABLE ticketing_numbers(tenant TEXT PRIMARY KEY,last INTEGER NOT NULL);
CREATE TABLE ticketing_tickets(id TEXT PRIMARY KEY,tenant TEXT NOT NULL,owner TEXT NOT NULL,number INTEGER NOT NULL,document TEXT NOT NULL CHECK(json_valid(document)),UNIQUE(tenant,number));
CREATE INDEX ticket_owner ON ticketing_tickets(tenant,owner,number);
CREATE TABLE ticketing_messages(seq INTEGER PRIMARY KEY,ticket TEXT NOT NULL REFERENCES ticketing_tickets(id),internal INTEGER NOT NULL,document TEXT NOT NULL CHECK(json_valid(document)));
CREATE INDEX ticket_conversation ON ticketing_messages(ticket,seq);
CREATE TABLE ticketing_events(seq INTEGER PRIMARY KEY,tenant TEXT NOT NULL,ticket TEXT NOT NULL REFERENCES ticketing_tickets(id),document TEXT NOT NULL CHECK(json_valid(document)));
CREATE INDEX ticket_audit ON ticketing_events(tenant,ticket,seq);
PRAGMA user_version=12;`

func ticketByID(ctx context.Context, tx *sql.Tx, a t.Actor, id string) (v t.Ticket, e error) {
	var raw []byte
	e = tx.QueryRowContext(ctx, "SELECT document FROM ticketing_tickets WHERE id=? AND (? OR (tenant=? AND owner=?))", id, a.Staff, a.Tenant, a.ID).Scan(&raw)
	if errors.Is(e, sql.ErrNoRows) {
		return v, t.Missing
	}
	if e == nil {
		e = json.Unmarshal(raw, &v)
		if e == nil && v.Tenant != a.Tenant && !a.Operator {
			return t.Ticket{}, t.Denied
		}
	}
	return
}
func (d DB) FindTicket(ctx context.Context, a t.Actor, id string) (v t.Ticket, e error) {
	return d.readConversation(ctx, a, id, false)
}
func (d DB) ReadTicket(ctx context.Context, a t.Actor, id string) (t.Ticket, error) {
	return d.readConversation(ctx, a, id, true)
}
func (d DB) readConversation(ctx context.Context, a t.Actor, id string, mark bool) (v t.Ticket, e error) {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return v, e
	}
	defer tx.Rollback()
	v, e = ticketByID(ctx, tx, a, id)
	if e != nil {
		return v, e
	}
	var last, opposite int64
	if mark {
		if e = tx.QueryRowContext(ctx, "SELECT coalesce(max(seq),0) FROM ticketing_seen WHERE ticket=? AND staff=?", id, !a.Staff).Scan(&opposite); e != nil {
			return v, e
		}
	}
	rows, e := tx.QueryContext(ctx, "SELECT seq,document FROM ticketing_messages WHERE ticket=? AND (? OR internal=0) ORDER BY seq", id, a.Staff)
	if e != nil {
		return v, e
	}
	defer rows.Close()
	for rows.Next() {
		var raw []byte
		var m t.Message
		if e = rows.Scan(&last, &raw); e != nil {
			return
		}
		if e = json.Unmarshal(raw, &m); e != nil {
			return
		}
		m.Read = mark && !m.Internal && (m.Author == "Support") == a.Staff && last <= opposite
		v.Messages = append(v.Messages, m)
	}
	if e = rows.Err(); e != nil || !mark || last == 0 {
		return v, e
	}
	_, e = tx.ExecContext(ctx, "INSERT INTO ticketing_seen(ticket,staff,reader,seq) VALUES(?,?,?,?) ON CONFLICT(ticket,staff,reader) DO UPDATE SET seq=excluded.seq WHERE excluded.seq>seq", id, a.Staff, a.ID, last)
	if e != nil {
		return v, e
	}
	return v, tx.Commit()
}
func (d DB) WriteTicket(ctx context.Context, a t.Actor, c t.Command) (v t.Ticket, e error) {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return v, e
	}
	defer tx.Rollback()
	if c.Action == "create" {
		e = tx.QueryRowContext(ctx, "INSERT INTO ticketing_numbers VALUES(?,1) ON CONFLICT(tenant) DO UPDATE SET last=last+1 RETURNING last", a.Tenant).Scan(&v.Number)
	} else {
		// Take the writer lock before checking state, including across processes.
		if _, e = tx.ExecContext(ctx, "UPDATE ticketing_tickets SET number=number WHERE 0"); e != nil {
			return
		}
		v, e = ticketByID(ctx, tx, a, c.ID)
	}
	if e != nil {
		return
	}
	change, e := v.Apply(a, c, time.Now().UTC())
	if e != nil || change.Event == nil {
		return v, e
	}
	raw, e := json.Marshal(v)
	if e != nil {
		return
	}
	if c.Action == "create" {
		_, e = tx.ExecContext(ctx, "INSERT INTO ticketing_tickets(id,tenant,owner,number,document) VALUES(?,?,?,?,?)", v.ID, a.Tenant, a.ID, v.Number, string(raw))
	} else {
		_, e = tx.ExecContext(ctx, "UPDATE ticketing_tickets SET document=? WHERE tenant=? AND id=?", string(raw), v.Tenant, v.ID)
	}
	if e != nil {
		return
	}
	if m := change.Message; m != nil {
		if m.Attachment != nil && strings.HasPrefix(*m.Attachment, "media:") {
			id := strings.TrimPrefix(*m.Attachment, "media:")
			if !strings.HasPrefix(id, "m_") {
				return v, t.Invalid
			}
			ids := []string{id}
			for i, key := range m.Attachments {
				if i > 0 {
					ids = append(ids, strings.TrimPrefix(key, "media:"))
				}
			}
			if err := replaceAssetRefs(ctx, tx, "message:"+m.ID, ids, v.ID, strconv.FormatBool(a.Staff)+":"+a.ID); err != nil {
				return v, t.Invalid
			}
		}
		data, err := json.Marshal(m)
		if err != nil {
			return v, err
		}
		if _, e = tx.ExecContext(ctx, "INSERT INTO ticketing_messages(ticket,internal,document) VALUES(?,?,?)", v.ID, m.Internal, string(data)); e != nil {
			return
		}
		v.Messages = []t.Message{*m}
	}
	event, e := json.Marshal(change.Event)
	if e != nil {
		return
	}
	if _, e = tx.ExecContext(ctx, "INSERT INTO ticketing_events(tenant,ticket,document) VALUES(?,?,?)", v.Tenant, v.ID, string(event)); e != nil {
		return
	}
	return v, tx.Commit()
}
func ticketFilter(a t.Actor, f t.Filter) (string, []any) {
	q := "FROM ticketing_tickets WHERE tenant=?"
	args := []any{a.Tenant}
	if !a.Staff {
		q += " AND owner=?"
		args = append(args, a.ID)
	}
	if text := strings.TrimLeft(strings.TrimSpace(f.Subject), "#"); text != "" {
		n, _ := strconv.Atoi(text)
		q += " AND (instr(lower(json_extract(document,'$.subject')),lower(?))>0 OR number=?)"
		args = append(args, text, n)
	}
	if f.Unassigned {
		q += " AND json_extract(document,'$.assigneeId') IS NULL"
	}
	for k, v := range map[string]string{"ownerId": f.Owner, "status": f.Status, "category": f.Category, "priority": f.Priority, "assigneeId": f.Assignee, "orderId": f.Order} {
		if v != "" {
			q += " AND json_extract(document,'$." + k + "')=?"
			args = append(args, v)
		}
	}
	return q, args
}
func ticketPage[T any](ctx context.Context, d DB, f t.Filter, q, sort string, args []any, preview bool, reader string) (t.Page[T], error) {
	p := t.Page[T]{Items: []T{}}
	f.Page = max(1, f.Page)
	f.Size = min(100, max(1, f.Size))
	if f.Page > 2147483647 {
		return p, t.Invalid
	}
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return p, e
	}
	defer tx.Rollback()
	if e = tx.QueryRowContext(ctx, "SELECT count(*) "+q, args...).Scan(&p.Total); e != nil {
		return p, e
	}
	projection := "document"
	if preview {
		args = append([]any{reader}, args...)
		projection = "json_set(document, '$.unread', (SELECT count(*) FROM ticketing_messages m WHERE m.ticket=ticketing_tickets.id AND m.internal=0 AND json_extract(m.document,'$.author')<>'Support' AND m.seq>coalesce((SELECT seq FROM ticketing_seen WHERE ticket=ticketing_tickets.id AND staff=1 AND reader=?),0)), '$.lastText', (SELECT substr(json_extract(m.document, '$.text'),1,160) FROM ticketing_messages m WHERE m.ticket=ticketing_tickets.id ORDER BY m.seq DESC LIMIT 1))"
	}
	rows, e := tx.QueryContext(ctx, "SELECT "+projection+" "+q+" ORDER BY "+sort+" DESC LIMIT ? OFFSET ?", append(args, f.Size, (f.Page-1)*f.Size)...)
	if e != nil {
		return p, e
	}
	defer rows.Close()
	for rows.Next() {
		var raw []byte
		var item T
		if e = rows.Scan(&raw); e != nil {
			return p, e
		}
		if e = json.Unmarshal(raw, &item); e != nil {
			return p, e
		}
		p.Items = append(p.Items, item)
	}
	return p, rows.Err()
}
func (d DB) Tickets(ctx context.Context, a t.Actor, f t.Filter) (t.Page[t.Ticket], error) {
	q, args := ticketFilter(a, f)
	return ticketPage[t.Ticket](ctx, d, f, q, "number", args, a.Staff && f.Preview, a.ID)
}
func (d DB) TicketEvents(ctx context.Context, a t.Actor, f t.Filter) (t.Page[t.Event], error) {
	if !a.Staff {
		return t.Page[t.Event]{}, t.Forbidden
	}
	q := "FROM ticketing_events WHERE tenant=?"
	args := []any{a.Tenant}
	if f.ID != "" {
		q += " AND ticket=?"
		args = append(args, f.ID)
	}
	return ticketPage[t.Event](ctx, d, f, q, "seq", args, false, "")
}
func (d DB) TicketStats(ctx context.Context, a t.Actor, f t.Filter) (out t.Stats, e error) {
	if !a.Staff {
		return out, t.Forbidden
	}
	q, args := ticketFilter(a, f)
	rows, e := d.QueryContext(ctx, "SELECT json_extract(document,'$.status'),count(*),sum(json_extract(document,'$.assigneeId') IS NULL) "+q+" GROUP BY 1", args...)
	if e != nil {
		return out, e
	}
	defer rows.Close()
	for rows.Next() {
		var status string
		var count, free int
		if e = rows.Scan(&status, &count, &free); e != nil {
			return
		}
		switch status {
		case "Open":
			out.Open = count
		case t.Support:
			out.Support = count
		case t.Customer:
			out.Customer = count
		case t.Resolved:
			out.Resolved = count
			continue
		case t.Closed:
			out.Closed = count
			continue
		}
		out.Unassigned += free
	}
	return out, rows.Err()
}
