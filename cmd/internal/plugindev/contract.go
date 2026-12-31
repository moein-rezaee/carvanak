package plugindev

import (
	"bytes"
	"carvanak/internal/shared/plugins"
	"carvanak/internal/shared/scalarcheck"
	"encoding/json"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"regexp"
	"slices"
	"strings"
)

// Checks are bound to the operation ID, so a route is never copied into test configuration.
type Check struct {
	Operation string          `json:"operation"`
	Body      json.RawMessage `json:"body,omitempty"`
	Expect    json.RawMessage `json:"expect"`
	Route     string          `json:"-"`
	Method    string          `json:"-"`
}
type ExecutionCheck struct {
	Request json.RawMessage `json:"request"`
	Expect  json.RawMessage `json:"expect"`
}
type Project struct {
	FieldCoverage bool               `json:"fieldCoverage,omitempty"`
	Menu          *plugins.PanelMenu `json:"menu,omitempty"`
	PanelExport   string             `json:"panelExport,omitempty"`
	Execution     *ExecutionCheck    `json:"execution,omitempty"`
	DesignSystem  string             `json:"designSystem"`
	Checks        []Check            `json:"checks,omitempty"`
	Host          string             `json:"host,omitempty"`
	Vue           string             `json:"vue,omitempty"`
	Initial       map[string]any     `json:"initial"`
	Labels        map[string]string  `json:"labels,omitempty"`
	Dir           string             `json:"-"`
	Package       plugins.Package    `json:"-"`
	API           []byte             `json:"-"`
}

func readJSON(path string, v any) error {
	raw, e := os.ReadFile(path)
	if e != nil {
		return e
	}
	d := json.NewDecoder(bytes.NewReader(raw))
	d.DisallowUnknownFields()
	d.UseNumber()
	if e = d.Decode(v); e != nil {
		return fmt.Errorf("%s: %w", path, e)
	}
	if d.Decode(new(any)) != io.EOF {
		return fmt.Errorf("%s: trailing data", path)
	}
	return nil
}

var idPattern = regexp.MustCompile("^[a-z][a-z0-9-]{0,47}$")

func Load(dir string) (Project, error) {
	p := Project{Dir: dir}
	if e := readJSON(filepath.Join(dir, "plugin.json"), &p); e != nil {
		return p, e
	}
	spec := filepath.Join(dir, "api.json")
	if p.Host != "" {
		var catalog []plugins.Package
		if e := readJSON("internal/web/packages.json", &catalog); e != nil {
			return p, e
		}
		for _, candidate := range catalog {
			if candidate.ID == p.Host {
				p.Package = candidate
			}
		}
		if p.Package.ID == "" {
			return p, fmt.Errorf("unknown host contract %q", p.Host)
		}
		spec = filepath.Join("internal/web", p.Host+".openapi.json")
	} else if e := readJSON(filepath.Join(dir, "manifest.json"), &p.Package); e != nil {
		return p, e
	}
	if p.PanelExport != "" {
		if p.Host == "" || !p.Package.Headless {
			return p, fmt.Errorf("panelExport requires a headless host contract")
		}
		p.Package.Export = p.PanelExport
	}
	if p.Menu != nil {
		p.Package.Menu = p.Menu
	}
	m := p.Package
	if p.Initial == nil || m.ID == "plugins" || !idPattern.MatchString(m.ID) || !slices.Contains(m.Modules, m.ID) || !plugins.ValidMetadata(m) || m.License != "free" {
		return p, fmt.Errorf("invalid package metadata or initial document")
	}
	seen := map[string]bool{}
	for _, id := range append(slices.Clone(m.Modules), m.Requires...) {
		if seen[id] || !idPattern.MatchString(id) {
			return p, fmt.Errorf("invalid or duplicate module/dependency %q", id)
		}
		seen[id] = true
	}
	if _, e := plugins.New(nil, m.Requires, []plugins.Package{m}); e != nil {
		return p, e
	}
	if p.Vue != "" && !filepath.IsLocal(p.Vue) {
		return p, fmt.Errorf("Vue entry must be relative to web/admin")
	}
	var err error
	p.API, err = os.ReadFile(spec)
	if err != nil {
		return p, err
	}
	if err = checkSpec(m, p.API, p.Host != "", p.Checks); err != nil {
		return p, err
	}
	if p.Host != "" && (p.Execution == nil || len(p.Execution.Request) == 0 || len(p.Execution.Expect) == 0 || string(p.Execution.Expect) == "null") {
		return p, fmt.Errorf("host adapter requires a domain execution check")
	}
	if m.Headless {
		if p.Host != "" {
			routes, err := os.ReadFile(filepath.Join("internal", p.Host, "contract", "routes.json"))
			if err != nil {
				return p, err
			}
			p.Initial["routes"] = json.RawMessage(routes)
			raw, _ := json.Marshal(p.Initial)
			if _, err := plugins.ParseCollections(raw); err != nil {
				return p, fmt.Errorf("invalid signed collections: %w", err)
			}
		}
		if (!m.HasPanel() && p.Vue != "") || (p.Host != "" && len(p.Checks) > 0) || (p.Host == "" && (len(p.Checks) == 0 || p.Execution != nil)) {
			return p, fmt.Errorf("headless requires matching runtime checks and a declared export for a panel")
		}
		info, err := os.Lstat(filepath.Join(dir, "main.go"))
		if err != nil || !info.Mode().IsRegular() {
			return p, fmt.Errorf("headless plugin requires executable main.go")
		}
		if !m.HasPanel() {
			return p, nil
		}
	}
	inputs := []string{filepath.Join(dir, "main.go")}
	if p.Vue != "" {
		inputs = append(inputs, filepath.Join("web/admin", p.Vue))
	} else {
		inputs = append(inputs, filepath.Join(dir, "page.js"), filepath.Join(dir, "page.css"))
	}
	for _, path := range inputs {
		info, e := os.Stat(path)
		if e != nil {
			return p, e
		}
		if !info.Mode().IsRegular() || info.Size() == 0 {
			return p, fmt.Errorf("empty or invalid source: %s", path)
		}
	}
	return p, nil
}

