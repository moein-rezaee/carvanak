package sqlite

import (
	"carvanak/internal/identity"
	"crypto/sha256"
	"errors"
	"path/filepath"
	"testing"
)

func TestIAMWriteBoundaries(t *testing.T) {
	c := t.Context()
	d, err := Open(filepath.Join(t.TempDir(), "iam.db"))
	if err != nil {
		t.Fatal(err)
	}
	defer d.Close()
	role := identity.Role{ID: "14d30d0e-02e6-42bb-8434-4d896c5d0422", Name: "staff", Scopes: []string{"order.write"}}
	enabled := func(id string) bool { return id == "order" }
	if err = identity.ManageRole(c, d, role, false, enabled); err != nil {
		t.Fatal(err)
	}
	prior, err := d.RoleByID(c, role.ID)
	if err != nil || prior == nil {
		t.Fatal("missing snapshot", err)
	}
	role.Scopes = []string{"order.read"}
	if err = identity.ManageRole(c, d, role, false, enabled); err != nil {
		t.Fatal(err)
	}
	for _, remove := range []bool{false, true} {
		if err = d.SaveRole(c, *prior, remove, prior); err == nil {
			t.Fatal("stale role snapshot accepted")
		}
	}
	m := identity.Member{ID: "ab3765ed-5db4-4530-a55d-089185be9536", Email: "staff@example.org", Role: role.ID, Active: true}
	const pass = "secret-password"
	if err = identity.ManageMember(c, d, m, pass); err != nil {
		t.Fatal(err)
	}
	token, err := identity.StaffLogin(c, d, m.Email, pass)
	if err != nil {
		t.Fatal(err)
	}
	m.Active = false
	// Invalid credential after the membership update must roll back both.
	if err = d.SaveMemberWithCredential(c, m, identity.Owner{}); !errors.Is(err, identity.Invalid) {
		t.Fatal("malformed credential", err)
	}
	id, scopes, err := d.StaffAccess(c, sha256.Sum256([]byte(token)))
	if err != nil || id != m.ID || len(scopes) != 1 || scopes[0] != "order.read" {
		t.Fatal("partial update or stale grant", err)
	}
	m.Active = true
	if err = identity.ManageMember(c, d, m, "updated-password"); err != nil {
		t.Fatal(err)
	}
	if _, err = identity.StaffLogin(c, d, m.Email, "updated-password"); err != nil {
		t.Fatal(err)
	}
}
