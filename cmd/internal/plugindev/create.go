package plugindev

import (
	"carvanak/internal/shared/plugins"
	"embed"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
)

//go:embed template/*
var scaffold embed.FS

func Create(dir string) error {
	id := filepath.Base(dir)
	if !idPattern.MatchString(id) || id == "plugins" || id == "identity" || len(id) > 40 {
		return fmt.Errorf("use a lowercase plugin directory name up to 40 characters")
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
