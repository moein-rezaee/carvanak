package sqlite

import (
	"carvanak/internal/catalog"
	"carvanak/internal/media"
	"context"
	"database/sql"
	"errors"
	"strings"
)

const mediaSchema = `
CREATE TABLE media_files(
 id TEXT PRIMARY KEY, name TEXT NOT NULL,folder TEXT NOT NULL,alt TEXT NOT NULL,
 mime TEXT NOT NULL,public INTEGER NOT NULL,size INTEGER NOT NULL,thumb INTEGER NOT NULL,
 width INTEGER NOT NULL,height INTEGER NOT NULL,revision INTEGER NOT NULL,created INTEGER NOT NULL,
 digest TEXT NOT NULL,ticket TEXT NOT NULL,author TEXT NOT NULL,UNIQUE(digest,ticket,author));
CREATE INDEX media_folder ON media_files(folder,created DESC);
CREATE INDEX media_new ON media_files(created DESC,id);
CREATE TABLE media_pending(id TEXT PRIMARY KEY);
CREATE TABLE media_refs(owner TEXT NOT NULL,asset TEXT NOT NULL REFERENCES media_files(id) ON DELETE RESTRICT,PRIMARY KEY(owner,asset));
CREATE INDEX media_usage ON media_refs(asset);
PRAGMA user_version=16;`

func (d DB) StageMedia(ctx context.Context, id string) error {
	_, e := d.ExecContext(ctx, "INSERT INTO media_pending(id) VALUES(?)", id)
	return e
}
func (d DB) ForgetMedia(ctx context.Context, id string) error {
	_, e := d.ExecContext(ctx, "DELETE FROM media_pending WHERE id=?", id)
	return e
}
func (d DB) PendingMedia(ctx context.Context) ([]string, error) {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return nil, e
	}
	defer tx.Rollback()
	if _, e = tx.ExecContext(ctx, `INSERT OR IGNORE INTO media_pending(id) SELECT id FROM media_files WHERE ticket<>'' AND created<unixepoch()-86400 AND NOT EXISTS(SELECT 1 FROM media_refs WHERE asset=media_files.id)`); e != nil {
		return nil, e
	}
	if _, e = tx.ExecContext(ctx, `DELETE FROM media_files WHERE ticket<>'' AND id IN (SELECT id FROM media_pending)`); e != nil {
		return nil, e
	}
	if e = tx.Commit(); e != nil {
		return nil, e
	}
	rows, e := d.QueryContext(ctx, "SELECT id FROM media_pending")
	if e != nil {
		return nil, e
	}
	defer rows.Close()
	var ids []string
	for rows.Next() {
		var id string
		if e = rows.Scan(&id); e != nil {
			return nil, e
		}
		ids = append(ids, id)
	}
	return ids, rows.Err()
}

const mediaSelect = "SELECT f.id,f.name,f.folder,f.alt,f.mime,f.public,f.size,f.thumb,f.width,f.height,f.revision,f.created,f.digest,f.ticket,f.author,(SELECT count(*) FROM media_refs WHERE asset=f.id) FROM media_files f "

