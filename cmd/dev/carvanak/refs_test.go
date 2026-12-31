package main

import (
	"testing"
	"testing/fstest"
)

func TestReferenceAudit(t *testing.T) {
	files := fstest.MapFS{}
	for _, name := range []string{"internal/web/module_party.go", "internal/platform/sqlite/module_party.go", "internal/shared/partyref/ref.go", "internal/shared/partyref/reconcile.go"} {
		files[name] = &fstest.MapFile{Data: []byte("package example // customer_customers")}
	}
	catalog := &fstest.MapFile{Data: []byte(`[{"id":"example","modules":["example"],"capabilities":{"party":{"optional":true,"kinds":["person"],"fallback":"local"}}}]`)}
	files["internal/web/packages.json"] = catalog
	if err := auditRefs(files, []string{"example"}); err != nil {
		t.Fatal(err)
	}
	for _, ids := range [][]string{nil, {"unknown"}, {"example", "example"}} {
		if auditRefs(files, ids) == nil {
			t.Fatal("invalid binding accepted", ids)
		}
	}
	catalog.Data = []byte(`[{"id":"example","modules":["example"],"capabilities":{"party":{"optional":true,"kinds":["person"],"fallback":"local"}},"requires":["party"]}]`)
	if auditRefs(files, []string{"example"}) == nil {
		t.Fatal("required provider accepted")
	}
	for _, literal := range []string{`"example"`, `"identity_members"`, "`SELECT * FROM CUSTOMER_CUSTOMERS`", `"/api/v1/extensions/party/read"`, `"carvanak/internal/customer"`} {
		if checkBoundary("example.go", []byte("package test;const x="+literal), []string{"example"}) == nil {
			t.Fatal(literal)
		}
	}
}

func TestReferenceAuditRejectsInvalidCapabilities(t *testing.T) {
	for _, policy := range []string{`null`, `{"optional":false,"kinds":["person"],"fallback":"local"}`, `{"optional":true,"kinds":["person","person"],"fallback":"local"}`, `{"optional":true,"kinds":["unknown"],"fallback":"local"}`, `{"optional":true,"kinds":["person"],"fallback":"remote"}`} {
		files := fstest.MapFS{"internal/web/packages.json": &fstest.MapFile{Data: []byte(`[{"id":"sample","modules":["sample"],"capabilities":{"party":` + policy + `}}]`)}}
		if err := auditRefs(files, []string{"sample"}); err == nil || err.Error() != "invalid Party declaration or missing owner adapter \"sample\"" {
			t.Fatal(policy, err)
		}
	}
}
