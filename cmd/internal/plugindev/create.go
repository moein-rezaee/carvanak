package plugindev

import (
	"carvanak/internal/shared/plugins"
	"embed"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"slices"
	"strings"
)

//go:embed template/*
var scaffold embed.FS

func Create(dir string) error {
	id := filepath.Base(dir)
	if !idPattern.MatchString(id) || id == "plugins" || id == "identity" || len(id) > 40 {
		return fmt.Errorf("use a lowercase plugin directory name up to 40 characters")
	}
	if err := checkExisting(id); err != nil {
		return err
	}
	name := ""
	for _, part := range strings.Split(id, "-") {
		if part == "" {
			return fmt.Errorf("empty identifier segment")
		}
		name += strings.ToUpper(part[:1]) + part[1:]
	}
	if err := os.Mkdir(dir, 0755); err != nil {
		return err
	}
	complete := false
	defer func() {
		if !complete {
			os.RemoveAll(dir)
		}
	}()
	files, err := scaffold.ReadDir("template")
	if err != nil {
		return err
	}
	replace := strings.NewReplacer("{{ID}}", id, "{{NAME}}", name)
	for _, f := range files {
		b, err := scaffold.ReadFile("template/" + f.Name())
		if err != nil {
			return err
		}
		if err = os.WriteFile(filepath.Join(dir, strings.TrimSuffix(f.Name(), ".tmpl")), []byte(replace.Replace(string(b))), 0644); err != nil {
			return err
		}
	}
	m := plugins.Package{ID: id, Modules: []string{id}, Requires: []string{"identity"}, Access: "owner", License: "free", Version: "1.0.0", Export: "Carvanak" + name, Title: "نمونهٔ " + name, English: name}
	b, err := json.MarshalIndent(m, "", "  ")
	if err != nil {
		return err
	}
	if err = os.WriteFile(filepath.Join(dir, "manifest.json"), append(b, '\n'), 0644); err != nil {
		return err
	}
	if err = os.WriteFile(filepath.Join(dir, "go.mod"), []byte("module example.local/"+id+"\n\ngo 1.27.0\n"), 0644); err != nil {
		return err
	}
	_, err = Load(dir)
	complete = err == nil
	return err
}

// Search the source inventory, including modules disabled on this installation.
func checkExisting(id string) error {
	root, err := os.Getwd()
	if err != nil {
		return err
	}
	for {
		if _, err = os.Stat(filepath.Join(root, "internal/web/packages.json")); err == nil {
			break
		}
		next := filepath.Dir(root)
		if next == root {
			return fmt.Errorf("CMS source inventory unavailable")
		}
		root = next
	}
	for _, pattern := range []string{"internal/" + id, "internal/web/modules/" + id + ".json", "web/admin/modules/" + id, "web/admin/pages/" + id + ".ts", "packaging/" + id, "web/admin/modules/*/pages/" + id + ".vue"} {
		paths, e := filepath.Glob(filepath.Join(root, pattern))
		if e != nil {
			return e
		}
		if len(paths) > 0 {
			return fmt.Errorf("%s already exists at %s; extend that source", id, paths[0])
		}
	}
	for _, pattern := range []string{"internal/web/modules/*.json", "packaging/*/manifest.json"} {
		paths, e := filepath.Glob(filepath.Join(root, pattern))
		if e != nil {
			return e
		}
		for _, f := range paths {
			var item struct {
				ID      string
				Modules []string
				Admin   []struct{ Anchor string }
			}
			b, e := os.ReadFile(f)
			if e != nil {
				return e
			}
			if e = json.Unmarshal(b, &item); e != nil {
				return e
			}
			if item.ID == id || slices.Contains(item.Modules, id) {
				return fmt.Errorf("existing module %s in %s", id, f)
			}
			for _, page := range item.Admin {
				if page.Anchor == id {
					return fmt.Errorf("page %s already registered in %s", id, f)
				}
			}
		}
	}
	return nil
}
