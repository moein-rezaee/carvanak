package sqlite

import (
	"carvanak/internal/ratings"
	"context"
	"database/sql"
	"github.com/google/uuid"
)

const ratingsSchema = `
CREATE TABLE IF NOT EXISTS ratings_votes(id INTEGER PRIMARY KEY, public_id TEXT NOT NULL UNIQUE,kind TEXT NOT NULL,target TEXT NOT NULL,subject TEXT NOT NULL,stars INTEGER NOT NULL CHECK(stars BETWEEN 1 AND 5),state TEXT NOT NULL CHECK(state IN ('pending','approved','rejected')),UNIQUE(kind,target,subject));
CREATE INDEX IF NOT EXISTS ratings_summary ON ratings_votes(kind,target,state,stars);
CREATE INDEX IF NOT EXISTS ratings_queue ON ratings_votes(state,id);`

// Preserve previously moderated votes, including when the module is disabled.
const splitRatings = `
INSERT INTO ratings_votes(public_id,kind,target,subject,stars,state)
SELECT lower(hex(randomblob(16))),'product',item,subject,stars,state FROM reviews_entries;
ALTER TABLE reviews_entries DROP COLUMN stars;
PRAGMA user_version=24;`

func (d DB) Rate(c context.Context, t ratings.Target, u string, n int) error {
	_, e := d.ExecContext(c, `INSERT INTO ratings_votes(public_id,kind,target,subject,stars,state) VALUES(?,?,?,?,?,'pending') ON CONFLICT(kind,target,subject) DO UPDATE SET public_id=excluded.public_id,stars=excluded.stars,state='pending'`, uuid.NewString(), t.Kind, t.Key, u, n)
	return e
}
func (d DB) Withdraw(c context.Context, t ratings.Target, u string) error {
	_, e := d.ExecContext(c, "DELETE FROM ratings_votes WHERE kind=? AND target=? AND subject=?", t.Kind, t.Key, u)
	return e
}
func (d DB) Score(c context.Context, t ratings.Target, u string) (s ratings.Summary, e error) {
	var id, state sql.NullString
	var stars sql.NullInt64
	e = d.QueryRowContext(c, `SELECT a.n,a.mean,v.public_id,v.stars,v.state FROM (SELECT count(*) n,coalesce(avg(stars),0) mean FROM ratings_votes WHERE kind=?1 AND target=?2 AND state='approved') a LEFT JOIN ratings_votes v ON v.kind=?1 AND v.target=?2 AND v.subject=?3 AND ?3<>''`, t.Kind, t.Key, u).Scan(&s.Count, &s.Average, &id, &stars, &state)
	if id.Valid {
		s.Mine = &ratings.Vote{Target: t, ID: id.String, Stars: int(stars.Int64), State: state.String}
	}
	return
}
func (d DB) PendingRatings(c context.Context, item string) ([]ratings.Vote, error) {
	rows, e := d.QueryContext(c, "SELECT public_id,kind,target,stars,state FROM ratings_votes WHERE state='pending' AND (?='' OR (kind='product' AND target=?)) ORDER BY id LIMIT 100", item, item)
	if e != nil {
		return nil, e
	}
	defer rows.Close()
	out := []ratings.Vote{}
	for rows.Next() {
		var v ratings.Vote
		if e = rows.Scan(&v.ID, &v.Kind, &v.Key, &v.Stars, &v.State); e != nil {
			return nil, e
		}
		out = append(out, v)
	}
	return out, rows.Err()
}
func (d DB) DecideRating(c context.Context, id string, approve bool) (bool, error) {
	state := "rejected"
	if approve {
		state = "approved"
	}
	r, e := d.ExecContext(c, "UPDATE ratings_votes SET state=? WHERE public_id=? AND state='pending'", state, id)
	if e != nil {
		return false, e
	}
	n, e := r.RowsAffected()
	return n > 0, e
}
