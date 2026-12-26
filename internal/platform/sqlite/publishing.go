package sqlite

import (
	"carvanak/internal/content"
	"carvanak/internal/media"
	"carvanak/internal/navigation"
	"context"
	"database/sql"
	"encoding/json"
)

const contentDDL = `
CREATE TABLE content_entries(internal_id INTEGER PRIMARY KEY,id TEXT NOT NULL UNIQUE, document TEXT NOT NULL CHECK(json_valid(document) AND document->>'id'=id),body TEXT NOT NULL);
CREATE UNIQUE INDEX content_path ON content_entries(json_extract(document,'$.kind'),json_extract(document,'$.slug'));
`
const navigationDDL = `CREATE TABLE navigation_items(internal_id INTEGER PRIMARY KEY,id TEXT NOT NULL UNIQUE,document TEXT NOT NULL CHECK(json_valid(document) AND document->>'id'=id));
CREATE INDEX navigation_target ON navigation_items(json_extract(document,'$.target'));
`
const publishingSchema = contentDDL + navigationDDL + "PRAGMA user_version=19;"

type publishingReader interface {
	QueryContext(context.Context, string, ...any) (*sql.Rows, error)
}

func entries(ctx context.Context, r publishingReader, slug string) ([]content.Entry, error) {
	rows, e := r.QueryContext(ctx, `SELECT document,CASE WHEN ?='*' OR document->>'slug'=? THEN body ELSE '' END FROM content_entries ORDER BY document->>'position',internal_id`, slug, slug)
	if e != nil {
		return nil, e
	}
	defer rows.Close()
	list := []content.Entry{}
	for rows.Next() {
		var v content.Entry
		var doc []byte
		var body string
		if e = rows.Scan(&doc, &body); e != nil {
			return nil, e
		}
		if e = json.Unmarshal(doc, &v); e != nil {
			return nil, e
		}
		v.Body = body
		list = append(list, v)
	}
	return list, rows.Err()
}
func (d DB) Entries(ctx context.Context, slug string) ([]content.Entry, error) {
	return entries(ctx, d, slug)
}
func menuItems(ctx context.Context, r publishingReader) ([]navigation.Item, error) {
	rows, e := r.QueryContext(ctx, `SELECT document FROM navigation_items ORDER BY document->>'position',internal_id`)
	if e != nil {
		return nil, e
	}
	defer rows.Close()
	list := []navigation.Item{}
	for rows.Next() {
		var v navigation.Item
		var doc []byte
		if e = rows.Scan(&doc); e != nil {
			return nil, e
		}
		if e = json.Unmarshal(doc, &v); e != nil {
			return nil, e
		}
		list = append(list, v)
	}
	return list, rows.Err()
}
func (d DB) MenuItems(ctx context.Context) ([]navigation.Item, error) { return menuItems(ctx, d) }
func (d DB) EditContent(ctx context.Context, change func([]content.Entry) (content.Entry, bool, error)) error {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	if _, e = tx.ExecContext(ctx, "UPDATE content_entries SET id=id WHERE 0"); e != nil {
		return e
	}
	list, e := entries(ctx, tx, "")
	if e != nil {
		return e
	}
	v, remove, e := change(list)
	if e != nil {
		return e
	}
	var assets []string
	if remove {
		// Recheck after taking the SQLite writer lock, including concurrent processes.
		var used bool
		present, err := hasTable(tx, "navigation_items")
		if err != nil {
			return err
		}
		if present {
			if err := tx.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM navigation_items WHERE json_extract(document,'$.target')=?)", v.ID).Scan(&used); err != nil {
				return err
			}
		}
		if used {
			return content.Conflict
		}
		_, e = tx.ExecContext(ctx, "DELETE FROM content_entries WHERE id=?", v.ID)
	} else {
		body := v.Body
		v.Body = ""
		doc, err := json.Marshal(v)
		if err != nil {
			return err
		}
		_, e = tx.ExecContext(ctx, "INSERT INTO content_entries(id,document,body) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET document=excluded.document,body=excluded.body", v.ID, string(doc), body)
		assets = []string{v.Image, v.Mobile}
	}
	if e != nil {
		return e
	}
	if e = replaceAssetRefs(ctx, tx, "content:"+v.ID, assets, "", ""); e == media.Invalid {
		return content.Invalid
	} else if e != nil {
		return e
	}
	return tx.Commit()
}
func (d DB) EditMenu(ctx context.Context, change func([]navigation.Item) (navigation.Item, bool, error)) error {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	if _, e = tx.ExecContext(ctx, "UPDATE navigation_items SET id=id WHERE 0"); e != nil {
		return e
	}
	list, e := menuItems(ctx, tx)
	if e != nil {
		return e
	}
	v, remove, e := change(list)
	if e != nil {
		return e
	}
	var assets []string
	if remove {
		_, e = tx.ExecContext(ctx, "DELETE FROM navigation_items WHERE id=?", v.ID)
	} else {
		switch v.Kind {
		case "topic", "article", "page", "collection":
			var live bool
			if err := tx.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM content_entries WHERE id=?)", v.Target).Scan(&live); err != nil {
				return err
			}
			if !live {
				return navigation.Invalid
			}
		}
		doc, err := json.Marshal(v)
		if err != nil {
			return err
		}
		_, e = tx.ExecContext(ctx, "INSERT INTO navigation_items(id,document) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET document=excluded.document", v.ID, string(doc))
		assets = []string{v.Image, v.Icon}
	}
	if e != nil {
		return e
	}
	if e = replaceAssetRefs(ctx, tx, "navigation:"+v.ID, assets, "", ""); e == media.Invalid {
		return navigation.Invalid
	} else if e != nil {
		return e
	}
	return tx.Commit()
}
