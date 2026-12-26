package sqlite

import (
	r "carvanak/internal/referral"
	"context"
	"encoding/json"
)

func referralPage[T any](ctx context.Context, d DB, f r.Filter, from string, args ...any) (r.Page[T], error) {
	page := r.Page[T]{Page: f.Page, Size: f.Size, Items: []T{}}
	if f.Page < 1 || f.Size < 1 || f.Size > 100 || f.Page > 1000000 {
		return page, r.Invalid
	}
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return page, e
	}
	defer tx.Rollback()
	if e = tx.QueryRowContext(ctx, "SELECT count(*) "+from, args...).Scan(&page.Total); e != nil {
		return page, e
	}
	rows, e := tx.QueryContext(ctx, "SELECT document "+from+" ORDER BY rowid DESC LIMIT ? OFFSET ?", append(args, f.Size, (f.Page-1)*f.Size)...)
	if e != nil {
		return page, e
	}
	defer rows.Close()
	for rows.Next() {
		var v T
		var raw []byte
		if e = rows.Scan(&raw); e != nil {
			return page, e
		}
		if e = json.Unmarshal(raw, &v); e != nil {
			return page, e
		}
		page.Items = append(page.Items, v)
	}
	return page, rows.Err()
}
func (d DB) ReferralTypes(ctx context.Context, f r.Filter) (r.Page[r.Type], error) {
	q := "FROM referral_types"
	if f.Owner != "" {
		q += " WHERE json_extract(document,'$.active')=1"
	}
	return referralPage[r.Type](ctx, d, f, q)
}
func (d DB) Members(ctx context.Context, f r.Filter) (r.Page[r.Member], error) {
	return referralPage[r.Member](ctx, d, f, "FROM referral_referrers WHERE (?='' OR owner COLLATE BINARY=?) AND (?='' OR id=?)", f.Owner, f.Owner, f.MemberID, f.MemberID)
}
func attributionQuery(f r.Filter) (string, []any) {
	q := "FROM referral_attributions WHERE 1=1"
	var args []any
	if f.Owner != "" {
		q += " AND member IN (SELECT id FROM referral_referrers WHERE owner COLLATE BINARY=?)"
		args = append(args, f.Owner)
	}
	if f.MemberID != "" {
		q += " AND member=?"
		args = append(args, f.MemberID)
	}
	if f.Status != "" {
		q += " AND status=?"
		args = append(args, f.Status)
	}
	return q, args
}
func (d DB) Attributions(ctx context.Context, f r.Filter) (r.Page[r.Attribution], error) {
	q, args := attributionQuery(f)
	return referralPage[r.Attribution](ctx, d, f, q, args...)
}
func (d DB) ReferralSummary(ctx context.Context, f r.Filter) (out r.Summary, e error) {
	q, args := attributionQuery(f)
	rows, e := d.QueryContext(ctx, "SELECT document "+q, args...)
	if e != nil {
		return out, e
	}
	defer rows.Close()
	for rows.Next() {
		var a r.Attribution
		var raw []byte
		if e = rows.Scan(&raw); e != nil {
			return
		}
		if e = json.Unmarshal(raw, &a); e != nil {
			return
		}
		target := &out.Accrued
		switch a.Status {
		case "cancelled":
			target = &out.Cancelled
		case "settled":
			target = &out.Settled
		}
		target.Decimal = target.Add(a.Commission.Decimal)
		out.Count++
	}
	return out, rows.Err()
}