type security []map[string][]string

func checkSpec(m plugins.Package, raw []byte, host bool, checks []Check) error {
	var d struct {
		OpenAPI    string
		Info       struct{ Title, Version string }
		Security   security
		Components struct {
			SecuritySchemes map[string]struct{ Type, In, Name string }
		}
		Paths map[string]map[string]struct {
			OperationID, Summary string
			RecordMode           string `json:"x-record-mode"`
			Permission           string `json:"x-permission"`
			Security             security
			Responses            map[string]json.RawMessage
		}
	}
	if err := json.Unmarshal(raw, &d); err != nil {
		return err
	}
	if !strings.HasPrefix(d.OpenAPI, "3.") || d.Info.Version != m.Version || d.Info.Title == "" || len(d.Paths) == 0 {
		return fmt.Errorf("invalid OpenAPI metadata or version mismatch")
	}

	if !host && !plugins.ValidOperations(m, raw) {
		return fmt.Errorf("invalid extension routes, summary or response")
	}
	ids := map[string]bool{}
	for path, ops := range d.Paths {
		if len(ops) == 0 {
			return fmt.Errorf("empty path %s", path)
		}
		for method, op := range ops {
			id := op.OperationID
			if host && m.Headless {
				if id == "" || ids[id] || op.Summary == "" || op.Permission == "" {
					return fmt.Errorf("invalid headless operation")
				}
				ids[id] = true
				continue
			}
			if strings.TrimSpace(id) == "" || ids[id] || op.Summary == "" || m.Access == "owner" && op.Permission != "" && op.Permission != m.Access || m.Access == "delegated" && op.Permission != "owner" && !plugins.ValidGrant(m.ID, op.Permission) {
				return fmt.Errorf("%s %s: invalid operation or permission %q", method, path, id)
			}
			ids[id] = true
			covered := false
			for i := range checks {
				if checks[i].Operation == id {
					covered = true
					checks[i].Method = method
					checks[i].Route = path
				}
			}
			if op.RecordMode != "" && !covered {
				return fmt.Errorf("%s: record operation requires a runtime check", id)
			}
			schemes := op.Security
			if schemes == nil {
				schemes = d.Security
			}
			if len(schemes) != 1 || len(schemes[0]) != 1 {
				return fmt.Errorf("%s: expected one authenticated session", id)
			}
			for name, scopes := range schemes[0] {
				s := d.Components.SecuritySchemes[name]
				if s.Type != "apiKey" || s.In != "cookie" || s.Name != "carvanak" || scopes == nil || len(scopes) != 0 {
					return fmt.Errorf("%s: invalid session scheme", id)
				}
			}
			for _, code := range []string{"401", "403"} {
				if op.Responses[code] == nil {
					return fmt.Errorf("%s missing %s", id, code)
				}
			}
			if op.Responses["200"] == nil && op.Responses["204"] == nil {
				return fmt.Errorf("%s missing success response", id)
			}
		}
	}
	for _, check := range checks {
		if host || check.Method == "" || len(check.Expect) == 0 {
			return fmt.Errorf("invalid WASI check for operation %q", check.Operation)
		}
	}
	gaps, err := scalarcheck.Responses(m.ID, raw)
	if err != nil {
		return err
	}
	if len(gaps) > 0 {
		return fmt.Errorf("missing Scalar payload: %v", gaps)
	}
	return nil
}
