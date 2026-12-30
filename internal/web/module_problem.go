package web

import "net/http"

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
	w.Header().Set("Cache-Control", "private, no-store")
	locale := coreCatalog.Resolve(r.Header.Get("Accept-Language"), pilotLanguages.Base, pilotLanguages.Enabled)
	tag := locale.Tag.String()
	languageHeaders(w, tag)
	catalog := registered.messagesFor("users")
	title, detail := localizedProblem(catalog, tag, scope, code)
	persian := detail
	if tag != "fa" {
		_, persian = localizedProblem(catalog, "fa", scope, code)
	}
	writeProblem(w, r, status, code, title, detail, persian)
}
