package sqlite

import (
	"carvanak/internal/wishlist"
	"context"
	"encoding/json"
)

func (d DB) Favorites(c context.Context, u string) ([]string, error) {
	rows, e := d.QueryContext(c, "SELECT item FROM wishlist_items WHERE subject=? ORDER BY id DESC", u)
	if e != nil {
		return nil, e
	}
	defer rows.Close()
	out := []string{}
	for rows.Next() {
		var id string
		if e = rows.Scan(&id); e != nil {
			return nil, e
		}
		out = append(out, id)
	}
	return out, rows.Err()
}
func (d DB) Favorite(c context.Context, u, id string, on bool) (bool, error) {
	if !on {
		_, e := d.ExecContext(c, "DELETE FROM wishlist_items WHERE subject=? AND item=?", u, id)
		return true, e
	}
	r, e := d.ExecContext(c, `INSERT INTO wishlist_items(subject,item) SELECT ?,? WHERE (SELECT count(*) FROM wishlist_items WHERE subject=?)<? OR EXISTS(SELECT 1 FROM wishlist_items WHERE subject=? AND item=?) ON CONFLICT(subject,item) DO UPDATE SET item=excluded.item`, u, id, u, wishlist.Limit, u, id)
	if e != nil {
		return false, e
	}
	n, e := r.RowsAffected()
	return n > 0, e
}

func (d DB) PopularWishes(ctx context.Context, offset int) ([]string, []int, error) {
	rows, err := d.QueryContext(ctx, "SELECT item,count(*) AS n FROM wishlist_items GROUP BY item ORDER BY n DESC,item LIMIT 51 OFFSET ?", offset)
	if err != nil {
		return nil, nil, err
	}
	defer rows.Close()
	var ids []string
	var counts []int
	for rows.Next() {
		var id string
		var n int
		if err = rows.Scan(&id, &n); err != nil {
			return nil, nil, err
		}
		ids = append(ids, id)
		counts = append(counts, n)
	}
	return ids, counts, rows.Err()
}

// WishCounts returns counts for one visible page without exposing customer data.
func (d DB) WishCounts(ctx context.Context, ids []string) (map[string]int, error) {
	raw, e := json.Marshal(ids)
	if e != nil {
		return nil, e
	}
	rows, e := d.QueryContext(ctx, "SELECT item,count(*) FROM wishlist_items WHERE item IN (SELECT value FROM json_each(?)) GROUP BY item", string(raw))
	if e != nil {
		return nil, e
	}
	defer rows.Close()
	out := map[string]int{}
	for rows.Next() {
		var id string
		var n int
		if e = rows.Scan(&id, &n); e != nil {
			return nil, e
		}
		out[id] = n
	}
	return out, rows.Err()
}
