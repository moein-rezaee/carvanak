package sqlite

import (
	"carvanak/internal/users"
	"context"
	"strings"
)

const memberStatusSQL = "CASE WHEN m.active=1 THEN 'active' WHEN p.member IS NOT NULL THEN 'pending' ELSE 'disabled' END"

// ListMembers projects IAM data in one snapshot, without credentials or portrait blobs.
func (d DB) ListMembers(ctx context.Context, q users.Query) (users.Page, error) {
	out := users.Page{Rows: []users.Member{}, Roles: []string{}}
	tx, err := d.BeginTx(ctx, nil)
	if err != nil {
		return out, err
	}
	defer tx.Rollback()
	roles, err := tx.QueryContext(ctx, "SELECT name FROM identity_roles UNION SELECT 'مالک' FROM identity_owner ORDER BY name")
	if err != nil {
		return out, err
	}
	defer roles.Close()
	for roles.Next() {
		var name string
		if err = roles.Scan(&name); err != nil {
			return out, err
		}
		out.Roles = append(out.Roles, name)
	}
	if err = roles.Err(); err != nil {
		return out, err
	}
	from := ` FROM (SELECT m.id,coalesce(c.name,'') name,m.email,coalesce(c.phone,'') phone,r.name role,
 ` + memberStatusSQL + ` status
 FROM identity_members m JOIN identity_roles r ON r.id=m.role
 LEFT JOIN identity_staff_cards c ON c.actor=m.id LEFT JOIN identity_pending_members p ON p.member=m.id
 UNION ALL SELECT 'owner',coalesce(c.name,''),o.email,coalesce(c.phone,''),'مالک','active'
 FROM identity_owner o LEFT JOIN identity_staff_cards c ON c.actor='owner') WHERE 1`
	var args []any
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
	rows, err := tx.QueryContext(ctx, "SELECT id,name,email,phone,role,status"+from+order+"email,id LIMIT ? OFFSET ?", append(args, q.Size, (q.Page-1)*q.Size)...)
	if err != nil {
		return out, err
	}
	defer rows.Close()
	for rows.Next() {
		var m users.Member
		if err = rows.Scan(&m.ID, &m.Name, &m.Email, &m.Phone, &m.Role, &m.Status); err != nil {
			return out, err
		}
		out.Rows = append(out.Rows, m)
	}
	if err = rows.Err(); err != nil {
		return out, err
	}
	return out, tx.Commit()
}
