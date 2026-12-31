package sqlite

import (
	"carvanak/internal/identity"
	"context"
	"database/sql"
	"encoding/json"
	"errors"
)

const teamDDL = `
CREATE TABLE IF NOT EXISTS identity_roles(id TEXT PRIMARY KEY,name TEXT UNIQUE NOT NULL,scopes TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS identity_members(id TEXT PRIMARY KEY,email TEXT UNIQUE COLLATE NOCASE NOT NULL,role TEXT NOT NULL REFERENCES identity_roles(id),active INTEGER NOT NULL,salt BLOB NOT NULL,password BLOB NOT NULL);
CREATE TABLE IF NOT EXISTS identity_staff_sessions(hash BLOB PRIMARY KEY,member TEXT NOT NULL REFERENCES identity_members(id),expires INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS identity_session_member ON identity_staff_sessions(member);
CREATE TABLE IF NOT EXISTS identity_events(id INTEGER PRIMARY KEY, actor TEXT NOT NULL,operation TEXT NOT NULL,status INTEGER NOT NULL,at INTEGER NOT NULL);
PRAGMA user_version=25;`

func (d DB) TeamDirectory(ctx context.Context) (identity.Directory, error) {
	out := identity.Directory{Roles: []identity.Role{}, Members: []identity.Member{}}
	rows, e := d.QueryContext(ctx, "SELECT id,name,scopes FROM identity_roles ORDER BY name")
	if e != nil {
		return out, e
	}
	defer rows.Close()
	for rows.Next() {
		var v identity.Role
		var s string
		if e = rows.Scan(&v.ID, &v.Name, &s); e != nil {
			return out, e
		}
		if e = json.Unmarshal([]byte(s), &v.Scopes); e != nil {
			return out, e
		}
		out.Roles = append(out.Roles, v)
	}
	if e = rows.Err(); e != nil {
		return out, e
	}
	rows, e = d.QueryContext(ctx, "SELECT m.id,m.email,m.role,m.active,"+memberStatusSQL+" FROM identity_members m LEFT JOIN identity_pending_members p ON p.member=m.id ORDER BY m.email")
	if e != nil {
		return out, e
	}
	defer rows.Close()
	for rows.Next() {
		var v identity.Member
		if e = rows.Scan(&v.ID, &v.Email, &v.Role, &v.Active, &v.Status); e != nil {
			return out, e
		}
		out.Members = append(out.Members, v)
	}
	if e = rows.Err(); e != nil {
		return out, e
	}
	rows, e = d.QueryContext(ctx, "SELECT actor,operation,status,at FROM identity_events ORDER BY id DESC LIMIT 50")
	if e != nil {
		return out, e
	}
	defer rows.Close()
	for rows.Next() {
		var v identity.Event
		if e = rows.Scan(&v.Actor, &v.Operation, &v.Status, &v.At); e != nil {
			return out, e
		}
		out.Events = append(out.Events, v)
	}
	return out, rows.Err()
}
func (d DB) RoleByID(ctx context.Context, id string) (*identity.Role, error) {
	role := identity.Role{ID: id}
	var raw string
	err := d.QueryRowContext(ctx, "SELECT name,scopes FROM identity_roles WHERE id=?", id).Scan(&role.Name, &raw)
	if errors.Is(err, sql.ErrNoRows) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	if err = json.Unmarshal([]byte(raw), &role.Scopes); err != nil {
		return nil, err
	}
	return &role, nil
}

// Match the snapshot used by validGrants so a concurrent revocation cannot be undone.
func (d DB) SaveRole(c context.Context, v identity.Role, remove bool, prior *identity.Role) error {
	b, e := json.Marshal(v.Scopes)
	if e != nil {
		return e
	}
	if prior == nil {
		if remove {
			return sql.ErrNoRows
		}
		_, e = d.ExecContext(c, "INSERT INTO identity_roles VALUES(?,?,?)", v.ID, v.Name, string(b))
		return e
	}
	old, e := json.Marshal(prior.Scopes)
	if e != nil {
		return e
	}
	var id string
	if remove {
		return d.QueryRowContext(c, "DELETE FROM identity_roles WHERE id=? AND name=? AND json(scopes)=json(?) AND NOT EXISTS(SELECT 1 FROM identity_members WHERE role=?) RETURNING id", v.ID, prior.Name, string(old), v.ID).Scan(&id)
	}
	return d.QueryRowContext(c, "UPDATE identity_roles SET name=?,scopes=? WHERE id=? AND name=? AND json(scopes)=json(?) RETURNING id", v.Name, string(b), v.ID, prior.Name, string(old)).Scan(&id)
}

