package plugins

import "testing"

func TestDynamicGraph(t *testing.T) {
	base := Package{ID: "first", Version: "1.0.0", Modules: []string{"first"}, Export: "First"}
	e, err := New(nil, []string{"identity"}, []Package{base})
	if err != nil {
		t.Fatal(err)
	}
	guest := Package{ID: "second", Version: "1.0.0", Modules: []string{"second"}, Requires: []string{"first"}, Export: "Second"}
	state := Snapshot{Installed: map[string]Entry{"second": {Version: guest.Version, Digest: "digest", Definition: &guest, Active: true}}}
	if e.validate(state) == nil {
		t.Fatal("missing prerequisite")
	}
	state.Installed["first"] = Entry{Version: base.Version, Active: true}
	if err = e.validate(state); err != nil {
		t.Fatal(err)
	}
	if _, ok := e.packages["second"]; ok {
		t.Fatal("tenant leaked into bundled catalog")
	}
	for _, id := range []string{"identity", "first", "second"} {
		guest.Modules = []string{"second", id}
		if e.validate(state) == nil {
			t.Fatal("collision", id)
		}
	}
	guest.Modules = []string{"second"}
	guest.Export = base.Export
	if e.validate(state) == nil {
		t.Fatal("duplicate page export")
	}
}

func TestGuestRouteNamespace(t *testing.T) {
	for route, ok := range map[string]bool{"/api/v1/extensions/demo": true, "/api/v1/extensions/demo/list": true, "/api/v1/extensions/demo/../other": false, "/api/v1/extensions/demo-extra": false, "/admin": false} {
		spec := []byte(`{"openapi":"3.0.3","info":{"title":"Demo"},"paths":{"` + route + `":{"get":{"summary":"GetDemo","responses":{"200":{}}}}}}`)
		if ValidExtensionSpec("demo", spec) != ok {
			t.Fatal(route)
		}
	}
}
