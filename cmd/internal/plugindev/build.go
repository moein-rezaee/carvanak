package plugindev

import (
	"bytes"
	"carvanak/internal/shared/plugins"
	"context"
	"encoding/json"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
)

func run(ctx context.Context, dir string, env []string, name string, args ...string) error {
	cmd := exec.CommandContext(ctx, name, args...)
	cmd.Dir = dir
	cmd.Env = append(cmd.Environ(), env...)
	cmd.Stdout = os.Stderr
	cmd.Stderr = os.Stderr
	if e := cmd.Run(); e != nil {
		return fmt.Errorf("%s: %w", name, e)
	}
	return nil
}

// ValidateDesign runs the same policy for source checks, builds and signed updates.
func (p Project) ValidateDesign(ctx context.Context) error {
	if !p.Package.HasPanel() {
		return nil
	}
	dir, err := filepath.Abs(p.Dir)
	if err != nil {
		return err
	}
	return run(ctx, "web/admin", nil, "node", "ui/validate-design.mjs", p.DesignSystem, dir, p.Vue)
}

// Build writes into a fresh staging directory, never a previous build.
func (p Project) Build(ctx context.Context, dir string) error {
	if err := p.ValidateDesign(ctx); err != nil {
		return err
	}
	dir, err := filepath.Abs(dir)
	if err != nil {
		return err
	}
	if err = os.Mkdir(dir, 0755); err != nil {
		return err
	}
	complete := false
	defer func() {
		if !complete {
			os.RemoveAll(dir)
		}
	}()
	for _, sub := range []string{"backend", "frontend", "locales", "migrations", "openapi"} {
		if err = os.Mkdir(filepath.Join(dir, sub), 0755); err != nil {
			return err
		}
	}
	if err = run(ctx, p.Dir, []string{"GOOS=wasip1", "GOARCH=wasm", "CGO_ENABLED=0"}, "go", "build", "-buildvcs=false", "-trimpath", "-ldflags=-s -w", "-o", filepath.Join(dir, plugins.Backend), "."); err != nil {
		return err
	}
	if p.Package.HasPanel() {
		front := filepath.Join(dir, "frontend")
		if p.Vue != "" {
			err = run(ctx, "web/admin", []string{"CARVANAK_ENTRY=" + p.Vue, "CARVANAK_EXPORT=" + p.Package.Export, "CARVANAK_OUT=" + front}, "node", "node_modules/vite/bin/vite.js", "build", "--config", "plugin.config.js")
			if err != nil {
				return err
			}
		} else {
			for _, file := range []string{"page.js", "page.css"} {
				b, e := os.ReadFile(filepath.Join(p.Dir, file))
				if e != nil {
					return e
				}
				if e = os.WriteFile(filepath.Join(front, file), b, 0644); e != nil {
					return e
				}
			}
		}
		script, e := os.ReadFile(filepath.Join(dir, plugins.Script))
		if e != nil {
			return e
		}
		if !bytes.Contains(script, []byte(p.Package.Export)) {
			return fmt.Errorf("missing frontend export %s", p.Package.Export)
		}
		if e = run(ctx, dir, nil, "node", "--check", plugins.Script); e != nil {
			return e
		}
	}
	if p.Labels == nil {
		p.Labels = map[string]string{}
	}
	p.Labels["title"] = p.Package.Title
	for name, value := range map[string]any{"manifest.json": p.Package, plugins.Plan: p.Initial, plugins.Locale: p.Labels} {
		b, e := json.Marshal(value)
		if e != nil {
			return e
		}
		if e = os.WriteFile(filepath.Join(dir, name), b, 0644); e != nil {
			return e
		}
	}
	if err = os.WriteFile(filepath.Join(dir, plugins.Spec), p.API, 0644); err != nil {
		return err
	}
	complete = true
	return nil
}
