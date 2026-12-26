package sqlite

import (
	"carvanak/internal/notification"
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"github.com/google/uuid"
	"time"
)

const notificationSchema = `
CREATE TABLE notification_subscriptions(id TEXT PRIMARY KEY, endpoint TEXT UNIQUE NOT NULL, user_id TEXT, phone TEXT, document TEXT NOT NULL, revision INTEGER NOT NULL DEFAULT 1, active INTEGER NOT NULL DEFAULT 1, created INTEGER NOT NULL,last_used INTEGER);
CREATE INDEX notification_by_user ON notification_subscriptions(user_id) WHERE active=1;
CREATE INDEX notification_by_phone ON notification_subscriptions(phone) WHERE active=1;
CREATE TABLE notification_preferences(user_id TEXT PRIMARY KEY,document TEXT NOT NULL);
PRAGMA user_version=9;`

func (d DB) Subscribe(ctx context.Context, s notification.Subscription) (uuid.UUID, bool, error) {
	data, e := json.Marshal(s)
	if e != nil {
		return uuid.Nil, false, e
	}
	var id uuid.UUID
	var rev int
	e = d.QueryRowContext(ctx, `INSERT INTO notification_subscriptions(id,endpoint,user_id,phone,document,created) VALUES(?,?,?,?,?,?)
 ON CONFLICT(endpoint) DO UPDATE SET user_id=excluded.user_id,phone=excluded.phone,document=excluded.document,active=1,revision=revision+1
 WHERE user_id IS excluded.user_id AND (user_id IS NOT NULL OR phone=excluded.phone) RETURNING id,revision`, uuid.NewString(), s.Endpoint, s.User, s.Phone, string(data), time.Now().Unix()).Scan(&id, &rev)
	if errors.Is(e, sql.ErrNoRows) {
		return uuid.Nil, false, nil
	}
	return id, rev > 1, e
}
func (d DB) Unsubscribe(ctx context.Context, s notification.Subscription) (bool, error) {
	r, e := d.ExecContext(ctx, "DELETE FROM notification_subscriptions WHERE endpoint=? AND user_id IS ? AND (user_id IS NOT NULL OR phone=?)", s.Endpoint, s.User, s.Phone)
	if e != nil {
		return false, e
	}
	n, e := r.RowsAffected()
	return n > 0, e
}
func (d DB) ActiveSubscriptions(ctx context.Context, user *uuid.UUID, phone string) ([]notification.Subscription, error) {
	q := "SELECT document,id,revision FROM notification_subscriptions WHERE active=1"
	var args []any
	if user != nil {
		q += " AND user_id=?"
		args = append(args, user.String())
	} else if phone != "" {
		q += " AND phone=?"
		args = append(args, phone)
	}
	rows, e := d.QueryContext(ctx, q, args...)
	if e != nil {
		return nil, e
	}
	defer rows.Close()
	var out []notification.Subscription
	for rows.Next() {
		var data []byte
		var id uuid.UUID
		var rev int
		if e = rows.Scan(&data, &id, &rev); e != nil {
			return nil, e
		}
		var s notification.Subscription
		if e = json.Unmarshal(data, &s); e != nil {
			return nil, e
		}
		s.ID = id
		s.Revision = rev
		out = append(out, s)
	}
	return out, rows.Err()
}
func (d DB) RecordDelivery(ctx context.Context, s notification.Subscription, ok bool) error {
	_, e := d.ExecContext(ctx, "UPDATE notification_subscriptions SET active=?,last_used=CASE WHEN ? THEN ? ELSE last_used END WHERE id=? AND revision=?", ok, ok, time.Now().Unix(), s.ID.String(), s.Revision)
	return e
}
func (d DB) Preferences(ctx context.Context, id uuid.UUID) (*notification.Preferences, error) {
	var data []byte
	e := d.QueryRowContext(ctx, "SELECT document FROM notification_preferences WHERE user_id=?", id.String()).Scan(&data)
	if errors.Is(e, sql.ErrNoRows) {
		return nil, nil
	}
	if e != nil {
		return nil, e
	}
	var p notification.Preferences
	e = json.Unmarshal(data, &p)
	return &p, e
}
func (d DB) SavePreferences(ctx context.Context, p notification.Preferences) error {
	data, e := json.Marshal(p)
	if e != nil {
		return e
	}
	_, e = d.ExecContext(ctx, "INSERT INTO notification_preferences VALUES(?,?) ON CONFLICT(user_id) DO UPDATE SET document=excluded.document", p.User.String(), string(data))
	return e
}

func (d DB) PushCounts(ctx context.Context) (active, inactive int, err error) {
	err = d.QueryRowContext(ctx, "SELECT count(*) FILTER(WHERE active=1), count(*) FILTER(WHERE active=0) FROM notification_subscriptions").Scan(&active, &inactive)
	return
}
