package web

import "net/http"

// ModuleProblem uses the panel's ProblemDetails format without exposing submitted values.
func ModuleProblem(w http.ResponseWriter, r *http.Request, status int) {
	w.Header().Set("Cache-Control", "private, no-store")
	switch status {
	case 400:
		serviceProblem(w, r, 400, "validation_error", "Invalid request", "Check the request fields and query parameters.")
	case 401:
		serviceProblem(w, r, 401, "unauthorized", "Authentication required", "Sign in with a valid panel session.")
	case 403:
		serviceProblem(w, r, 403, "forbidden", "Access denied", "Check permissions, request origin and the X-Carvanak header on writes.")
	case 404:
		serviceProblem(w, r, 404, "not_found", "Member not found", "No member matches this identifier in the current shop.")
	case 409:
		serviceProblem(w, r, 409, "conflict", "Update conflict", "Refresh the member and check the current status and role before retrying.")
	default:
		serviceProblem(w, r, 500, "internal_error", "Internal server error", "The request could not be completed. Use the trace ID when contacting support.")
	}
}
