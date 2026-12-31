package main

import (
	"bytes"
	"carvanak/cmd/internal/plugindev"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/shared/plugins"
	"carvanak/internal/web"
	"crypto/ed25519"
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestUpgradeSite(t *testing.T) {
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
	read := func(p string) []byte { t.Helper(); b, err := os.ReadFile(p); must(err); return b }
	_, _, err := web.ConfigureInstallation(web.DefaultPluginModules(), "", false)
	must(err)
	t.Cleanup(func() { web.ConfigureInstallation("all", "", false) })
	key, err := plugindev.Seed(filepath.Join(dir, "test.seed"), false)
	must(err)
	pub := key.Public().(ed25519.PublicKey)
	site := t.TempDir()
	db, err := sqlite.Open(filepath.Join(site, "shop.db"))
	must(err)
	defer db.Close()
	_, err = db.ManagePlugins(ctx, true)
	must(err)
	engine, err := web.LocalPlugins(db)
	must(err)
	defer engine.Close()
	must(web.TrustPublisher(engine, pub))
	target := read(filepath.Join(dir, "party.zip"))
	manifest, files, err := plugins.Verify(target, pub)
	must(err)
	build := t.TempDir()
	write := func(name string, b []byte) {
		path := filepath.Join(build, name)
		must(os.MkdirAll(filepath.Dir(path), 0700))
		must(os.WriteFile(path, b, 0600))
	}
	// The release before ListParties had no panel or list grant.
	previous := manifest.Package
	previous.Export, previous.Menu = "", nil
	pkg, err := json.Marshal(previous)
	must(err)
	write("manifest.json", pkg)
	for _, k := range []string{plugins.Backend, plugins.Plan, plugins.Locale} {
		write(k, files[k])
	}
	write(plugins.Spec, read("testdata/party-before-list.json"))
	prior, err := plugindev.Archive(build, key)
	must(err)
	users := read(filepath.Join(dir, "users.zip"))
	um, uf, err := plugins.Verify(users, pub)
	must(err)
	var rules map[string]contractPolicy
	must(json.Unmarshal(policyJSON, &rules))
	preflight := func(s plugins.Listing) error {
		return checkProviders(ctx, engine, s, um.Package, uf[plugins.Spec], rules)
	}
	must(preflight(plugins.Listing{}))
	state, err := engine.InstallZIP(ctx, true, 0, prior)
	must(err)
	if err = preflight(state); !errors.Is(err, plugins.ErrConflict) || !strings.Contains(err.Error(), "/list") {
		t.Fatal("missing operation", err)
	}
	_, v, err := db.PluginDocument(ctx, "party")
	must(err)
	must(db.ReplacePluginDocument(ctx, "party", state.Revision, v, []byte(`{"persistent":true}`)))
	before, version, err := db.PluginDocument(ctx, "party")
	must(err)
	verify := func(rev int64, raw []byte) plugins.Listing {
		t.Helper()
		s, err := engine.List(ctx, true)
		must(err)
		data, n, err := db.PluginDocument(ctx, "party")
		must(err)
		if s.Revision != rev || s.Installed["party"].Digest != plugins.Digest(raw) || !s.Installed["party"].Active || n != version || !bytes.Equal(before, data) {
			t.Fatal("unexpected data or revision", s.Revision)
		}
		return s
	}
	if !errors.Is(updateSite(ctx, site, "party", target, pub), plugins.ErrConflict) {
		t.Fatal("ordinary update accepted a changed contract")
	}
	if _, err = engine.UpgradeZIP(ctx, true, "party", 1, target, map[string]string{}); !errors.Is(err, plugins.ErrConflict) {
		t.Fatal("unreviewed transition", err)
	}
	if _, err = engine.UpgradeZIP(ctx, false, "party", 1, target, rules["party"].Upgrades); !errors.Is(err, plugins.ErrForbidden) {
		t.Fatal("non-owner", err)
	}
	verify(1, prior)
	for range 2 {
		must(publishSite(ctx, site, "party", target, pub, true))
	}
	must(preflight(verify(2, target)))
	_, err = engine.Change(ctx, true, plugins.Command{ID: "party", Version: manifest.Version, Revision: 2, Action: "rollback"})
	must(err)
	verify(3, prior)
}
