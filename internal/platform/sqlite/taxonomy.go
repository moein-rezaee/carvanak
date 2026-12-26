package sqlite

import (
	"carvanak/internal/catalog"
	"context"
	"database/sql"
	"encoding/json"
	"slices"
	"strconv"
)

const taxonomySchema = `
CREATE TABLE catalog_terms(
 id INTEGER PRIMARY KEY AUTOINCREMENT,kind TEXT NOT NULL CHECK(kind IN ('category','brand','attribute')),
 parent INTEGER REFERENCES catalog_terms(id) ON DELETE RESTRICT,
 name TEXT NOT NULL,slug TEXT NOT NULL,position INTEGER NOT NULL,image TEXT NOT NULL,icon TEXT NOT NULL,
 type TEXT NOT NULL,options TEXT NOT NULL,revision INTEGER NOT NULL,UNIQUE(kind,slug));
CREATE INDEX catalog_terms_parent ON catalog_terms(parent,position,id);
CREATE TABLE catalog_profiles(product INTEGER PRIMARY KEY REFERENCES catalog_products(id) ON DELETE CASCADE,
 brand INTEGER REFERENCES catalog_terms(id),revision INTEGER NOT NULL);
CREATE INDEX catalog_profiles_brand ON catalog_profiles(brand,product);
CREATE TABLE catalog_memberships(product INTEGER NOT NULL REFERENCES catalog_profiles(product) ON DELETE CASCADE,
 category INTEGER NOT NULL REFERENCES catalog_terms(id),main INTEGER NOT NULL CHECK(main IN (0,1)),PRIMARY KEY(product,category));
CREATE UNIQUE INDEX catalog_single_main ON catalog_memberships(product) WHERE main=1;
CREATE INDEX catalog_members_category ON catalog_memberships(category,product);
CREATE TABLE catalog_properties(product INTEGER NOT NULL REFERENCES catalog_profiles(product) ON DELETE CASCADE,
 attribute INTEGER NOT NULL REFERENCES catalog_terms(id),value TEXT NOT NULL,PRIMARY KEY(product,attribute));
CREATE INDEX catalog_properties_value ON catalog_properties(attribute,value,product);
PRAGMA user_version=15;`

type termQuery interface {
	QueryContext(context.Context, string, ...any) (*sql.Rows, error)
}

