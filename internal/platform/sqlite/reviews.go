package sqlite

import (
	"carvanak/internal/reviews"
	"context"
	"github.com/google/uuid"
)

func (d DB) Submit(c context.Context, u string, r reviews.Review) error {
	_, e := d.ExecContext(c, `INSERT INTO reviews_entries(public_id,subject,item,stars,body,state) VALUES(?,?,?,?,?,'pending') ON CONFLICT(subject,item) DO UPDATE SET public_id=excluded.public_id,stars=excluded.stars,body=excluded.body,state='pending'`, uuid.NewString(), u, r.Item, r.Stars, r.Text)
	return e
}
func (d DB) RemoveOpinion(c context.Context, u, item string) error {
	_, e := d.ExecContext(c, "DELETE FROM reviews_entries WHERE subject=? AND item=?", u, item)
	return e
}
func (d DB) Moderate(c context.Context, id string, approve bool) (bool, error) {
	state := "rejected"
	if approve {
		state = "approved"
	}
	r, e := d.ExecContext(c, "UPDATE reviews_entries SET state=? WHERE public_id=? AND state='pending'", state, id)
	if e != nil {
		return false, e
	}
	n, e := r.RowsAffected()
	return n > 0, e
}
func (d DB) Opinions(c context.Context, item, u string) ([]reviews.Review, error) {
	q := "SELECT public_id,item,stars,body,state FROM reviews_entries WHERE "
	args := []any{}
	switch {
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
		if e = rows.Scan(&r.ID, &r.Item, &r.Stars, &r.Text, &r.State); e != nil {
			return nil, e
		}
		out = append(out, r)
	}
	return out, rows.Err()
}
