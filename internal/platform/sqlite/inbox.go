package sqlite

import (
	"carvanak/internal/notification"
	"context"
	"database/sql"
	"github.com/google/uuid"
)

const inboxDDL = `
CREATE TABLE IF NOT EXISTS notification_inbox(id TEXT UNIQUE NOT NULL,phone TEXT NOT NULL,kind TEXT NOT NULL,body TEXT NOT NULL,seen INTEGER DEFAULT 0,created INTEGER DEFAULT(unixepoch()));
CREATE INDEX IF NOT EXISTS notification_owner ON notification_inbox(phone,created DESC);
CREATE TABLE IF NOT EXISTS notification_channels(phone TEXT PRIMARY KEY,sms INTEGER NOT NULL,push INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS notification_muted(phone TEXT PRIMARY KEY);`

func (d DB) Notify(ctx context.Context, p, k, b string) error {
	_, e := d.ExecContext(ctx, "INSERT INTO notification_inbox(id,phone,kind,body) SELECT ?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM notification_muted WHERE phone=?)", uuid.NewString(), p, k, b, p)
	return e
}
func (d DB) Notices(ctx context.Context, p string, page int) ([]notification.Notice, bool, error) {
	var muted bool
	if e := d.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM notification_muted WHERE phone=?)", p).Scan(&muted); e != nil {
		return nil, false, e
	}
	rows, e := d.QueryContext(ctx, "SELECT id,kind,body,seen,created FROM notification_inbox WHERE phone=? ORDER BY created DESC,rowid DESC LIMIT 21 OFFSET ?", p, (page-1)*20)
	if e != nil {
		return nil, false, e
	}
	defer rows.Close()
	list := []notification.Notice{}
	for rows.Next() {
		var n notification.Notice
		if e = rows.Scan(&n.ID, &n.Kind, &n.Body, &n.Read, &n.At); e != nil {
			return nil, false, e
		}
		list = append(list, n)
	}
	return list, !muted, rows.Err()
}
func (d DB) ReadNotice(ctx context.Context, p, id string) (bool, error) {
	r, e := d.ExecContext(ctx, "UPDATE notification_inbox SET seen=1 WHERE phone=? AND id=?", p, id)
	if e != nil {
		return false, e
	}
	n, e := r.RowsAffected()
	return n == 1, e
}
func (d DB) SetInbox(ctx context.Context, p string, on bool) error {
	q := "INSERT OR IGNORE INTO notification_muted VALUES(?)"
	if on {
		q = "DELETE FROM notification_muted WHERE phone=?"
	}
	_, e := d.ExecContext(ctx, q, p)
	return e
}
func (d DB) Channels(ctx context.Context, p string) (notification.Channels, error) {
	var c notification.Channels
	e := d.QueryRowContext(ctx, "SELECT sms,push FROM notification_channels WHERE phone=?", p).Scan(&c.SMS, &c.Push)
	if e == sql.ErrNoRows {
		return notification.Channels{SMS: true, Push: true}, nil
	}
	return c, e
}
func (d DB) SetChannels(ctx context.Context, p string, c notification.Channels) error {
	_, e := d.ExecContext(ctx, "INSERT INTO notification_channels VALUES(?,?,?) ON CONFLICT(phone) DO UPDATE SET sms=excluded.sms,push=excluded.push", p, c.SMS, c.Push)
	return e
}
