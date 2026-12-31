package web

import (
	"carvanak/internal/identity"
	"carvanak/internal/shared/partyref"
	_ "embed"
	"encoding/json"
	"html/template"
	"net/http"
	"strings"
)

type DocumentationRenderer interface {
	ServeHTTP(http.ResponseWriter, *http.Request)
}

//go:embed modules.html
var indexHTML string
var moduleIndex = template.Must(template.New("modules").Parse(indexHTML))

//go:embed scalar/standalone.js.gz
var scalarJS []byte

//go:embed scalar/reference.css
var referenceCSS string

// Only embedded references use the dashboard spacing. Keep the standalone layout intact.
const panelReferenceCSS = `
.document-selector button[aria-haspopup=listbox] {width:fit-content;max-width:100%;padding:5px 10px;background:var(--scalar-background-1);color:var(--scalar-color-1);border-radius:6px}
.document-selector button[aria-haspopup=listbox]:hover {background:var(--scalar-background-3)}
.references-rendered .section-container {padding-inline: 0 !important}
.references-rendered .section-container .section.section-with-divider {
  padding: 24px clamp(16px, 2.5vw, 24px) !important;
  gap: 24px;
  box-sizing: border-box;
}
.references-rendered .section-content {min-width: 0}
.scalar-api-references-standalone-mobile .references-rendered :is(.section-container,.section-with-divider) {scroll-margin-block-start: 52px}
`

type Scalar struct{}

