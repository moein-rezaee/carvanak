package sqlite

import (
	"bytes"
	"carvanak/internal/identity"
	"carvanak/internal/shared/partyref"
	"carvanak/internal/users"
	"context"
	"database/sql"
	"encoding/json"
	"image"
	"image/jpeg"
	"strings"
)

const memberStatusSQL = "CASE WHEN m.active=1 THEN 'active' WHEN p.member IS NOT NULL THEN 'pending' ELSE 'disabled' END"

// ListMembers projects IAM data in one snapshot, without credentials or portrait blobs.
func (d DB) ListMembers(ctx context.Context, q users.Query) (users.Page, error) {
	out := users.Page{Assignable: []users.RoleOption{}, Rows: []users.Member{}, Roles: []string{}}
	tx, err := d.BeginTx(ctx, nil)
	if err != nil {
		return out, err
	}
	defer tx.Rollback()
	actor := identity.StaffPrincipalID(ctx)
	var held []string
	if actor != "owner" {
		held, err = staffGrants(ctx, tx, actor)
		if err != nil {
			return out, err
		}
	}
	allowed := map[string]bool{}
	roles, err := tx.QueryContext(ctx, "SELECT name,id,scopes FROM identity_roles UNION ALL SELECT 'مالک','owner','[]'  FROM identity_owner ORDER BY name")
	if err != nil {
		return out, err
	}
	defer roles.Close()
	for roles.Next() {
		var name, id, raw string
		if err = roles.Scan(&name, &id, &raw); err != nil {
			return out, err
		}
		var required []string
		if err = json.Unmarshal([]byte(raw), &required); err != nil {
			return out, err
		}
		allowed[id] = actor == "owner" || identity.Covers(held, required)
		if allowed[id] && id != "owner" && id != identity.UnassignedRole {
			out.Assignable = append(out.Assignable, users.RoleOption{Value: id, Label: name})
		}
		if len(out.Roles) == 0 || out.Roles[len(out.Roles)-1] != name {
			out.Roles = append(out.Roles, name)
		}
	}
	if err = roles.Err(); err != nil {
		return out, err
	}
	from := ` FROM (SELECT m.id,coalesce(c.name,'') name,m.email,coalesce(c.phone,'') phone,r.name role,m.role roleID,
 ` + memberStatusSQL + ` status
 FROM identity_members m JOIN identity_roles r ON r.id=m.role
 LEFT JOIN identity_staff_cards c ON c.actor=m.id LEFT JOIN identity_pending_members p ON p.member=m.id
 UNION ALL SELECT 'owner',coalesce(c.name,''),o.email,coalesce(c.phone,''),'مالک','','active'
 FROM identity_owner o LEFT JOIN identity_staff_cards c ON c.actor='owner') WHERE 1`
	var args []any
	if q.ID != "" {
		from += " AND id=?"
		args = append(args, q.ID)
	}
	if q.Search != "" {
		from += " AND (instr(lower(name),lower(?)) OR instr(lower(email),lower(?)) OR instr(phone,?))"
		digits := strings.Map(func(r rune) rune {
			if r >= '۰' && r <= '۹' {
				return r - '۰' + '0'
			}
			if r >= '٠' && r <= '٩' {
				return r - '٠' + '0'
			}
			return r
		}, q.Search)
		args = append(args, q.Search, q.Search, digits)
	}
	filter := func(column string, values []string) {
		if len(values) == 0 {
			return
		}
		from += " AND " + column + " IN (?" + strings.Repeat(",?", len(values)-1) + ")"
		for _, v := range values {
			args = append(args, v)
		}
	}
	filter("role", q.Roles)
	filter("status", q.Statuses)
	if err = tx.QueryRowContext(ctx, "SELECT count(*)"+from, args...).Scan(&out.Total); err != nil {
		return out, err
	}
	fields := map[string]string{"email": "email", "name": "name", "role": "role", "status": "status", "phone": "phone"}
	order := " ORDER BY "
	if len(q.Sort) == 0 {
		order += "(id='owner') DESC, "
	}
	for _, s := range q.Sort {
		field, ok := fields[strings.TrimPrefix(s, "-")]
		if !ok {
			return out, users.ErrQuery
		}
		order += field + " COLLATE NOCASE"
		if strings.HasPrefix(s, "-") {
			order += " DESC"
		}
		order += ", "
	}
	rows, err := tx.QueryContext(ctx, "SELECT id,name,email,phone,role,status,roleID,coalesce((SELECT first_name FROM identity_staff_profile WHERE actor=id),''),coalesce((SELECT last_name FROM identity_staff_profile WHERE actor=id),''),coalesce((SELECT job_title FROM identity_staff_profile WHERE actor=id),''),(SELECT jpeg FROM identity_portraits WHERE actor=id)"+from+order+"email,id LIMIT ? OFFSET ?", append(args, q.Size, (q.Page-1)*q.Size)...)
	if err != nil {
		return out, err
	}
	defer rows.Close()
	for rows.Next() {
		var m users.Member
		var raw []byte
		if err = rows.Scan(&m.ID, &m.Name, &m.Email, &m.Phone, &m.Role, &m.Status, &m.RoleID, &m.FirstName, &m.LastName, &m.JobTitle, &raw); err != nil {
			return out, err
		}
		m.Thumbnail = directoryThumbnail(raw)
		m.Restricted = actor != "owner" && (m.ID == actor || !allowed[m.RoleID])
		out.Rows = append(out.Rows, m)
	}
	if err = rows.Err(); err != nil {
		return out, err
	}
	return out, tx.Commit()
}

