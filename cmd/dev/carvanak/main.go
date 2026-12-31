// The development CLI is built separately from the production server.
package main

import (
	"bytes"
	"carvanak/cmd/internal/plugindev"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/shared/plugins"
	"carvanak/internal/web"
	"context"
	"crypto/ed25519"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"reflect"
)

const usage = `carvanak plugin create DIR
carvanak plugin validate DIR
carvanak plugin build DIR NEW_DIRECTORY
carvanak plugin test DIR
carvanak plugin pack DIR KEY.seed OUT.zip
carvanak plugin update DIR KEY.seed SITE_DIRECTORY
carvanak plugin upgrade DIR KEY.seed SITE_DIRECTORY
carvanak keygen NEW_KEY.seed
carvanak fields ownership
carvanak fields scan|inventory|report|audit|strict DIR
carvanak refs audit
carvanak refs preview PORT MODULE [--status STATUS] [--kind KIND] [--party UUID] [--id UUID] [--compare] [AFTER_UUID]
carvanak refs apply PORT MODULE
carvanak docs audit MODULE
carvanak docs validate DIR
carvanak docs generate DIR > api.json
carvanak doctor`

func main() {
	if err := run(context.Background(), os.Args[1:]); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}

func run(ctx context.Context, args []string) error {
	if len(args) >= 2 && args[0] == "refs" && (args[1] == "preview" || args[1] == "apply") {
		return reconcile(ctx, args, os.Stdin, os.Stdout)
	}
	if len(args) == 2 && args[0] == "refs" && args[1] == "audit" {
		if err := auditHost(); err != nil {
			return err
		}
		fmt.Println("Optional reference ports verified:", sqlite.ReferenceConsumers())
		return nil
	}
	if len(args) == 1 {
		switch args[0] {
		case "--help", "help":
			fmt.Println(usage)
			return nil
		case "doctor":
			for _, name := range []string{"go", "node"} {
				if _, e := exec.LookPath(name); e != nil {
					return e
				}
			}
			for _, path := range []string{"go.mod", "internal/web/packages.json", "web/admin/node_modules/vite/bin/vite.js",
				"web/admin/ui/validate-design.mjs", "web/admin/node_modules/stylelint/package.json", "web/admin/node_modules/eslint/package.json", "web/admin/node_modules/vue-eslint-parser/package.json", "web/admin/node_modules/postcss-html/package.json"} {
				if _, e := os.Stat(path); e != nil {
					return e
				}
			}
			fmt.Println("Go, Node, Vite, design checks and CMS sources found")
			return nil
		}
	}
	if len(args) == 2 && args[0] == "keygen" {
		_, e := plugindev.Seed(args[1], true)
		return e
	}
	if len(args) == 2 && args[0] == "fields" && args[1] == "ownership" {
		return auditOwnership(os.Stdout)
	}
	if len(args) < 3 {
		return errors.New(usage)
	}
	action := args[0] + " " + args[1]
	if len(args) == 3 && (action == "fields scan" || action == "fields report" || action == "fields inventory" || action == "fields audit" || action == "fields strict") {
		p, err := plugindev.Load(args[2])
		if err != nil {
			return err
		}
		return fields(p, args[1], os.Stdout)
	}
	if action == "docs audit" && len(args) == 3 {
		count, err := web.AuditModule(os.DirFS("internal/web"), args[2])
		if err == nil {
			fmt.Printf("%s: %d operations verified\n", args[2], count)
		}
		return err
	}
	arity := map[string]int{"plugin create": 3, "plugin validate": 3, "plugin test": 3, "plugin build": 4, "plugin pack": 5, "plugin update": 5, "plugin upgrade": 5, "docs validate": 3, "docs generate": 3}
	if len(args) != arity[action] {
		return errors.New(usage)
	}
	publishing := action == "plugin update" || action == "plugin upgrade"
	dir := args[2]
	if action == "plugin create" {
		return plugindev.Create(dir)
	}
	if _, _, err := web.ConfigureInstallation(web.DefaultPluginModules(), "", false); err != nil {
		return err
	}
	p, err := plugindev.Load(dir)
	if err != nil {
		return err
	}
	if action != "docs generate" {
		if err := fields(p, "gate", os.Stderr); err != nil {
			return err
		}
	}
	if action == "plugin validate" || action == "plugin build" || action == "plugin pack" || publishing {
		if err := auditHost(); err != nil {
			return err
		}
	}
	if p.Package.Headless && p.Host != "" {
		if _, err = web.AuditModule(os.DirFS("internal/web"), p.Host); err != nil {
			return err
		}
	}
	switch action {
	case "docs generate":
		_, err = os.Stdout.Write(p.API)
		return err
	case "docs validate", "plugin validate":
		if action == "plugin validate" {
			if err := p.ValidateDesign(ctx); err != nil {
				return err
			}
		}
		fmt.Println(p.Package.ID, p.Package.Version, "OK")
		return nil
	case "plugin build":
		return p.Build(ctx, args[3])
	}
	tmp, err := os.MkdirTemp("", "carvanak-cli-*")
	if err != nil {
		return err
	}
	defer os.RemoveAll(tmp)
	build := filepath.Join(tmp, "release")
	{
		cmd := exec.CommandContext(ctx, "go", "test", ".")
		cmd.Dir = dir

		cmd.Stdout = os.Stderr
		cmd.Stderr = os.Stderr
		if err = cmd.Run(); err != nil {
			return err
		}
	}
	if err = p.Build(ctx, build); err != nil {
		return err
	}
	var key ed25519.PrivateKey
	if action == "plugin pack" || publishing {
		key, err = plugindev.Seed(args[3], false)
	} else {
		_, key, err = ed25519.GenerateKey(nil)
	}
	if err != nil {
		return err
	}
	raw, err := plugindev.Archive(build, key)
	if err != nil {
		return err
	}
	if err = exercise(ctx, tmp, p, raw, key.Public().(ed25519.PublicKey)); err != nil {
		return fmt.Errorf("runtime check: %w", err)
	}
	if publishing {
		return publishSite(ctx, args[4], p.Package.ID, raw, key.Public().(ed25519.PublicKey), action == "plugin upgrade")
	}
	if action == "plugin pack" {
		if err = plugindev.Publish(args[4], raw, key); err != nil {
			return err
		}
	}
	fmt.Println(p.Package.ID, p.Package.Version, "verified")
	return nil
}

