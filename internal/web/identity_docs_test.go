package web

import (
	"encoding/json"
	"strings"
	"testing"
)

func TestIdentityDocumentationModes(t *testing.T) {
	for _, external := range []bool{false, true} {
		for _, owner := range []bool{false, true} {
			raw, err := identityReference(registered.specs["identity"], external, true, owner)
			if err != nil {
				t.Fatal(err)
			}
			var spec struct {
				Paths map[string]json.RawMessage
				Info  struct{ Description string }
			}
			if err = json.Unmarshal(raw, &spec); err != nil {
				t.Fatal(err)
			}
			for _, path := range []string{"/login", "/admin/signup"} {
				if (spec.Paths[path] != nil) == external {
					t.Fatalf("external=%v %s", external, path)
				}
			}
			if (spec.Paths["/admin"] != nil) != external || spec.Paths["/logout"] == nil || spec.Paths["/setup"] != nil {
				t.Fatal("incorrect identity operations")
			}
			if strings.Contains(spec.Info.Description, "client_credentials") != owner {
				t.Fatal("service instructions visibility")
			}
			if strings.Contains(string(raw), "LOGIN_JSON") != (owner && !external) {
				t.Fatal("local curl visibility")
			}
			if external && strings.Contains(string(raw), "/login") {
				t.Fatal("local login exposed")
			}
		}
	}
}
