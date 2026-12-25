package web

import (
	"bytes"
	"encoding/json"
	"github.com/google/uuid"
	"io"
	"net/http"
	"strings"
)

// Check required JSON properties before decoding into zero-valued Go fields.
// Missing/null and explicitly empty values have different HTTP contracts.
func requiredInput(w http.ResponseWriter, r *http.Request, limit int64, fields ...string) bool {
	values := map[string]bool{}
	if r.Method == "GET" {
		for k, v := range r.URL.Query() {
			values[strings.ToLower(k)] = len(v) > 0 && strings.TrimSpace(v[0]) != ""
		}
	} else {
		raw, e := io.ReadAll(http.MaxBytesReader(w, r.Body, limit))
		if e != nil {
			w.WriteHeader(413)
			return false
		}
		r.Body = io.NopCloser(bytes.NewReader(raw))
		var body map[string]json.RawMessage
		if json.Unmarshal(raw, &body) != nil {
			return true
		}
		for k, v := range body {
			values[strings.ToLower(k)] = string(v) != "null"
		}
	}
	errors := map[string][]string{}
	for _, field := range fields {
		if !values[strings.ToLower(field)] {
			requireField(errors, field)
		}
	}
	if len(errors) == 0 {
		return true
	}
	problem(w, errors)
	return false
}

func missingID(w http.ResponseWriter, r *http.Request, value, field, label string) bool {
	if value != "" && value != uuid.Nil.String() {
		return false
	}
	var v violations
	v.required(field, label, "")
	return v.reject(w, r)
}