// Exercise the production loader with a throwaway installation, never a site DB.
func exercise(ctx context.Context, tmp string, project plugindev.Project, raw []byte, pub ed25519.PublicKey) error {
	id := project.Package.ID
	db, err := sqlite.Open(filepath.Join(tmp, "scratch.db"))
	if err != nil {
		return err
	}
	defer db.Close()
	if _, err = db.ManagePlugins(ctx, true); err != nil {
		return err
	}
	engine, err := web.LocalPlugins(db)
	if err != nil {
		return err
	}
	defer engine.Close()
	if err = web.TrustPublisher(engine, pub); err != nil {
		return err
	}
	if _, err = engine.InstallZIP(ctx, false, 0, raw); !errors.Is(err, plugins.ErrForbidden) {
		return errors.New("owner check failed")
	}
	state, err := engine.InstallZIP(ctx, true, 0, raw)
	if err != nil {
		return err
	}
	item := state.Installed[id]
	if !item.Active || item.Digest != plugins.Digest(raw) {
		return errors.New("inactive release or digest mismatch")
	}
	release, err := engine.Release(ctx, item)
	if err != nil {
		return err
	}
	if project.Host != "" {
		test := project.Execution
		var got []byte
		var runErr error
		if !project.Package.Headless {
			got, runErr = release.Run(ctx, test.Request)
		} else {
			got, runErr = release.Exchange(ctx, map[string]any{"method": "execute", "request": test.Request}, func(string, json.RawMessage) (any, error) { return nil, plugins.ErrForbidden })
		}
		if runErr != nil {
			return fmt.Errorf("guest execution: %w", runErr)
		}
		var actual, want any
		if json.Unmarshal(got, &actual) != nil || json.Unmarshal(test.Expect, &want) != nil || !reflect.DeepEqual(actual, want) {
			return errors.New("guest execution mismatch")
		}
	}
	for _, c := range project.Checks {
		if _, err := engine.InvokeStaff(ctx, nil, id, c.Route, c.Method, c.Body); !errors.Is(err, plugins.ErrForbidden) {
			return fmt.Errorf("%s: expected denial without grants", c.Operation)
		}
		var got json.RawMessage
		if key := release.Permission(c.Route, c.Method); key != "" && key != "owner" {
			got, err = engine.InvokeStaff(ctx, []string{key}, id, c.Route, c.Method, c.Body)
		} else {
			got, err = engine.Invoke(ctx, true, id, c.Route, c.Method, c.Body)
		}
		if err != nil {
			return fmt.Errorf("%s: %w", c.Operation, err)
		}
		var actual, expected any
		decode := func(b []byte, to *any) error {
			d := json.NewDecoder(bytes.NewReader(b))
			d.UseNumber()
			return d.Decode(to)
		}
		if decode(got, &actual) != nil || decode(c.Expect, &expected) != nil || !reflect.DeepEqual(actual, expected) {
			return fmt.Errorf("unexpected result for %s", c.Operation)
		}
	}
	// Exercise preservation with distinct data. A reset to the initial document
	// on reinstall would pass a comparison of untouched values.
	_, version, err := db.PluginDocument(ctx, id)
	if err != nil {
		return err
	}
	before := []byte(`{"cli_preservation_check":true}`)
	if err = db.ReplacePluginDocument(ctx, id, state.Revision, version, before); err != nil {
		return err
	}
	before, version, err = db.PluginDocument(ctx, id)
	if err != nil {
		return err
	}
	for _, action := range []string{"disable", "enable", "disable", "uninstall"} {
		state, err = engine.Change(ctx, true, plugins.Command{ID: id, Version: item.Version, Action: action, Revision: state.Revision})
		if err != nil {
			return fmt.Errorf("%s: %w", action, err)
		}
		if state.Installed[id].Active != (action == "enable") {
			return fmt.Errorf("incorrect active state after %s", action)
		}
	}
	if _, exists := state.Installed[id]; exists {
		return errors.New("uninstall failed")
	}
	state, err = engine.InstallZIP(ctx, true, state.Revision, raw)
	if err != nil {
		return err
	}
	after, newVersion, err := db.PluginDocument(ctx, id)
	if err != nil {
		return err
	}
	if !state.Installed[id].Active || version != newVersion || !bytes.Equal(before, after) {
		return errors.New("reinstall lost state")
	}
	return nil
}