func (d DB) UpdateMembership(c context.Context, m identity.Member) error {
	return d.saveMember(c, m, nil, identity.StaffCard{})
}

func (d DB) SaveMemberWithCredential(c context.Context, m identity.Member, o identity.Owner) error {
	return d.saveMember(c, m, &o, identity.StaffCard{})
}

func replaceCredential(c context.Context, tx *sql.Tx, id string, o identity.Owner) error {
	if len(o.Hash) == 0 || len(o.Salt) == 0 {
		return identity.Invalid
	}
	return tx.QueryRowContext(c, "UPDATE identity_members SET salt=?,password=? WHERE id=? RETURNING id", o.Salt, o.Hash, id).Scan(&id)
}

func (d DB) ReplaceStaffCredential(c context.Context, id string, o identity.Owner) error {
	tx, err := d.BeginTx(c, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	if err = replaceCredential(c, tx, id, o); err != nil {
		return err
	}
	return commitMemberChange(c, tx, id)
}

func (d DB) CreateColleague(c context.Context, m identity.Member, o identity.Owner, card identity.StaffCard) error {
	return d.saveMember(c, m, &o, card)
}

func (d DB) saveMember(c context.Context, m identity.Member, o *identity.Owner, card identity.StaffCard) error {
	name := card.Name
	tx, e := d.BeginTx(c, nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	actor := identity.StaffPrincipalID(c)
	if name != "" && m.Active {
		if e = checkDelegation(c, tx, identity.StaffAction{Actor: actor, ID: m.ID, Action: "create", NextRole: m.Role}); e != nil {
			return e
		}
	}
	if name != "" {
		// Do not reveal registered addresses or replace an existing account.
		var taken bool
		if e = tx.QueryRowContext(c, "SELECT EXISTS(SELECT 1 FROM identity_members WHERE email=?) OR EXISTS(SELECT 1 FROM identity_owner WHERE lower(email)=?)", m.Email, m.Email).Scan(&taken); e != nil || taken {
			if taken && m.Active {
				return identity.Invalid
			}
			return e
		}
		if !m.Active {
			if _, e = tx.ExecContext(c, "INSERT INTO identity_roles VALUES(?, 'بدون دسترسی', '[]') ON CONFLICT(id) DO NOTHING", m.Role); e != nil {
				return e
			}
			var scopes string
			if e = tx.QueryRowContext(c, "SELECT scopes FROM identity_roles WHERE id=?", m.Role).Scan(&scopes); e != nil || scopes != "[]" {
				return identity.Invalid
			}
		} else if m.Role == identity.UnassignedRole {
			return identity.Invalid
		}
		if e = writeCard(c, tx, m.ID, card); e != nil {
			return e
		}
	}
	var exists bool
	if e = tx.QueryRowContext(c, "SELECT EXISTS(SELECT 1 FROM identity_roles WHERE id=?) AND NOT EXISTS(SELECT 1 FROM identity_owner WHERE lower(email)=lower(?))", m.Role, m.Email).Scan(&exists); e != nil || !exists {
		return identity.Invalid
	}
	r, e := tx.ExecContext(c, "UPDATE identity_members SET email=?,role=?,active=? WHERE id=?", m.Email, m.Role, m.Active, m.ID)
	if e != nil {
		return e
	}
	n, e := r.RowsAffected()
	if e != nil {
		return e
	}
	if n == 0 {
		if o == nil || len(o.Hash) == 0 || len(o.Salt) == 0 {
			return identity.Invalid
		}
		if _, e = tx.ExecContext(c, "INSERT INTO identity_members VALUES(?,?,?,?,?,?)", m.ID, m.Email, m.Role, m.Active, o.Salt, o.Hash); e != nil {
			return e
		}
	} else if o != nil {
		if e = replaceCredential(c, tx, m.ID, *o); e != nil {
			return e
		}
	}
	// Marker, profile, membership and session invalidation commit together.
	if name != "" && n != 0 {
		return identity.Invalid
	}
	if name != "" && !m.Active {
		if m.Role != identity.UnassignedRole || n != 0 {
			return identity.Invalid
		}
		_, e = tx.ExecContext(c, "INSERT INTO identity_pending_members(member) VALUES(?)", m.ID)
	} else if m.Active {
		_, e = tx.ExecContext(c, "DELETE FROM identity_pending_members WHERE member=?", m.ID)
	}
	if e != nil {
		return e
	}
	if name != "" && m.Active {
		if _, e = tx.ExecContext(c, "INSERT INTO identity_events(actor,operation,status,at) VALUES(?,?,204,unixepoch())", actor, "users.create "+m.ID); e != nil {
			return e
		}
	}
	if name != "" && m.Active {
		if err := finishCreation(c, tx, "users", m.ID); err != nil {
			return err
		}
	}
	return commitMemberChange(c, tx, m.ID)
}

func commitMemberChange(c context.Context, tx *sql.Tx, id string) error {
	if _, err := tx.ExecContext(c, "DELETE FROM identity_staff_sessions WHERE member=?", id); err != nil {
		return err
	}
	return tx.Commit()
}
func (d DB) StaffCredential(c context.Context, email string) (id string, o identity.Owner, e error) {
	e = d.QueryRowContext(c, "SELECT id,salt,password FROM identity_members WHERE email=? AND active=1", email).Scan(&id, &o.Salt, &o.Hash)
	return
}
func (d DB) StartStaff(c context.Context, id string, password []byte, key [32]byte, exp int64) error {
	if _, e := d.ExecContext(c, "DELETE FROM identity_staff_sessions WHERE expires<=unixepoch()"); e != nil {
		return e
	}
	r, e := d.ExecContext(c, "INSERT INTO identity_staff_sessions SELECT ?,id,? FROM identity_members WHERE id=? AND active=1 AND password=?", key[:], exp, id, password)
	if e != nil {
		return e
	}
	if n, _ := r.RowsAffected(); n != 1 {
		return identity.Invalid
	}
	return nil
}
func (d DB) StaffAccess(c context.Context, key [32]byte) (string, []string, error) {
	var raw, id string
	e := d.QueryRowContext(c, "SELECT m.id,r.scopes FROM identity_staff_sessions s JOIN identity_members m ON m.id=s.member JOIN identity_roles r ON r.id=m.role WHERE s.hash=? AND s.expires>unixepoch() AND m.active=1", key[:]).Scan(&id, &raw)
	if errors.Is(e, sql.ErrNoRows) {
		return "", nil, nil
	}
	if e != nil {
		return "", nil, e
	}
	var scopes []string
	if e = json.Unmarshal([]byte(raw), &scopes); e != nil {
		return "", nil, e
	}
	return id, scopes, nil
}

func (d DB) RecordAccess(c context.Context, v identity.Event) error {
	_, e := d.ExecContext(c, "INSERT INTO identity_events(actor,operation,status,at) VALUES(?,?,?,unixepoch())", v.Actor, v.Operation, v.Status)
	return e
}

func (d DB) StaffCard(ctx context.Context, id string) (v identity.StaffCard, e error) {
	e = d.QueryRowContext(ctx, "SELECT name,phone,(SELECT jpeg FROM identity_portraits WHERE actor=?1),coalesce(first_name,''),coalesce(last_name,''),job_title FROM identity_staff_cards LEFT JOIN identity_staff_profile USING(actor) WHERE actor=?1", id).Scan(&v.Name, &v.Phone, &v.Portrait, &v.FirstName, &v.LastName, &v.JobTitle)
	if errors.Is(e, sql.ErrNoRows) {
		e = nil
	}
	if e == nil {
		if id == "owner" {
			e = d.QueryRowContext(ctx, "SELECT email FROM identity_owner LIMIT 1").Scan(&v.Email)
		} else {
			e = d.QueryRowContext(ctx, "SELECT m.email,r.name FROM identity_members m JOIN identity_roles r ON r.id=m.role WHERE m.id=? AND m.active=1", id).Scan(&v.Email, &v.Role)
		}
	}
	return
}
func (d DB) SaveStaffCard(ctx context.Context, id string, v identity.StaffCard) error {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	if e = writeCard(ctx, tx, id, v); e != nil {
		return e
	}
	return tx.Commit()
}

func (d DB) NoticeReads(ctx context.Context, id string) ([]string, error) {
	rows, e := d.QueryContext(ctx, "SELECT notice FROM identity_notice_reads WHERE actor=?", id)
	if e != nil {
		return nil, e
	}
	defer rows.Close()
	keys := []string{}
	for rows.Next() {
		var key string
		if e = rows.Scan(&key); e != nil {
			return nil, e
		}
		keys = append(keys, key)
	}
	return keys, rows.Err()
}
func (d DB) ReadNotices(ctx context.Context, id string, keys []string) error {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	for _, key := range keys {
		if _, e = tx.ExecContext(ctx, "INSERT OR IGNORE INTO identity_notice_reads VALUES(?,?,unixepoch())", id, key); e != nil {
			return e
		}
	}
	if _, e = tx.ExecContext(ctx, "DELETE FROM identity_notice_reads WHERE actor=?1 AND rowid NOT IN (SELECT rowid FROM identity_notice_reads WHERE actor=?1 ORDER BY seen DESC,rowid DESC LIMIT 2000)", id); e != nil {
		return e
	}
	return tx.Commit()
}

func (d DB) EligibleStaff(ctx context.Context, scope, id string) ([]identity.Candidate, error) {
	rows, err := d.QueryContext(ctx, `SELECT m.id, coalesce(trim(c.name),''), m.email
 FROM identity_members m JOIN identity_roles r ON r.id=m.role
 LEFT JOIN identity_staff_cards c ON c.actor=m.id
 WHERE m.active=1 AND (?1='' OR m.id=?1)
 AND EXISTS(SELECT 1 FROM json_each(r.scopes) WHERE value=?2)
 ORDER BY 2,3`, id, scope)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	out := []identity.Candidate{}
	for rows.Next() {
		var v identity.Candidate
		if err := rows.Scan(&v.ID, &v.Name, &v.Label); err != nil {
			return nil, err
		}
		if v.Name != "" {
			v.Label = v.Name + " · " + v.Label
		}
		out = append(out, v)
	}
	return out, rows.Err()
}

// Compare the displayed membership before applying one change. Never upsert a member.
func (d DB) ApplyStaffAction(ctx context.Context, a identity.StaffAction, secret identity.Owner) error {
	tx, e := d.BeginTx(ctx, nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	if e = checkDelegation(ctx, tx, a); e != nil {
		return e
	}
	var current string
	e = tx.QueryRowContext(ctx, "SELECT "+memberStatusSQL+" FROM identity_members m LEFT JOIN identity_pending_members p ON p.member=m.id WHERE m.id=? AND m.role=?", a.ID, a.RoleID).Scan(&current)
	if e != nil {
		return e
	}
	if current != a.Status {
		return sql.ErrNoRows
	}
	switch a.Action {
	case "profile":
		e = writeCard(ctx, tx, a.ID, identity.StaffCard{Name: a.Name, Phone: a.Phone, Portrait: a.Portrait, JobTitle: a.JobTitle})
		if e == nil && a.NextStatus != "" {
			_, e = tx.ExecContext(ctx, "UPDATE identity_members SET active=? WHERE id=?", a.NextStatus == "active", a.ID)
			if e == nil {
				event := "suspend"
				if a.NextStatus == "active" {
					event = "activate"
				}
				_, e = tx.ExecContext(ctx, "INSERT INTO identity_events(actor,operation,status,at) VALUES(?,?,204,unixepoch())", a.Actor, "users."+event+" "+a.ID)
			}
		}
	case "password":
		e = replaceCredential(ctx, tx, a.ID, secret)
	case "suspend":
		_, e = tx.ExecContext(ctx, "UPDATE identity_members SET active=0 WHERE id=?", a.ID)
	case "approve", "activate", "role":
		var role string
		if e = tx.QueryRowContext(ctx, "SELECT id FROM identity_roles WHERE id=?", a.NextRole).Scan(&role); e != nil {
			return e
		}
		_, e = tx.ExecContext(ctx, "UPDATE identity_members SET role=?,active=? WHERE id=?", role, a.Action != "role" || current == "active", a.ID)
		if e == nil && a.Action == "approve" {
			_, e = tx.ExecContext(ctx, "DELETE FROM identity_pending_members WHERE member=?", a.ID)
		}
	default:
		return identity.Invalid
	}
	if e != nil {
		return e
	}
	if _, e = tx.ExecContext(ctx, "INSERT INTO identity_events(actor,operation,status,at) VALUES(?,?,204,unixepoch())", a.Actor, "users."+a.Action+" "+a.ID); e != nil {
		return e
	}
	if a.Action == "profile" && a.NextStatus == "" {
		return tx.Commit()
	}
	return commitMemberChange(ctx, tx, a.ID)
}

func writeCard(ctx context.Context, tx *sql.Tx, id string, v identity.StaffCard) error {
	var e error
	if v.Portrait != nil {
		if len(*v.Portrait) == 0 {
			_, e = tx.ExecContext(ctx, "DELETE FROM identity_portraits WHERE actor=?", id)
		} else {
			_, e = tx.ExecContext(ctx, "INSERT INTO identity_portraits(actor,jpeg) VALUES(?,?) ON CONFLICT(actor) DO UPDATE SET jpeg=excluded.jpeg", id, *v.Portrait)
		}
		if e != nil {
			return e
		}
	}
	_, e = tx.ExecContext(ctx, "INSERT INTO identity_staff_cards(actor,name,phone) VALUES(?,?,?) ON CONFLICT(actor) DO UPDATE SET name=excluded.name,phone=excluded.phone", id, v.Name, v.Phone)
	if e != nil {
		return e
	}
	if !identity.ValidJobTitle(v.JobTitle) {
		return identity.Invalid
	}
	if v.FirstName != "" || v.LastName != "" {
		_, e = tx.ExecContext(ctx, "INSERT INTO identity_staff_profile(actor,first_name,last_name,job_title) VALUES(?,?,?,coalesce(?,''))", id, v.FirstName, v.LastName, v.JobTitle)
	} else if v.JobTitle != nil {
		_, e = tx.ExecContext(ctx, "INSERT INTO identity_staff_profile(actor,job_title) VALUES(?,?) ON CONFLICT(actor) DO UPDATE SET job_title=excluded.job_title", id, *v.JobTitle)
	}
	return e
}

// RemovePanelPortrait leaves profile fields and sessions untouched.
func (d DB) RemovePanelPortrait(ctx context.Context, a identity.StaffAction) error {
	tx, err := d.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	if err = checkDelegation(ctx, tx, a); err != nil {
		return err
	}
	if a.ID != "owner" {
		var status string
		err = tx.QueryRowContext(ctx, "SELECT "+memberStatusSQL+" FROM identity_members m LEFT JOIN identity_pending_members p ON p.member=m.id WHERE m.id=? AND m.role=?", a.ID, a.RoleID).Scan(&status)
		if err != nil {
			return err
		}
		if status != a.Status {
			return sql.ErrNoRows
		}
	}
	if _, err = tx.ExecContext(ctx, "DELETE FROM identity_portraits WHERE actor=?", a.ID); err != nil {
		return err
	}
	if _, err = tx.ExecContext(ctx, "INSERT INTO identity_events(actor,operation,status,at) VALUES(?,?,204,unixepoch())", a.Actor, "users.remove-portrait "+a.ID); err != nil {
		return err
	}
	return tx.Commit()
}