func directory(ctx context.Context, q termQuery) (catalog.Directory, error) {
	rows, e := q.QueryContext(ctx, "SELECT id,business_id,kind,coalesce(parent,0),name,slug,position,image,icon,type,options,revision FROM catalog_terms ORDER BY position,id")
	if e != nil {
		return nil, e
	}
	defer rows.Close()
	d := catalog.Directory{}
	for rows.Next() {
		var t catalog.Term
		var opts string
		if e = rows.Scan(&t.ID, &t.PublicID, &t.Kind, &t.Parent, &t.Name, &t.Slug, &t.Position, &t.Image, &t.Icon, &t.Type, &opts, &t.Revision); e != nil {
			return nil, e
		}
		if e = json.Unmarshal([]byte(opts), &t.Options); e != nil {
			return nil, e
		}
		d = append(d, t)
	}
	idx := d.Index()
	for i := range d {
		d[i].ParentKey = idx[d[i].Parent].PublicID
	}
	return d, rows.Err()
}
func (d DB) Directory(ctx context.Context) (catalog.Directory, error) { return directory(ctx, d) }
func (d DB) WriteTerm(ctx context.Context, t catalog.Term) (catalog.Term, error) {
	if e := t.Prepare(); e != nil {
		return t, e
	}
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return t, e
	}
	defer tx.Rollback()
	terms, e := directory(ctx, tx)
	if e != nil {
		return t, e
	}
	if e = terms.Check(t); e != nil {
		return t, e
	}
	if t.ID != 0 && t.Kind == "attribute" {
		old := terms.Index()[t.ID]
		if old.Type != t.Type || !slices.Equal(old.Options, t.Options) {
			var used bool
			if e = tx.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM catalog_properties WHERE attribute=? AND (?<>? OR value NOT IN (SELECT value FROM json_each(?))))", t.ID, old.Type, t.Type, optionJSON(t)).Scan(&used); e != nil {
				return t, e
			}
			if used {
				return t, catalog.InUse
			}
		}
	}
	args := []any{t.Kind, t.Parent, t.Name, t.Slug, t.Position, t.Image, t.Icon, t.Type, optionJSON(t)}
	if t.ID == 0 {
		r, err := tx.ExecContext(ctx, "INSERT INTO catalog_terms(kind,parent,name,slug,position,image,icon,type,options,revision) VALUES(?,nullif(?,0),?,?,?,?,?,?,?,1)", args...)
		if err != nil {
			return t, err
		}
		t.ID, e = r.LastInsertId()
	} else {
		_, e = tx.ExecContext(ctx, "UPDATE catalog_terms SET kind=?,parent=nullif(?,0),name=?,slug=?,position=?,image=?,icon=?,type=?,options=?,revision=revision+1 WHERE id=?", append(args, t.ID)...)
	}
	if e != nil {
		return t, e
	}
	if e = catalogAssetRefs(ctx, tx, "term:"+strconv.FormatInt(t.ID, 10), []string{t.Image, t.Icon}); e != nil {
		return t, e
	}
	t.Revision++
	if e = tx.QueryRowContext(ctx, "SELECT business_id FROM catalog_terms WHERE id=?", t.ID).Scan(&t.PublicID); e != nil {
		return t, e
	}
	t.ParentKey = terms.Index()[t.Parent].PublicID
	return t, tx.Commit()
}
func optionJSON(t catalog.Term) string { b, _ := json.Marshal(t.Options); return string(b) }
func (d DB) DeleteTerm(ctx context.Context, id, rev int64) error {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	var revision int64
	var used bool
	e = tx.QueryRowContext(ctx, `SELECT revision, EXISTS(SELECT 1 FROM catalog_terms WHERE parent=?1) OR EXISTS(SELECT 1 FROM catalog_profiles WHERE brand=?1) OR EXISTS(SELECT 1 FROM catalog_memberships WHERE category=?1) OR EXISTS(SELECT 1 FROM catalog_properties WHERE attribute=?1) FROM catalog_terms WHERE id=?1`, id).Scan(&revision, &used)
	if e == sql.ErrNoRows {
		return catalog.Missing
	}
	if e != nil {
		return e
	}
	if used || revision != rev {
		return catalog.InUse
	}
	if e = catalogAssetRefs(ctx, tx, "term:"+strconv.FormatInt(id, 10), nil); e != nil {
		return e
	}
	if _, e = tx.ExecContext(ctx, "DELETE FROM catalog_terms WHERE id=?", id); e != nil {
		return e
	}
	return tx.Commit()
}
func (d DB) Assign(ctx context.Context, id int64, c catalog.Classification) error {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	terms, e := directory(ctx, tx)
	if e != nil {
		return e
	}
	if e = terms.Validate(c); e != nil {
		return e
	}
	var rev int64
	e = tx.QueryRowContext(ctx, "SELECT coalesce(x.revision,0) FROM catalog_products p LEFT JOIN catalog_profiles x ON x.product=p.id WHERE p.id=?", id).Scan(&rev)
	if e == sql.ErrNoRows {
		return catalog.Missing
	}
	if e != nil {
		return e
	}
	if rev != c.Revision {
		return catalog.InUse
	}
	if _, e = tx.ExecContext(ctx, `INSERT INTO catalog_profiles VALUES(?,nullif(?,0),1) ON CONFLICT(product) DO UPDATE SET brand=excluded.brand,revision=revision+1`, id, c.Brand); e != nil {
		return e
	}
	for _, stmt := range []string{"DELETE FROM catalog_memberships WHERE product=?", "DELETE FROM catalog_properties WHERE product=?"} {
		if _, e = tx.ExecContext(ctx, stmt, id); e != nil {
			return e
		}
	}
	for _, k := range c.Categories {
		if _, e = tx.ExecContext(ctx, "INSERT INTO catalog_memberships VALUES(?,?,?)", id, k, k == c.Primary); e != nil {
			return e
		}
	}
	for k, v := range c.Values {
		if _, e = tx.ExecContext(ctx, "INSERT INTO catalog_properties VALUES(?,?,?)", id, k, v); e != nil {
			return e
		}
	}
	return tx.Commit()
}
func (d DB) Classification(ctx context.Context, id int64) (catalog.Classification, error) {
	c := catalog.Classification{Categories: []int64{}, Values: map[int64]string{}}
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return c, e
	}
	defer tx.Rollback()
	e = tx.QueryRowContext(ctx, `SELECT coalesce(x.revision,0),coalesce(x.brand,0) FROM catalog_products p LEFT JOIN catalog_profiles x ON p.id=x.product WHERE p.id=?`, id).Scan(&c.Revision, &c.Brand)
	if e == sql.ErrNoRows {
		return c, catalog.Missing
	}
	if e != nil {
		return c, e
	}
	rows, e := tx.QueryContext(ctx, `SELECT category,main,'' FROM catalog_memberships WHERE product=? UNION ALL SELECT attribute,-1,value FROM catalog_properties WHERE product=? ORDER BY 1`, id, id)
	if e != nil {
		return c, e
	}
	defer rows.Close()
	for rows.Next() {
		var k int64
		var main int
		var v string
		if e = rows.Scan(&k, &main, &v); e != nil {
			return c, e
		}
		if main < 0 {
			c.Values[k] = v
		} else {
			c.Categories = append(c.Categories, k)
			if main == 1 {
				c.Primary = k
			}
		}
	}
	return c, rows.Err()
}
func (d DB) ProductGroups(ctx context.Context, q string, after int) ([]catalog.GroupRef, error) {
	rows, e := d.QueryContext(ctx, `SELECT id,business_id,name FROM catalog_products WHERE id>? AND instr(lower(name),lower(?))>0 ORDER BY id LIMIT 50`, after, q)
	if e != nil {
		return nil, e
	}
	defer rows.Close()
	out := []catalog.GroupRef{}
	for rows.Next() {
		var g catalog.GroupRef
		if e = rows.Scan(&g.ID, &g.PublicID, &g.Name); e != nil {
			return nil, e
		}
		out = append(out, g)
	}
	return out, rows.Err()
}
func (d DB) Classified(ctx context.Context, f catalog.Facets) (map[int64]bool, error) {
	terms, e := d.Directory(ctx)
	if e != nil {
		return nil, e
	}
	m := terms.Index()
	if f.Category != 0 && m[f.Category].Kind != "category" || f.Brand != 0 && m[f.Brand].Kind != "brand" {
		return nil, catalog.Invalid
	}
	if e = terms.ValidateValues(f.Values); e != nil {
		return nil, e
	}
	query := "SELECT product FROM catalog_profiles WHERE 1"
	var args []any
	if f.Category != 0 {
		query += ` AND product IN (WITH RECURSIVE tree(id) AS (SELECT ? UNION SELECT t.id FROM catalog_terms t JOIN tree ON t.parent=tree.id) SELECT product FROM catalog_memberships WHERE category IN tree)`
		args = append(args, f.Category)
	}
	if f.Brand != 0 {
		query += " AND brand=?"
		args = append(args, f.Brand)
	}
	for k, v := range f.Values {
		query += " AND product IN (SELECT product FROM catalog_properties WHERE attribute=? AND value=?)"
		args = append(args, k, v)
	}
	rows, e := d.QueryContext(ctx, query, args...)
	if e != nil {
		return nil, e
	}
	defer rows.Close()
	out := map[int64]bool{}
	for rows.Next() {
		var id int64
		if e = rows.Scan(&id); e != nil {
			return nil, e
		}
		out[id] = true
	}
	return out, rows.Err()
}
