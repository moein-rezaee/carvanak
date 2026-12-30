package main

import (
	"bytes"
	"carvanak/cmd/internal/plugindev"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/shared/plugins"
	"carvanak/internal/web"
	"crypto/ed25519"
	"errors"
	"os"
	"path/filepath"
	"testing"
)

// packaging/check-cli.sh supplies a real independent WASI package.
func TestUpdateSite(t *testing.T) {
	dir := os.Getenv("CARVANAK_TEST_ZIPS")
	if dir == "" {
		t.Skip("run packaging/check-cli.sh")
	}
	ctx := t.Context()
	must := func(err error) {
		t.Helper()
		if err != nil {
			t.Fatal(err)
		}
	}
	if _, _, err := web.ConfigureInstallation(web.DefaultPluginModules(), "", false); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { web.ConfigureInstallation("all", "", false) })
	site := t.TempDir()
	key, err := plugindev.Seed(filepath.Join(dir, "test.seed"), false)
	must(err)
	pub := key.Public().(ed25519.PublicKey)
	db, err := sqlite.Open(filepath.Join(site, "shop.db"))
	must(err)
	defer db.Close()
	_, err = db.ManagePlugins(ctx, true)
	must(err)
	e, err := web.LocalPlugins(db)
	must(err)
	defer e.Close()
	must(web.TrustPublisher(e, pub))
	const id = "third-example"
	build := filepath.Join(dir, "out")
	raw, err := plugindev.Archive(build, key)
	must(err)
	if err = updateSite(ctx, site, id, raw, pub); !errors.Is(err, plugins.ErrConflict) {
		t.Fatal("must not install", err)
	}
	s, err := e.InstallZIP(ctx, true, 0, raw)
	must(err)
	_, version, err := db.PluginDocument(ctx, id)
	must(err)
	must(db.ReplacePluginDocument(ctx, id, s.Revision, version, []byte(`{"persistent":true}`)))
	before, v, err := db.PluginDocument(ctx, id)
	must(err)
	path := filepath.Join(build, plugins.Style)
	css, err := os.ReadFile(path)
	must(err)
	must(os.WriteFile(path, append(css, []byte("\n/* rebuild */")...), 0600))
	next, err := plugindev.Archive(build, key)
	must(err)
	if _, err = e.UpdateZIP(ctx, false, id, 1, next); !errors.Is(err, plugins.ErrForbidden) {
		t.Fatal(err)
	}
	wrong, _, err := ed25519.GenerateKey(nil)
	must(err)
	if updateSite(ctx, site, id, next, wrong) == nil {
		t.Fatal("publisher mismatch")
	}
	must(updateSite(ctx, site, id, next, pub))
	must(updateSite(ctx, site, id, next, pub))
	if _, err = e.UpdateZIP(ctx, true, id, 1, raw); !errors.Is(err, plugins.ErrConflict) {
		t.Fatal(err)
	}
	must(os.WriteFile(filepath.Join(build, plugins.Plan), []byte(`{"incompatible":true}`), 0600))
	incompatible, err := plugindev.Archive(build, key)
	must(err)
	if !errors.Is(updateSite(ctx, site, id, incompatible, pub), plugins.ErrConflict) {
		t.Fatal("migration accepted")
	}
	s, err = e.List(ctx, true)
	must(err)
	after, v2, err := db.PluginDocument(ctx, id)
	must(err)
	if s.Revision != 2 || !s.Installed[id].Active || s.Installed[id].Digest != plugins.Digest(next) || v != v2 || !bytes.Equal(before, after) {
		t.Fatal("update changed state")
	}
	s, err = e.Change(ctx, true, plugins.Command{ID: id, Action: "rollback", Version: s.Installed[id].Version, Revision: 2})
	must(err)
	if s.Installed[id].Digest != plugins.Digest(raw) {
		t.Fatal("rollback lost original")
	}
}
