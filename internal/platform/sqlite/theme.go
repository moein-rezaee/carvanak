package sqlite

import (
	"carvanak/internal/theme"
	"context"
	"database/sql"
	"encoding/json"
)

const themeSchema = `
CREATE TABLE theme_packages(internal_id INTEGER PRIMARY KEY,id TEXT UNIQUE NOT NULL,slug TEXT NOT NULL,name TEXT NOT NULL,version TEXT NOT NULL,layout TEXT NOT NULL,css TEXT NOT NULL,UNIQUE(slug,version));
CREATE TABLE theme_state(singleton INTEGER PRIMARY KEY CHECK(singleton=1),active TEXT NOT NULL,previous TEXT NOT NULL,revision INTEGER NOT NULL);
INSERT INTO theme_state VALUES(1,'builtin','',0);
PRAGMA user_version=20;`

func (d DB) Themes(c context.Context) (s theme.State, e error) {
	rows, e := d.QueryContext(c, `SELECT active,previous,revision,coalesce(id,''),coalesce(slug,''),coalesce(name,''),coalesce(version,'') FROM theme_state LEFT JOIN theme_packages ON true ORDER BY internal_id DESC`)
	if e != nil {
		return s, e
	}
	defer rows.Close()
	s.Themes = []theme.Info{}
	for rows.Next() {
		var i theme.Info
		if e = rows.Scan(&s.Active, &s.Previous, &s.Revision, &i.ID, &i.Key, &i.Name, &i.Version); e != nil {
			return s, e
		}
		if i.ID != "" {
			i.API = 1
			i.Assets = []string{"style.css"}
			s.Themes = append(s.Themes, i)
		}
	}
	return s, rows.Err()
}
func (d DB) Theme(c context.Context, id string) (b theme.Bundle, e error) {
	e = d.QueryRowContext(c, `SELECT id,slug,name,version,layout,css FROM theme_packages WHERE id=CASE WHEN ?='' THEN (SELECT active FROM theme_state) ELSE ? END`, id, id).Scan(&b.ID, &b.Key, &b.Name, &b.Version, &b.Layout, &b.CSS)
	if e == sql.ErrNoRows {
		return b, theme.Missing
	}
	b.API = 1
	b.Assets = []string{"style.css"}
	return
}
func changed(r sql.Result, e error) error {
	if e != nil {
		return e
	}
	n, e := r.RowsAffected()
	if e == nil && n != 1 {
		return theme.Conflict
	}
	return e
}
func (d DB) AddTheme(c context.Context, b theme.Bundle) error {
	return changed(d.ExecContext(c, `INSERT INTO theme_packages(id,slug,name,version,layout,css) VALUES(?,?,?,?,?,?) ON CONFLICT(slug,version) DO NOTHING`, b.ID, b.Key, b.Name, b.Version, b.Layout, b.CSS))
}
func (d DB) SwitchTheme(c context.Context, id string, rev int64) error {
	return changed(d.ExecContext(c, `UPDATE theme_state SET previous=active,active=?,revision=revision+1 WHERE revision=? AND (?='builtin' OR EXISTS(SELECT 1 FROM theme_packages WHERE id=?))`, id, rev, id, id))
}

const homeSchema = `ALTER TABLE theme_state ADD COLUMN home TEXT NOT NULL DEFAULT '' CHECK(home='' OR json_valid(home));
ALTER TABLE theme_state ADD COLUMN home_revision INTEGER NOT NULL DEFAULT 0;
PRAGMA user_version=21;`

func (d DB) Home(c context.Context) (theme.Home, error) {
	var raw string
	var h theme.Home
	if e := d.QueryRowContext(c, "SELECT home,home_revision FROM theme_state WHERE singleton=1").Scan(&raw, &h.Revision); e != nil {
		return h, e
	}
	if raw == "" {
		return theme.DefaultHome(), nil
	}
	e := json.Unmarshal([]byte(raw), &h.Sections)
	return h, e
}
func (d DB) SetHome(c context.Context, h theme.Home) error {
	raw, e := json.Marshal(h.Sections)
	if e != nil {
		return e
	}
	return changed(d.ExecContext(c, "UPDATE theme_state SET home=?,home_revision=home_revision+1 WHERE singleton=1 AND home_revision=?", string(raw), h.Revision))
}
