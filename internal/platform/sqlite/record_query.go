package sqlite

import (
	"carvanak/internal/shared/plugins"
	"context"
	"encoding/json"
)

// Only the signed guest chooses field names. Every JSON path is a bound value.
func (d DB) QueryRecords(ctx context.Context, id string, q plugins.RecordQuery) (json.RawMessage, error) {
	tx, err := d.BeginTx(ctx, nil)
	if err != nil {
		return nil, err
	}
	defer tx.Rollback()
	where := ` FROM core_plugin_data WHERE package_id>=? AND package_id<? AND version>=0
 AND (?='' OR instr(lower(json_extract(CAST(document AS TEXT),?)),lower(?))>0)
 AND (?='' OR json_extract(CAST(document AS TEXT),?)=?)`
	args := []any{id + ":", id + ";", q.Search, "$." + q.SearchField, q.Search, q.Filter, "$." + q.FilterField, q.Filter}
	var total int
	if err = tx.QueryRowContext(ctx, "SELECT count(*)"+where, args...).Scan(&total); err != nil {
		return nil, err
	}
	order := " ASC"
	if q.Desc {
		order = " DESC"
	}
	rows, err := tx.QueryContext(ctx, "SELECT document"+where+" ORDER BY json_extract(CAST(document AS TEXT),?) COLLATE NOCASE"+order+",package_id LIMIT ? OFFSET ?", append(args, "$."+q.Order, q.Size, (q.Page-1)*q.Size)...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	items := []json.RawMessage{}
	for rows.Next() {
		var b []byte
		if err = rows.Scan(&b); err != nil {
			return nil, err
		}
		items = append(items, b)
	}
	if err = rows.Err(); err != nil {
		return nil, err
	}
	return json.Marshal(map[string]any{"items": items, "total": total, "page": q.Page, "size": q.Size})
}