func scanAsset(r interface{ Scan(...any) error }) (f media.File, e error) {
	e = r.Scan(&f.ID, &f.Name, &f.Folder, &f.Alt, &f.MIME, &f.Public, &f.Size, &f.Thumbnail, &f.Width, &f.Height, &f.Revision, &f.Created, &f.Digest, &f.Ticket, &f.Author, &f.References)
	if errors.Is(e, sql.ErrNoRows) {
		e = media.Missing
	}
	return
}
func (d DB) MediaFile(ctx context.Context, id string) (media.File, error) {
	return scanAsset(d.QueryRowContext(ctx, mediaSelect+"WHERE id=?", id))
}
func (d DB) PublishMedia(ctx context.Context, f media.File, quota int64) (media.File, error) {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return f, e
	}
	defer tx.Rollback()
	old, e := scanAsset(tx.QueryRowContext(ctx, mediaSelect+"WHERE digest=? AND ticket=? AND author=?", f.Digest, f.Ticket, f.Author))
	if e == nil {
		if old.Public != f.Public {
			return f, media.Conflict
		}
		return old, nil
	}
	if e != media.Missing {
		return f, e
	}
	if f.Ticket != "" {
		var pending int
		if e = tx.QueryRowContext(ctx, `SELECT count(*) FROM media_files WHERE author=? AND ticket<>'' AND NOT EXISTS(SELECT 1 FROM media_refs WHERE asset=media_files.id)`, f.Author).Scan(&pending); e != nil {
			return f, e
		}
		if pending >= 8 {
			return f, media.Full
		}
	}
	var used int64
	if e = tx.QueryRowContext(ctx, "SELECT coalesce(sum(size+thumb),0) FROM media_files").Scan(&used); e != nil {
		return f, e
	}
	if f.Size+f.Thumbnail > quota-used {
		return f, media.Full
	}
	_, e = tx.ExecContext(ctx, "INSERT INTO media_files(id,name,folder,alt,mime,public,size,thumb,width,height,revision,created,digest,ticket,author) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)", f.ID, f.Name, f.Folder, f.Alt, f.MIME, f.Public, f.Size, f.Thumbnail, f.Width, f.Height, f.Revision, f.Created, f.Digest, f.Ticket, f.Author)
	if e != nil {
		return f, e
	}
	if _, e = tx.ExecContext(ctx, "DELETE FROM media_pending WHERE id=?", f.ID); e != nil {
		return f, e
	}
	return f, tx.Commit()
}
func (d DB) MediaPage(ctx context.Context, q media.Query) (media.Page, error) {
	p := media.Page{Files: []media.File{}, Folders: []string{}}
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return p, e
	}
	defer tx.Rollback()
	if e = tx.QueryRowContext(ctx, "SELECT coalesce(sum(size+thumb),0) FROM media_files").Scan(&p.Used); e != nil {
		return p, e
	}
	rows, e := tx.QueryContext(ctx, "SELECT DISTINCT folder FROM media_files WHERE folder<>'' AND ticket='' UNION SELECT path FROM media_folders ORDER BY 1")
	if e != nil {
		return p, e
	}
	for rows.Next() {
		var name string
		if e = rows.Scan(&name); e != nil {
			rows.Close()
			return p, e
		}
		p.Folders = append(p.Folders, name)
	}
	rows.Close()
	if e = rows.Err(); e != nil {
		return p, e
	}
	where := "WHERE ticket=''"
	var args []any
	if q.Unused {
		where += " AND NOT EXISTS(SELECT 1 FROM media_refs WHERE asset=f.id)"
	}
	if q.Images {
		where += " AND public=1 AND thumb>0"
	}
	if q.Folder != "" {
		where += " AND folder=?"
		args = append(args, q.Folder)
	}
	if q.Search != "" {
		where += " AND (instr(lower(name),lower(?)) OR instr(lower(alt),lower(?)))"
		args = append(args, q.Search, q.Search)
	}
	if e = tx.QueryRowContext(ctx, "SELECT count(*) FROM media_files f "+where, args...).Scan(&p.Total); e != nil {
		return p, e
	}
	rows, e = tx.QueryContext(ctx, mediaSelect+where+" ORDER BY created DESC,id LIMIT 30 OFFSET ?", append(args, q.Offset)...)
	if e != nil {
		return p, e
	}
	defer rows.Close()
	for rows.Next() {
		f, e := scanAsset(rows)
		if e != nil {
			return p, e
		}
		p.Files = append(p.Files, f)
	}
	return p, rows.Err()
}
func (d DB) EditMedia(ctx context.Context, id string, v media.Edit) error {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	f, e := scanAsset(tx.QueryRowContext(ctx, mediaSelect+"WHERE id=? AND ticket=''", id))
	if e != nil {
		return e
	}
	if f.Revision != v.Revision || f.References > 0 && !v.Public {
		return media.Conflict
	}
	if _, e = tx.ExecContext(ctx, "UPDATE media_files SET name=?,folder=?,alt=?,public=?,revision=revision+1 WHERE id=?", v.Name, v.Folder, v.Alt, v.Public, id); e != nil {
		return e
	}
	return tx.Commit()
}
func (d DB) RetireMedia(ctx context.Context, id string, revision int64) error {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	f, e := scanAsset(tx.QueryRowContext(ctx, mediaSelect+"WHERE id=? AND ticket=''", id))
	if e != nil {
		return e
	}
	if f.References > 0 || f.Revision != revision {
		return media.Conflict
	}
	if _, e = tx.ExecContext(ctx, "DELETE FROM media_files WHERE id=?", id); e != nil {
		return e
	}
	if _, e = tx.ExecContext(ctx, "INSERT INTO media_pending(id) VALUES(?)", id); e != nil {
		return e
	}
	return tx.Commit()
}

