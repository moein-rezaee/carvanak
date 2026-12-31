package sqlite

import (
	"carvanak/internal/identity"
	"carvanak/internal/users"
	"errors"
	"path/filepath"
	"testing"
)

func TestProfileMigrationAndRollback(t *testing.T) {
	ctx := t.Context()
	must := func(err error) {
		t.Helper()
		if err != nil {
			t.Fatal(err)
		}
	}
	path := filepath.Join(t.TempDir(), "store.db")
	d, err := Open(path)
	must(err)
	_, err = (identity.Service{Store: d}).SetupAndLogin(ctx, identity.Shop{Name: "Test", Lang: "fa", Unit: "IRT"}, "owner@example.org", "owner-password")
	must(err)
	_, err = d.Exec("DROP TABLE identity_staff_profile; INSERT INTO identity_staff_cards(actor,name,phone) VALUES('owner','Legacy Display Name','09121111111')")
	must(err)
	must(d.Close())
	d, err = Open(path)
	must(err)
	card, err := d.StaffCard(ctx, "owner")
	must(err)
	if card.FirstName != "" || card.LastName != "" || card.JobTitle != nil || card.Name != "Legacy Display Name" {
		t.Fatal("guessed legacy details")
	}
	title := "Operations"
	card.JobTitle = &title
	must(d.SaveStaffCard(ctx, "owner", card))
	// Simulate the former writer and a failed multi-field edit on the upgraded schema.
	_, err = d.Exec("UPDATE identity_staff_cards SET name='Legacy edit' WHERE actor='owner'")
	must(err)
	bad := "bad\nvalue"
	if err = d.SaveStaffCard(ctx, "owner", identity.StaffCard{Name: "should roll back", JobTitle: &bad}); !errors.Is(err, identity.Invalid) {
		t.Fatal(err)
	}
	must(d.Close())
	d, err = Open(path)
	must(err)
	defer d.Close()
	rows, err := d.ListMembers(ctx, users.Query{Page: 1, Size: 10})
	must(err)
	if len(rows.Rows) != 1 || rows.Rows[0].Name != "Legacy edit" || rows.Rows[0].JobTitle != title || rows.Rows[0].Phone != "09121111111" {
		t.Fatal("lost old or new profile data")
	}
}
