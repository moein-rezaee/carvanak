package plugindev

import (
	"bytes"
	"os"
	"path/filepath"
	"testing"
)

func TestScaffoldAndContract(t *testing.T) {
	dir := filepath.Join(t.TempDir(), "example-shop")
	if err := Create(dir); err != nil {
		t.Fatal(err)
	}
	if Create(dir) == nil {
		t.Fatal("overwrote existing source")
	}
	p, e := Load(dir)
	if e != nil {
		t.Fatal(e)
	}
	if p.Package.Export != "CarvanakExampleShop" || len(p.Checks) != 1 || p.Checks[0].Route != "/api/v1/extensions/example-shop" {
		t.Fatal("unbound project")
	}
	for _, pair := range [][2]string{
		{"1.0.0", "1.0.1"}, {"/extensions/example-shop", "/extensions/other"}, {"#/components/responses/Error401", "#/components/responses/Missing"},
		{"\"security\": [", "\"security\": [{}, "}, {"\"401\":", "\"418\":"}, {"\"operationId\": \"ReadState\"", "\"operationId\": \"\""},
		{"\"description\": \"Current state\"", "\"description\": \"\""}, {"\"content\": {", "\"removed\": {"},
	} {
		corrupt := bytes.Replace(p.API, []byte(pair[0]), []byte(pair[1]), 1)
		if bytes.Equal(corrupt, p.API) || checkSpec(p.Package, corrupt, false, nil) == nil {
			t.Errorf("accepted mutation %s", pair[0])
		}
	}
	if checkSpec(p.Package, p.API, false, []Check{{Operation: "unknown", Expect: []byte("{}")}}) == nil {
		t.Fatal("unbound operation accepted")
	}
	for _, name := range []string{"identity", "plugins", "bad name", "bad--name"} {
		if Create(filepath.Join(t.TempDir(), name)) == nil {
			t.Fatal("accepted", name)
		}
	}
	if err := os.WriteFile(filepath.Join(dir, "plugin.json"), []byte(`{"initial":{},"unknown":true}`), 0600); err != nil {
		t.Fatal(err)
	}
	if _, err := Load(dir); err == nil {
		t.Fatal("unknown build property accepted")
	}
}
func TestOfflineSigning(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "private.seed")
	if _, e := Seed(path, false); e == nil {
		t.Fatal("silently provisioned key")
	}
	k, e := Seed(path, true)
	if e != nil {
		t.Fatal(e)
	}
	if _, e = Seed(path, true); e == nil {
		t.Fatal("replaced existing key")
	}
	info, e := os.Stat(path)
	if e != nil || info.Mode().Perm()&0077 != 0 {
		t.Fatal("insecure key")
	}
	if err := os.WriteFile(filepath.Join(dir, "out.pub"), []byte("trusted"), 0600); err != nil {
		t.Fatal(err)
	}
	if Publish(filepath.Join(dir, "out.zip"), nil, k) == nil {
		t.Fatal("overwrote trust anchor")
	}
	if err := os.WriteFile(path, []byte("invalid"), 0600); err != nil {
		t.Fatal(err)
	}
	if _, e = Seed(path, false); e == nil {
		t.Fatal("accepted malformed seed")
	}
}

func TestReuseExistingSources(t *testing.T) {
	for _, id := range []string{"users", "team", "catalog", "counter", "accessmanager"} {
		dest := filepath.Join(t.TempDir(), id)
		if Create(dest) == nil {
			t.Fatalf("generated duplicate %s", id)
		}
		if _, err := os.Stat(dest); !os.IsNotExist(err) {
			t.Fatal("created output before validation")
		}
	}
}

func TestRecordOperationNeedsRuntimeCheck(t *testing.T) {
	t.Chdir("../../..")
	p, err := Load("packaging/party")
	if err != nil {
		t.Fatal(err)
	}
	var checks []Check
	for _, c := range p.Checks {
		if c.Route != "/api/v1/extensions/party/list" {
			checks = append(checks, c)
		}
	}
	if err = checkSpec(p.Package, p.API, false, checks); err == nil || !bytes.Contains([]byte(err.Error()), []byte("requires a runtime check")) {
		t.Fatalf("missing query coverage: %v", err)
	}
}
