package sqlite

import (
	"carvanak/internal/identity"
	"crypto/sha256"
	"path/filepath"
	"testing"
)

func TestApprovalLifecycle(t *testing.T) {
	ctx := t.Context()
	file := filepath.Join(t.TempDir(), "approval.db")
	check := func(err error) {
		t.Helper()
		if err != nil {
			t.Fatal(err)
		}
	}
	open := func() DB {
		d, err := OpenEnabled(file, func(id string) bool { return id == "identity" })
		check(err)
		return d
	}
	d := open()
	defer func() { d.Close() }()
	const email = "pending@example.org"
	const password = "initial-password"
	signup := func() {
		check(identity.CreateAccount(ctx, d, "Test", "Member", "09121234567", email, password, password))
	}
	expect := func(status string) identity.Member {
		t.Helper()
		dir, err := d.TeamDirectory(ctx)
		check(err)
		if len(dir.Members) != 1 || string(dir.Members[0].Status) != status || dir.Members[0].Active != (status == "active") {
			t.Fatalf("expected %s, got %+v", status, dir.Members)
		}
		return dir.Members[0]
	}
	signup()
	signup()
	m := expect("pending")
	check(d.Close())
	d = open()
	expect("pending")
	if _, err := identity.StaffLogin(ctx, d, email, password); err == nil {
		t.Fatal("pending login")
	}
	m.Active = true
	m.Role = "ab3765ed-5db4-4530-a55d-089185be9536"
	if identity.ChangeMembership(ctx, d, m) == nil {
		t.Fatal("invalid role")
	}
	m = expect("pending")
	m.Active = true
	check(identity.ChangeMembership(ctx, d, m))
	m = expect("active")
	token, err := identity.StaffLogin(ctx, d, email, password)
	check(err)
	m.Active = false
	check(identity.ChangeMembership(ctx, d, m))
	signup()
	m = expect("disabled")
	m.Active = true
	check(identity.ChangeMembership(ctx, d, m))
	expect("active")
	id, _, err := d.StaffAccess(ctx, sha256.Sum256([]byte(token)))
	check(err)
	if id != "" {
		t.Fatal("previous session restored")
	}
	// Model a v26 database with a disabled, unassigned member, without inferring approval history.
	check(identity.ChangeMembership(ctx, d, identity.Member{ID: m.ID, Role: m.Role, Email: email}))
	_, err = d.Exec("DROP TABLE identity_pending_members; PRAGMA user_version=26")
	check(err)
	backup := filepath.Join(t.TempDir(), "before-upgrade.db")
	_, err = d.Exec("VACUUM INTO ?", backup)
	check(err)
	check(d.Close())
	d = open()
	expect("disabled")
	signup()
	expect("disabled")
	check(d.Close())
	file = backup
	d = open()
	expect("disabled")
	var version int
	check(d.QueryRow("PRAGMA user_version").Scan(&version))
	if version != 27 {
		t.Fatal(version)
	}
}
