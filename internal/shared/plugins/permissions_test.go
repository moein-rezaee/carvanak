package plugins

import (
	"encoding/json"
	"strings"
	"testing"
)

func TestOperationGrants(t *testing.T) {
	p := Package{ID: "sample", Access: "delegated"}
	const path = "/api/v1/extensions/sample"
	const spec = `{"openapi":"3.0.3","info":{"title":"Sample"},"paths":{"/api/v1/extensions/sample":{"get":{"operationId":"Read","summary":"Read","x-permission":"plugin.sample.read","responses":{"200":{}}},"post":{"operationId":"Approve","summary":"Approve","x-permission":"plugin.sample.approve","responses":{"200":{}}},"delete":{"operationId":"Remove","summary":"Remove","x-permission":"owner","responses":{"200":{}}}}}}`
	for _, bad := range []string{"", "users.read", "plugin.other.read", "plugin.sample.*", "plugin.sample.read.more", "owner "} {
		if ValidOperations(p, []byte(strings.Replace(spec, "plugin.sample.read", bad, 1))) {
			t.Fatalf("accepted %q", bad)
		}
	}
	if ValidOperations(p, []byte(strings.ReplaceAll(spec, "Approve", "Read"))) {
		t.Fatal("duplicate operation")
	}
	if !ValidOperations(p, []byte(spec)) {
		t.Fatal("valid spec denied")
	}
	index, err := operationIndex(p, []byte(spec))
	if err != nil {
		t.Fatal(err)
	}
	v := Release{operations: index, files: map[string][]byte{Spec: []byte(spec)}}
	if v.VisibleTo([]string{"owner", "plugin.sample.write", "plugin.other.read"}) {
		t.Fatal("implicit grant")
	}
	b, err := v.StaffSpec([]string{"owner", "plugin.sample.approve"})
	var doc struct{ Paths operations }
	if err != nil || json.Unmarshal(b, &doc) != nil || len(doc.Paths[path]) != 1 || doc.Paths[path]["post"].ID != "Approve" {
		t.Fatal(string(b), err)
	}
	p.Menu = &PanelMenu{Permission: "plugin.sample.missing"}
	if ValidOperations(p, []byte(spec)) {
		t.Fatal("undeclared menu permission")
	}
	p.Menu.Permission = "plugin.sample.read"
	v.Manifest.Menu = p.Menu
	if !ValidOperations(p, []byte(spec)) || v.PanelVisibleTo([]string{"plugin.sample.approve"}) || !v.PanelVisibleTo([]string{"plugin.sample.read"}) {
		t.Fatal("menu grant")
	}
	p.Menu = nil
	p.Access = "owner"
	v.operations, err = operationIndex(p, []byte(spec))
	if err != nil || v.VisibleTo([]string{"plugin.sample.approve"}) || v.Permission(path, "post") != "owner" {
		t.Fatal("legacy package became delegable")
	}
}

func TestOnlyPinnedForwardContractUpdate(t *testing.T) {
	old, current, other := []byte("previous"), []byte("current"), []byte("other")
	r := Runtime{previous: map[string][]string{"sample": {Digest(old)}}, contracts: map[string][]byte{"sample": current}}
	if !r.compatibleSpec("sample", old, current) || r.compatibleSpec("sample", current, old) || r.compatibleSpec("sample", other, current) || r.compatibleSpec("sample", old, other) || r.compatibleSpec("different", old, current) {
		t.Fatal("unexpected contract transition")
	}
}

func TestRecordContract(t *testing.T) {
	p := Package{ID: "sample", Access: "owner"}
	for _, c := range []struct {
		method, mode string
		ok           bool
	}{{"post", "read", true}, {"put", "write", true}, {"get", "write", false}, {"post", "admin", false}, {"post", "query", true}, {"put", "query", false}, {"post", "links", false}, {"delete", "remove", false}} {
		raw := []byte(`{"paths":{"/sample":{"` + c.method + `":{"x-record-mode":"` + c.mode + `"}}}}`)
		if _, err := operationIndex(p, raw); (err == nil) != c.ok {
			t.Fatal(c, err)
		}
	}
}