// Only bounded square JPEGs accepted by IAM are eligible for list previews.
func directoryThumbnail(raw []byte) []byte {
	if len(raw) == 0 || len(raw) > 128*1024 {
		return nil
	}
	cfg, err := jpeg.DecodeConfig(bytes.NewReader(raw))
	if err != nil || cfg.Width != cfg.Height || cfg.Width > 320 {
		return nil
	}
	src, err := jpeg.Decode(bytes.NewReader(raw))
	if err != nil {
		return nil
	}
	dst := image.NewRGBA(image.Rect(0, 0, 64, 64))
	for y := 0; y < 64; y++ {
		for x := 0; x < 64; x++ {
			dst.Set(x, y, src.At(x*cfg.Width/64, y*cfg.Height/64))
		}
	}
	var b bytes.Buffer
	if jpeg.Encode(&b, dst, nil) != nil {
		return nil
	}
	return b.Bytes()
}

type memberRecords struct{ tx *sql.Tx }

func (r memberRecords) Kinds(ctx context.Context, ids []string) (map[string]string, error) {
	params, args := recordParams(ids)
	return recordKinds(r.tx.QueryContext(ctx, "SELECT id,'person' FROM identity_members WHERE id IN ("+params+")", args...))
}

func (r memberRecords) profileQuery() string {
	return `SELECT m.id,'person',coalesce(c.name,'') FROM identity_members m LEFT JOIN identity_staff_cards c ON c.actor=m.id`
}

func (r memberRecords) Profile(ctx context.Context, id string) (partyref.Profile, error) {
	p, err := recordProfile(r.tx.QueryRowContext(ctx, r.profileQuery()+` WHERE m.id=?`, id))
	if err != nil {
		return p, err
	}
	err = r.tx.QueryRowContext(ctx, "SELECT first_name,last_name FROM identity_staff_profile WHERE actor=?", id).Scan(&p.FirstName, &p.LastName)
	if err == sql.ErrNoRows {
		err = nil
	}
	return p, err
}

func (r memberRecords) installOutbox() error {
	_, err := r.tx.Exec(`
INSERT OR IGNORE INTO party_outbox(module,record) SELECT 'users',id FROM identity_members;
CREATE TRIGGER IF NOT EXISTS member_queue AFTER INSERT ON identity_members BEGIN
 INSERT INTO party_outbox(module,record) VALUES('users',NEW.id) ON CONFLICT(module,record) DO UPDATE SET generation=generation+1,local=local+1;
END;
CREATE TRIGGER IF NOT EXISTS member_name_queue AFTER UPDATE OF name ON identity_staff_cards WHEN NEW.name IS NOT OLD.name BEGIN
 UPDATE party_outbox SET generation=generation+1,local=local+1 WHERE module='users' AND record=NEW.actor;
END;
CREATE TRIGGER IF NOT EXISTS member_card_queue AFTER INSERT ON identity_staff_cards BEGIN
 UPDATE party_outbox SET generation=generation+1,local=local+1 WHERE module='users' AND record=NEW.actor;
END;
CREATE TRIGGER IF NOT EXISTS member_dequeue AFTER DELETE ON identity_members BEGIN
 DELETE FROM party_outbox WHERE module='users' AND record=OLD.id;
END;`)
	return err
}