// Local deployment uses the same filesystem authority as the server CLI.
// The installed archive must verify under the same publisher before any write.
func updateSite(ctx context.Context, dir, id string, raw []byte, pub ed25519.PublicKey) error {
	return publishSite(ctx, dir, id, raw, pub, false)
}
func publishSite(ctx context.Context, dir, id string, raw []byte, pub ed25519.PublicKey, upgrade bool) error {
	db, err := sqlite.OpenPluginStore(filepath.Join(dir, "shop.db"))
	if err != nil {
		return err
	}
	defer db.Close()
	engine, err := web.LocalPlugins(db)
	if err != nil {
		return err
	}
	defer engine.Close()
	if err = web.TrustPublisher(engine, pub); err != nil {
		return err
	}
	state, err := engine.List(ctx, true)
	if err != nil {
		return err
	}
	manifest, files, err := plugins.Verify(raw, pub)
	if err != nil {
		return err
	}
	if manifest.ID != id {
		return plugins.ErrConflict
	}
	var rules map[string]contractPolicy
	if err = json.Unmarshal(policyJSON, &rules); err != nil {
		return err
	}
	if err = checkProviders(ctx, engine, state, manifest.Package, files[plugins.Spec], rules); err != nil {
		return err
	}
	var current plugins.Listing
	if upgrade {
		current, err = engine.UpgradeZIP(ctx, true, id, state.Revision, raw, rules[id].Upgrades)
	} else {
		current, err = engine.UpdateZIP(ctx, true, id, state.Revision, raw)
	}
	if err != nil {
		return err
	}
	item := current.Installed[id]
	if !item.Active || item.Digest != plugins.Digest(raw) {
		return plugins.ErrConflict
	}
	fmt.Printf("%s verified %d -> %d %s\n", id, state.Revision, current.Revision, item.Digest)
	return nil
}