func (Scalar) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if strings.HasSuffix(r.URL.Path, "/reference.js") {
		w.Header().Set("Content-Type", "text/javascript; charset=utf-8")
		w.Header().Set("Content-Encoding", "gzip")
		w.Write(scalarJS)
		return
	}
	id := strings.TrimPrefix(r.URL.Path, "/admin/docs/")
	if _, ok := currentRegistry(r).specs[id]; ok {
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		ancestor := "'none'"
		if r.URL.Query().Get("panel") == "1" {
			ancestor = "'self'"
		}
		w.Header().Set("Content-Security-Policy", "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; connect-src 'self'; worker-src blob:; frame-ancestors "+ancestor+"; base-uri 'none'")
		url := "/admin/docs/" + id + "/openapi.json"
		if id == "integration" {
			url = "/api/v1/openapi.json"
		}
		view := r.URL.Query().Get("view")
		private := view == "service" || view == "iam"
		if private {
			url += "?view=" + view
		}
		sources := ""
		guide := id == "identity" && r.URL.Query().Get("guide") == "auth"
		if guide {
			url += "?guide=auth&reference=display&mode=" + themeName(r)
			sources = `"hideTestRequestButton":true,"documentDownloadType":"none",`
		}
		if id == "users" || id == "plugins" || PluginRelease(r.Context(), id) != nil {
			sources = `"documentDownloadType":"none",`
		}
		if currentRegistry(r).serviceProfile(id) != nil && !staffAuthorized(r) {
			list := []map[string]any{}
			base := "/admin/docs/" + id + "/openapi.json"
			mode := "light"
			if r.URL.Query().Get("mode") == "dark" {
				mode = "dark"
			}
			for _, item := range []struct{ slug, title, suffix string }{{"panel", "Panel API", ""}, {"service", "Standalone API", "?view=service"}, {"iam", "Service to service", "?view=iam"}} {
				sep := "?"
				if item.suffix != "" {
					sep = "&"
				}
				list = append(list, map[string]any{"title": item.title, "slug": item.slug, "hideTestRequestButton": item.slug != "panel", "url": base + item.suffix + sep + "reference=" + mode, "default": view == item.slug || view == "" && item.slug == "panel"})
			}
			raw, _ := json.Marshal(list)
			sources += `"sources":` + string(raw) + ","
		}
		theme := "light"
		styles := referenceCSS
		samples := `<script src="/assets/scalar-theme.js"></script>`
		mode := "false"
		if r.URL.Query().Get("mode") == "dark" {
			theme = "dark"
			samples = ""
			styles = ""
			mode = "true"
		}
		if id != "identity" && (staffAuthorized(r) || currentRegistry(r).serviceProfile(id) == nil) {
			url += "?reference=" + theme
		}
		if r.URL.Query().Get("panel") == "1" {
			styles += panelReferenceCSS
		}
		container := `<script id="api-reference" data-url="` + url + `"`
		end := `</script>`
		if r.URL.Query().Get("panel") == "1" && currentRegistry(r).serviceProfile(id) != nil && !staffAuthorized(r) {
			container = `<div id="panel-reference"`
			end = `</div>`
			samples = `<script src="/assets/scalar-panel.js"></script>` + samples
		}
		samples += `<script src="/assets/scalar-responses.js"></script>`
		styles += `.response-card .http-status-summary{white-space:pre-line;text-align:start;padding:14px 16px;color:var(--scalar-color-2);line-height:1.65;font-size:13px}.response-card .http-status-summary::first-line{color:var(--scalar-color-1);font-weight:600}`
		ioText := `<!doctype html><html lang="en" dir="ltr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Carvanak ` + id + ` API</title><style>html{color-scheme:` + theme + `}body{margin:0;background:Canvas;color:CanvasText}html body.light-mode,html body .light-mode{color-scheme:light;--scalar-background-1:#fff;--scalar-background-2:#f4f7fa;--scalar-background-3:#e7edf4;--scalar-background-code:#f4f7fa;--scalar-color-1:#1c293b;--scalar-color-2:#46576e;--scalar-color-3:#56667b;--scalar-border-color:#dfe6ee;--scalar-color-accent:#941c45;--scalar-sidebar-background-1:#f4f7fa;--scalar-sidebar-color-1:#1c293b}` + styles + `</style></head><body>` + container + ` data-configuration='{` + sources + `"forceDarkModeState":"` + theme + `","hideDarkModeToggle":true,"darkMode":` + mode + `,"agent":{"disabled":true},"defaultOpenAllTags":true,"withDefaultFonts":false,"telemetry":false,"persistAuth":false,"showDeveloperTools":"never","hideClientButton":true}'>` + end + `<script src="/admin/docs/` + id + `/reference.js"></script>` + samples + `</body></html>`
		w.Write([]byte(ioText))
		return
	} else {
		http.NotFound(w, r)
	}
}
func WithIntegrationDocs(next http.Handler, sessions identity.Store, renderer DocumentationRenderer) http.Handler {
	return integrationDocs(next, sessions, renderer, false)
}
func integrationDocs(next http.Handler, sessions identity.Store, renderer DocumentationRenderer, external bool) http.Handler {
	owner := ownerSession(sessions)
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		path := r.URL.Path
		id, part, _ := strings.Cut(strings.TrimPrefix(path, "/admin/docs/"), "/")
		if path == "/api/v1/openapi.json" {
			if !Enabled("integration") {
				http.NotFound(w, r)
				return
			}
			id, part = "integration", "openapi.json"
		}
		spec, known := currentRegistry(r).specs[id]
		if v := PluginRelease(r.Context(), id); v != nil && staffAuthorized(r) {
			var err error
			spec, err = v.StaffSpec(staffScopes(r))
			if err != nil {
				http.NotFound(w, r)
				return
			}
		}
		if id == "customer" && known && staffAuthorized(r) {
			var err error
			spec, err = customerStaffSpec(spec, staffScopes(r))
			if err != nil {
				http.NotFound(w, r)
				return
			}
		}
		if id == "plugins" && staffAuthorized(r) {
			http.NotFound(w, r)
			return
		}
		if id == "users" && !known && strings.HasPrefix(path, "/admin/docs/") {
			http.NotFound(w, r)
			return
		}
		if path != "/admin/docs" && path != "/admin/modules" && path != "/api/v1/openapi.json" && (!strings.HasPrefix(path, "/admin/docs/") || !known || part != "" && part != "reference.js" && part != "openapi.json") {
			next.ServeHTTP(w, r)
			return
		}
		w.Header().Set("Cache-Control", "private, no-store")
		if r.Method != "GET" {
			w.Header().Set("Allow", "GET")
			w.WriteHeader(405)
			return
		}
		if _, yes := owner(r); !yes {
			w.WriteHeader(401)
			return
		}
		if view := r.URL.Query().Get("view"); view != "" && view != "panel" {
			if staffAuthorized(r) {
				w.WriteHeader(http.StatusForbidden)
				return
			}
			profile := currentRegistry(r).serviceProfile(id)
			if profile == nil || (view != "service" && view != "iam") || (part != "" && part != "openapi.json") {
				http.NotFound(w, r)
				return
			}
			if part == "openapi.json" {
				var err error
				spec, err = privateSpec(id, profile, view == "iam")
				if err != nil {
					w.WriteHeader(http.StatusInternalServerError)
					return
				}
			}
		}
		switch {
		case path == "/admin/modules":
			shop, err := sessions.Shop(r.Context())
			if err != nil {
				w.WriteHeader(503)
				return
			}
			w.Header().Set("Content-Type", "text/html; charset=utf-8")
			w.Header().Set("Content-Security-Policy", "default-src 'none'; script-src 'self'; img-src 'self'; style-src 'self'; font-src 'self'; frame-ancestors 'none'; base-uri 'none'")
			moduleIndex.Execute(w, struct {
				Fa      bool
				Modules []module
			}{shop.Lang == "fa", visibleModules(r)})
		case path == "/admin/docs":
			if Enabled("integration") {
				http.Redirect(w, r, "/admin/docs/integration", 302)
			} else {
				http.Redirect(w, r, "/admin/modules", 302)
			}
		case part == "openapi.json":
			if view := r.URL.Query().Get("view"); (view == "" || view == "panel") && !staffAuthorized(r) && supportsReferences(sessions, id) && PluginRelease(r.Context(), id) != nil && PluginRelease(r.Context(), id).ReferencePolicy != nil {
				var err error
				spec, err = WithReferenceAPI(spec, id)
				if err != nil {
					w.WriteHeader(500)
					return
				}
			}
			if id == partyref.Shared && !staffAuthorized(r) && PluginRelease(r.Context(), id) != nil {
				loaded, _ := r.Context().Value(packageKey{}).(releases)
				for module, release := range loaded {
					if release.ReferencePolicy == nil || !supportsReferences(sessions, module) {
						continue
					}
					var err error
					spec, err = referenceContract(spec, module, true)
					if err != nil {
						w.WriteHeader(500)
						return
					}
				}
			}
			guide := r.URL.Query().Get("guide") == "auth"
			if id == "identity" && (external || guide) {
				var err error
				spec, err = identityReference(spec, external, guide, !staffAuthorized(r), currentRegistry(r).has("users"))
				if err != nil {
					w.WriteHeader(500)
					return
				}
				if guide && r.URL.Query().Get("reference") == "display" {
					var d map[string]json.RawMessage
					if json.Unmarshal(spec, &d) != nil || scalarPresentation(d) != nil {
						w.WriteHeader(500)
						return
					}
					if !staffAuthorized(r) && currentRegistry(r).serviceProfile("users") != nil {
						var info map[string]any
						if json.Unmarshal(d["info"], &info) != nil {
							w.WriteHeader(500)
							return
						}
						info["description"] = "[Users API](/admin/docs/users?panel=1&mode=" + themeName(r) + ")\n\n" + info["description"].(string)
						d["info"], _ = json.Marshal(info)
					}
					spec, _ = json.Marshal(d)
				}
			}
			if v := PluginRelease(r.Context(), id); v != nil && v.External {
				if translated, err := localizeExamples(spec, nil); err == nil {
					spec = translated
					languageHeaders(w, pilotLanguages.Base)
				}
			}
			if currentRegistry(r).messagesFor(id) != nil {
				languageHeaders(w, pilotLanguages.Base)
			}
			w.Header().Set("Content-Type", "application/json")
			if mode := r.URL.Query().Get("reference"); (mode == "dark" || mode == "light") && id != "identity" {
				var doc map[string]json.RawMessage
				var info map[string]any
				if json.Unmarshal(spec, &doc) != nil || json.Unmarshal(doc["info"], &info) != nil {
					w.WriteHeader(500)
					return
				}
				if id == "customer" && customerReference(doc) != nil {
					w.WriteHeader(500)
					return
				}
				if id == "users" || id == "accessmanager" {
					labels := userReferenceLabels
					doc["tags"] = json.RawMessage(`[{"name":"Members"},{"name":"AccountStatus"},{"name":"Access"}]`)
					if id == "accessmanager" {
						labels = roleReferenceLabels
						doc["tags"] = json.RawMessage(`[{"name":"Roles"}]`)
					}
					var paths map[string]map[string]map[string]any
					if json.Unmarshal(doc["paths"], &paths) != nil {
						w.WriteHeader(500)
						return
					}
					for _, methods := range paths {
						for _, op := range methods {
							id, _ := op["operationId"].(string)
							if label, ok := labels[id]; ok {
								op["tags"] = []string{label.group}
								op["summary"] = label.name
							}
						}
					}
					doc["paths"], _ = json.Marshal(paths)
				}
				if !staffAuthorized(r) && currentRegistry(r).serviceProfile(id) != nil {
					base := "/admin/docs/" + id + "?panel=1&mode=" + mode + "&view="
					active := r.URL.Query().Get("view")
					if active == "" {
						active = "panel"
					}
					var links []string
					for _, item := range []struct{ key, label string }{{"panel", "Panel · Session"}, {"service", "Standalone · JWT Bearer"}, {"iam", "Service to service · OAuth 2.0"}} {
						link := "[" + item.label + "](" + base + item.key + ")"
						if active == item.key {
							link = "**✓ " + item.label + "**"
						}
						links = append(links, link)
					}
					description, _ := info["description"].(string)
					info["description"] = "### Authenticate  \n" + strings.Join(links, "　·　") + "\n\n" + description
				}
				var resources []string
				if !staffAuthorized(r) && currentRegistry(r).has("identity") {
					resources = append(resources, "[Identity · Authentication](/admin/docs/identity?panel=1&guide=auth&mode="+mode+")")
				}
				if id == "customer" || id == "plugins" || PluginRelease(r.Context(), id) != nil || currentRegistry(r).serviceProfile(id) != nil {
					if scalarPresentation(doc) != nil {
						w.WriteHeader(500)
						return
					}
					url := "/admin/docs/" + id + "/openapi.json"
					if view := r.URL.Query().Get("view"); view == "service" || view == "iam" {
						url += "?view=" + view
					}
					resources = append(resources, "[OpenAPI JSON]("+url+")")
				}
				if len(resources) > 0 {
					description, _ := info["description"].(string)
					info["description"] = strings.TrimSpace(description + "\n\n" + strings.Join(resources, " · "))
				}
				doc["info"], _ = json.Marshal(info)
				spec, _ = json.Marshal(doc)
			}
			w.Write(spec)
		default:
			renderer.ServeHTTP(w, r)
		}
	})
}
