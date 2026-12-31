package web

import (
	"bytes"
	"carvanak/internal/platform/i18n"
	"embed"
	"encoding/json"
	"fmt"
	"io"
	"io/fs"
	"regexp"
	"strings"
)

// Only trusted, compiled-in contributions can register management surfaces.
//
//go:embed modules/*.json *.openapi.json locales/*/*.json locales/policy.json
var builtins embed.FS

type adminPage struct {
	ReferenceConsumer                                         bool   `json:"-"`
	Actor, Export, Bundle, Grants                             string `json:"-"`
	ModuleFa, ModuleEn                                        string `json:"-"`
	Anchor, Fa, En, GroupFa, GroupEn, Icon, Permission, Needs string
	Order                                                     int
	Module                                                    string `json:",omitempty"`
}
type module struct {
	messages                                        *i18n.Catalog
	Format                                          int
	Contribution                                    *contribution
	bindings                                        []operationBinding
	ID, Fa, En, GuideFa, GuideEn, Document, OpenAPI string
	Admin                                           []adminPage
	Requires                                        []string
}
type registry struct {
	dormant  []module
	excluded map[string]bool
	panelV1  bool
	modules  []module
	specs    map[string][]byte
}

func readRegistry(files fs.FS) (registry, error) {
	var out registry
	out.specs = make(map[string][]byte)
	entries, err := fs.ReadDir(files, "modules")
	if err != nil {
		return out, err
	}
	key := regexp.MustCompile("^[a-z][a-z0-9-]*$")
	ids := map[string]bool{}
	anchors := map[string]bool{}
	for _, entry := range entries {
		if !strings.HasSuffix(entry.Name(), ".json") {
			continue
		}
		data, e := fs.ReadFile(files, "modules/"+entry.Name())
		if e != nil {
			return out, e
		}
		var m module
		d := json.NewDecoder(bytes.NewReader(data))
		d.DisallowUnknownFields()
		if e = d.Decode(&m); e != nil {
			return out, fmt.Errorf("%s: %w", entry.Name(), e)
		}
		if d.Decode(new(any)) != io.EOF || !key.MatchString(m.ID) || entry.Name() != m.ID+".json" || m.Document != "docs/modules/"+m.ID+".md" || m.Fa == "" || m.En == "" || m.GuideFa == "" || m.GuideEn == "" {
			return out, fmt.Errorf("invalid module descriptor %s", entry.Name())
		}
		for _, p := range m.Admin {
			if !key.MatchString(p.Anchor) || anchors[p.Anchor] || p.Fa == "" || p.En == "" {
				return out, fmt.Errorf("invalid or duplicate page %q", p.Anchor)
			}
			anchors[p.Anchor] = true
		}
		dir := "locales/" + m.ID
		if filesFound, err := fs.Glob(files, dir+"/*.json"); err != nil {
			return out, err
		} else if len(filesFound) > 0 {
			m.messages, e = i18n.Load(files, dir, pilotLanguages.Base)
			if e != nil {
				return out, e
			}
		}
		if m.OpenAPI != "" {
			if m.OpenAPI != m.ID+".openapi.json" {
				return out, fmt.Errorf("invalid spec path for %s", m.ID)
			}
			spec, e := fs.ReadFile(files, m.OpenAPI)
			if e != nil {
				return out, e
			}
			var doc struct {
				OpenAPI string
				Info    struct{ Title, Version string }
				Paths   map[string]json.RawMessage
			}
			if json.Unmarshal(spec, &doc) != nil || !strings.HasPrefix(doc.OpenAPI, "3.") || doc.Info.Title == "" || doc.Info.Version == "" || len(doc.Paths) == 0 {
				return out, fmt.Errorf("invalid OpenAPI for %s", m.ID)
			}
			if m.messages != nil {
				spec, e = localizeExamples(spec, m.messages)
				if e != nil {
					return out, e
				}
			}
			out.specs[m.ID] = spec
		}
		if err := validateContribution(&m, out.specs[m.ID], ids); err != nil {
			return out, fmt.Errorf("%s: %w", m.ID, err)
		}
		out.modules = append(out.modules, m)
	}
	return out, nil
}

// Resolve optional modules once at startup, before building routes and opening SQLite.
func (r registry) without(id string) registry {
	enabled := registry{specs: make(map[string][]byte)}
	for _, m := range r.modules {
		if m.ID != id {
			enabled.modules = append(enabled.modules, m)
			if b, ok := r.specs[m.ID]; ok {
				enabled.specs[m.ID] = b
			}
		}
	}
	return enabled
}

var registered = func() registry {
	r, e := readRegistry(builtins)
	if e != nil {
		panic(e)
	}
	return r
}()
