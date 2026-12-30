package web

import (
	"encoding/json"
	"net/http/httptest"
	"strconv"
	"testing"
)

func TestUsersProblemExamples(t *testing.T) {
	raw := registered.specs["users"]
	var spec struct {
		Components struct {
			Responses map[string]struct {
				Content map[string]struct{ Example map[string]any }
			}
		}
	}
	if err := json.Unmarshal(raw, &spec); err != nil {
		t.Fatal(err)
	}
	for _, code := range []int{400, 401, 403, 404, 409, 500, 503} {
		w := httptest.NewRecorder()
		ModuleProblem(w, httptest.NewRequest("GET", "/admin/api/modules/users/members", nil), code)
		var got map[string]any
		if err := json.Unmarshal(w.Body.Bytes(), &got); err != nil {
			t.Fatal(err)
		}
		example := spec.Components.Responses["Problem"+strconv.Itoa(code)].Content["application/problem+json"].Example
		for _, field := range []string{"status", "type", "title", "detail", "errorCode", "messageFa"} {
			if example[field] == nil || example[field] != got[field] {
				t.Errorf("%d %s: example %v, actual %v", code, field, example[field], got[field])
			}
		}
	}
}

func TestProblemLanguageAndIsolation(t *testing.T) {
	r := httptest.NewRequest("GET", "/admin/api/modules/users/members", nil)
	r.Header.Set("Accept-Language", "en-US,fr;q=0.9")
	w := httptest.NewRecorder()
	w.Header().Set("Vary", "Origin")
	ModuleProblem(w, r, 404)
	var data struct{ Detail, MessageFa string }
	if json.Unmarshal(w.Body.Bytes(), &data) != nil || data.Detail == "" || data.Detail != data.MessageFa || w.Header().Get("Content-Language") != "fa" || len(w.Header().Values("Vary")) != 2 {
		t.Fatal(w.Body.String())
	}
	if registered.without("users").messagesFor("users") != nil {
		t.Fatal("removed catalog still registered")
	}
	_, fallback := localizedProblem(nil, "", "error.", "not_found")
	if data.Detail == fallback || fallback == "" {
		t.Fatal("module override missing")
	}
}

func TestPilotCatalogs(t *testing.T) {
	if len(pilotLanguages.Enabled) != 1 || pilotLanguages.Enabled[0] != "fa" {
		t.Fatal("only Persian should be active")
	}
	users := registered.messagesFor("users")
	if users == nil {
		t.Fatal("missing users catalog")
	}
	locale := users.Resolve("en", "fa", pilotLanguages.Enabled)
	for _, key := range []string{"ui.active", "ui.pending", "ui.disabled", "error.not_found", "error.conflict"} {
		if locale.Text(key) == "" {
			t.Fatal(key)
		}
	}
	for _, status := range []int{401, 403} {
		w := httptest.NewRecorder()
		ServiceProblem(w, httptest.NewRequest("GET", "/members", nil), status)
		var actual map[string]any
		if e := json.Unmarshal(w.Body.Bytes(), &actual); e != nil {
			t.Fatal(e)
		}
		for _, iam := range []bool{false, true} {
			raw, e := privateSpec("users", registered.serviceProfile("users"), iam)
			if e != nil {
				t.Fatal(e)
			}
			var doc struct {
				Components struct {
					Responses map[string]struct {
						Content map[string]struct{ Example map[string]any }
					}
				}
			}
			if e = json.Unmarshal(raw, &doc); e != nil {
				t.Fatal(e)
			}
			example := doc.Components.Responses["Problem"+strconv.Itoa(status)].Content["application/problem+json"].Example
			for _, key := range []string{"title", "detail", "messageFa", "errorCode"} {
				if example[key] == nil || actual[key] != example[key] {
					t.Errorf("private %d %s mismatch", status, key)
				}
			}
		}
	}
}
