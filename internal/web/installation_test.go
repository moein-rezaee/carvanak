package web

import (
	"carvanak/internal/platform/liquid"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/theme"
	"path/filepath"
	"slices"
	"testing"
)

func TestModuleInstallationPlan(t *testing.T) {
	old := registered
	t.Cleanup(func() { registered = old })
	for _, tc := range []struct {
		selection string
		want      []string
	}{
		{"identity", []string{"identity"}},
		{"order, order", []string{"catalog", "customer", "identity", "order"}},
		{"theme", []string{"catalog", "content", "identity", "media", "theme"}},
	} {
		active, off, err := ConfigureInstallation(tc.selection, "", false)
		if err != nil || !slices.Equal(active, tc.want) || len(active)+len(off) != len(old.modules) {
			t.Fatalf("%s: %v %v %v", tc.selection, active, off, err)
		}
	}
	for _, args := range [][2]string{{"theme", "media"}, {"unknown", ""}, {"", ""}, {"theme,", ""}, {"order", "identity"}} {
		if _, _, err := ConfigureInstallation(args[0], args[1], false); err == nil || !Enabled("theme") || Enabled("order") {
			t.Fatalf("invalid plan changed registry: %v", args)
		}
	}
	if _, _, err := ConfigureInstallation("ratings", "", true); err == nil {
		t.Fatal("ignored legacy exclusion")
	}
	active, off, err := ConfigureInstallation("all", "", false)
	if err != nil || len(off) != 0 || len(active) != len(old.modules) {
		t.Fatal(active, off, err)
	}
}

func TestModuleThemeInstallationCycle(t *testing.T) {
	old := registered
	t.Cleanup(func() { registered = old })
	path := filepath.Join(t.TempDir(), "shop.db")
	open := func(selection string) sqlite.DB {
		t.Helper()
		if _, _, err := ConfigureInstallation(selection, "", false); err != nil {
			t.Fatal(err)
		}
		db, err := sqlite.OpenEnabled(path, Enabled)
		if err != nil {
			t.Fatal(err)
		}
		return db
	}
	ctx := t.Context()
	db := open("identity")
	var count int
	if err := db.QueryRow("SELECT count(*) FROM sqlite_schema WHERE name='theme_state'").Scan(&count); err != nil || count != 0 {
		t.Fatal("unexpected theme storage", err)
	}
	db.Close()
	db = open("theme")
	service := theme.Service{Store: db, Decoder: liquid.ZIP{}, Renderer: &liquid.Engine{}}
	info, err := service.Install(ctx, []byte(bundleZIP(t, "", "")))
	if err != nil {
		t.Fatal(err)
	}
	if err = service.Switch(ctx, info.ID, 0); err != nil {
		t.Fatal(err)
	}
	db.Close()
	db = open("identity")
	if Enabled("theme") || registered.specs["theme"] != nil {
		t.Fatal("disabled theme still published")
	}
	db.Close()
	db = open("theme")
	defer db.Close()
	service.Store = db
	state, err := db.Themes(ctx)
	if err != nil || state.Active != info.ID || state.Previous != theme.Default {
		t.Fatal("theme state lost after reinstallation", err)
	}
	if err = service.Switch(ctx, "", state.Revision); err != nil {
		t.Fatal(err)
	}
	state, err = db.Themes(ctx)
	if err != nil || state.Active != theme.Default {
		t.Fatal("rollback failed", err)
	}
}
