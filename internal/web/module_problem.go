package web

import (
	"net/http"
	"strings"
)

// ModuleProblem renders the Users boundary without reflecting submitted values.
func ModuleProblem(w http.ResponseWriter, r *http.Request, status int) {
	code := map[int]string{400: "validation_error", 401: "unauthorized", 403: "forbidden", 404: "not_found", 409: "conflict", 503: "unavailable"}[status]
	if code == "" {
		status, code = 500, "internal_error"
	}
	moduleProblemResponse(w, r, status, "error.", code)
}

func ServiceProblem(w http.ResponseWriter, r *http.Request, status int) {
	if status == 401 {
		w.Header().Set("WWW-Authenticate", "Bearer")
		moduleProblemResponse(w, r, 401, "service.", "unauthorized")
		return
	}
	moduleProblemResponse(w, r, 403, "service.", "forbidden")
}

func moduleProblemResponse(w http.ResponseWriter, r *http.Request, status int, scope, code string) {
	id := "users"
	if path, ok := strings.CutPrefix(r.URL.Path, "/admin/api/modules/"); ok {
		id, _, _ = strings.Cut(path, "/")
	}
	writeModuleProblem(w, r, id, status, scope, code)
}
func customerProblem(w http.ResponseWriter, r *http.Request, status int) {
	code := map[int]string{400: "validation_error", 401: "unauthorized", 403: "forbidden", 404: "not_found", 413: "too_large", 415: "unsupported_media", 500: "internal_error"}[status]
	writeModuleProblem(w, r, "customer", status, "error.", code)
}
func writeModuleProblem(w http.ResponseWriter, r *http.Request, id string, status int, scope, code string) {
	w.Header().Set("Cache-Control", "private, no-store")
	locale := coreCatalog.Resolve(r.Header.Get("Accept-Language"), pilotLanguages.Base, pilotLanguages.Enabled)
	tag := locale.Tag.String()
	languageHeaders(w, tag)
	catalog := registered.messagesFor(id)
	title, detail := localizedProblem(catalog, tag, scope, code)
	persian := detail
	if tag != "fa" {
		_, persian = localizedProblem(catalog, "fa", scope, code)
	}
	writeProblem(w, r, status, code, title, detail, persian)
}