// This adapter maintains Media-owned references in the caller's SQLite transaction.
func replaceAssetRefs(ctx context.Context, tx *sql.Tx, owner string, ids []string, ticket, author string) error {
	if _, e := tx.ExecContext(ctx, "DELETE FROM media_refs WHERE owner=?", owner); e != nil {
		return e
	}
	for _, id := range ids {
		if !strings.HasPrefix(id, "m_") {
			continue
		}
		var valid bool
		if e := tx.QueryRowContext(ctx, `SELECT EXISTS(SELECT 1 FROM media_files WHERE id=? AND ticket=? AND author=? AND (ticket<>'' OR (public=1 AND thumb>0)))`, id, ticket, author).Scan(&valid); e != nil {
			return e
		}
		if !valid {
			return media.Invalid
		}
		if _, e := tx.ExecContext(ctx, "INSERT OR IGNORE INTO media_refs VALUES(?,?)", owner, id); e != nil {
			return e
		}
	}
	return nil
}

func catalogAssetRefs(ctx context.Context, tx *sql.Tx, owner string, ids []string) error {
	ok, e := hasTable(tx, "media_refs")
	if e != nil {
		return e
	}
	if !ok {
		for _, id := range ids {
			if id != "" {
				return catalog.Invalid
			}
		}
		return nil
	}
	err := replaceAssetRefs(ctx, tx, owner, ids, "", "")
	if err == media.Invalid {
		return catalog.Invalid
	}
	return err
}

func (d DB) OrganizeMedia(ctx context.Context, v media.Organization) error {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	a, b := v.Source, v.Destination
	if v.Action == "move" {
		for _, f := range v.Files {
			r, err := tx.ExecContext(ctx, "UPDATE media_files SET folder=?,revision=revision+1 WHERE id=? AND revision=? AND ticket=''", b, f.ID, f.Revision)
			if err != nil {
				return err
			}
			if n, err := r.RowsAffected(); err != nil || n != 1 {
				return media.Conflict
			}
		}
		return tx.Commit()
	}
	const paths = "(SELECT path FROM media_folders UNION ALL SELECT folder FROM media_files WHERE ticket='')"
	const subtree = "(path=?1 OR substr(path,1,length(?1)+1)=?1||'/')"
	if b != "" {
		var exists bool
		if e = tx.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM "+paths+" WHERE "+subtree+")", b).Scan(&exists); e != nil {
			return e
		}
		if exists {
			return media.Conflict
		}
	}
	switch v.Action {
	case "create":
		_, e = tx.ExecContext(ctx, "INSERT INTO media_folders VALUES(?)", b)
	case "remove":
		var r sql.Result
		r, e = tx.ExecContext(ctx, "DELETE FROM media_folders WHERE path=?1 AND (SELECT count(*) FROM "+paths+" WHERE "+subtree+")=1", a)
		if e == nil {
			if n, err := r.RowsAffected(); err != nil || n != 1 {
				return media.Conflict
			}
		}
	case "rename":
		var longest int
		if e = tx.QueryRowContext(ctx, "SELECT coalesce(max(length(path)),0) FROM "+paths+" WHERE "+subtree, a).Scan(&longest); e != nil {
			return e
		}
		if longest == 0 {
			return media.Missing
		}
		if longest+len([]rune(b))-len([]rune(a)) > 180 {
			return media.Invalid
		}
		if _, e = tx.ExecContext(ctx, "UPDATE media_folders SET path=?2||substr(path,length(?1)+1) WHERE "+subtree, a, b); e != nil {
			return e
		}
		_, e = tx.ExecContext(ctx, "UPDATE media_files SET folder=?2||substr(folder,length(?1)+1),revision=revision+1 WHERE ticket='' AND "+strings.ReplaceAll(subtree, "path", "folder"), a, b)
	}
	if e != nil {
		return e
	}
	return tx.Commit()
}
