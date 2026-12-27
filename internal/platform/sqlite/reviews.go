package sqlite

import (
	"carvanak/internal/reviews"
	"context"
	"github.com/google/uuid"
)

func (d DB) Submit(c context.Context, u string, r reviews.Review) error {
	_, e := d.ExecContext(c, `INSERT INTO reviews_entries(public_id,subject,item,body,state) VALUES(?,?,?,?,'pending') ON CONFLICT(subject,item) DO UPDATE SET public_id=excluded.public_id,body=excluded.body,staff_reply='',state='pending'`, uuid.NewString(), u, r.Item, r.Text)
	return e
}
func (d DB) RemoveOpinion(c context.Context, u, item string) error {
	_, e := d.ExecContext(c, "DELETE FROM reviews_entries WHERE subject=? AND item=?", u, item)
	return e
}
func (d DB) ReplyPending(c context.Context, id, answer string) (bool, error) {
	r, e := d.ExecContext(c, "UPDATE reviews_entries SET staff_reply=? WHERE public_id=? AND state='pending'", answer, id)
	if e != nil {
		return false, e
	}
	n, e := r.RowsAffected()
	return n > 0, e
}
func (d DB) Moderate(c context.Context, id string, approve bool) (bool, error) {
	return d.ModerateWithReply(c, id, approve, "")
}
func (d DB) ModerateWithReply(c context.Context, id string, approve bool, answer string) (bool, error) {
	state := "rejected"
	if approve {
		state = "approved"
	}
	r, e := d.ExecContext(c, "UPDATE reviews_entries SET state=?,staff_reply=coalesce(nullif(?,''),staff_reply) WHERE public_id=? AND state='pending'", state, answer, id)
	if e != nil {
		return false, e
	}
	n, e := r.RowsAffected()
	return n > 0, e
}
func (d DB) Opinions(c context.Context, item, u string) ([]reviews.Review, error) {
	return d.opinions(c, item, u, "")
}
func (d DB) PendingOpinions(c context.Context, key string) ([]reviews.Review, error) {
	return d.opinions(c, "", "", key)
}
func (d DB) opinions(c context.Context, item, u, key string) ([]reviews.Review, error) {
	q := "SELECT public_id,item,body,state,subject,staff_reply FROM reviews_entries WHERE "
	args := []any{}
	switch {
	case key != "":
		q += "state='pending' AND item=? ORDER BY id LIMIT 100"
		args = []any{key}
	case item == "":
		q += "state='pending' ORDER BY id LIMIT 100"
	case u != "":
		q += "subject=? AND item=?"
		args = []any{u, item}
	default:
		q += "item=? AND state='approved' ORDER BY id DESC LIMIT 50"
		args = []any{item}
	}
	rows, e := d.QueryContext(c, q, args...)
	if e != nil {
		return nil, e
	}
	defer rows.Close()
	out := []reviews.Review{}
	for rows.Next() {
		var r reviews.Review
		if e = rows.Scan(&r.ID, &r.Item, &r.Text, &r.State, &r.Subject, &r.Reply); e != nil {
			return nil, e
		}
		out = append(out, r)
	}
	return out, rows.Err()
}
