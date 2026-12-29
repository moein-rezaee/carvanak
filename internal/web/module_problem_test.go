package web

import (
	"encoding/json"
	"net/http/httptest"
	"strconv"
	"testing"
)

func TestUsersProblemExamples(t *testing.T) {
	raw, err := builtins.ReadFile("users.openapi.json")
	if err != nil {
		t.Fatal(err)
	}
	var spec struct {
		Components struct {
			Responses map[string]struct {
				Content map[string]struct{ Example map[string]any }
			}
		}
	}
	if err = json.Unmarshal(raw, &spec); err != nil {
		t.Fatal(err)
	}
	for _, code := range []int{400, 401, 403, 404, 409, 500, 503} {
		w := httptest.NewRecorder()
		ModuleProblem(w, httptest.NewRequest("GET", "/admin/api/modules/users/members", nil), code)
		var got map[string]any
		if err = json.Unmarshal(w.Body.Bytes(), &got); err != nil {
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
