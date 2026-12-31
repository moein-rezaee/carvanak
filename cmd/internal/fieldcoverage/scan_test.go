package fieldcoverage

import (
	"bytes"
	"io"
	"os"
	"strings"
	"testing"
)

func TestScan(t *testing.T) {
	raw := `{"components":{"schemas":{"Item":{"required":["name"],"properties":{"name":{"type":"string","maxLength":5},"legacy":{"nullable":true}}}}},"paths":{"/items":{"get":{"operationId":"list","x-permission":"read","responses":{"200":{"content":{"application/json":{"schema":{"type":"array","items":{"oneOf":[{"$ref":"#/components/schemas/Item"}]}}}}},"204":{"description":"none"}}}}}}`
	scan := func(v string) []Use {
		t.Helper()
		u, e := Scan([]byte(v))
		if e != nil {
			t.Fatal(e)
		}
		return u
	}
	u := scan(raw)
	if len(u) != 2 || u[0].Type != "schema" || !u[1].Required || !strings.Contains(u[1].Path, "oneOf:0/name") {
		t.Fatal(u)
	}
	if Fingerprint(u) != Fingerprint(scan(raw)) {
		t.Fatal("unstable")
	}
	for _, key := range []string{"read", "maxLength", "name"} {
		if Fingerprint(u) == Fingerprint(scan(strings.ReplaceAll(raw, key, key+"x"))) {
			t.Fatal(key)
		}
	}
	for _, v := range []string{strings.Replace(raw, "schemas/Item", "schemas/Missing", 1), strings.Replace(raw, `"nullable":true`, `"$ref":"#/components/schemas/Item"`, 1)} {
		if _, err := Scan([]byte(v)); err == nil {
			t.Fatal("accepted invalid ref")
		}
	}
}
func TestGate(t *testing.T) {
	t.Chdir(t.TempDir())
	write := func(file, data string) {
		t.Helper()
		if err := os.WriteFile(file, []byte(data), 0600); err != nil {
			t.Fatal(err)
		}
	}
	write("screen", "v1")
	write("model.go", "package f\ntype Inner struct { Id int `json:\"id\"` };type Data struct{Inner; Hidden string `json:\"-\"`}")
	raw := `{"Groups":{"Data":["save"]},"Models":[{"Name":"Data","Entity":"Data","Path":"model.go"}],"Evidence":{"unit":"model.go"},"Sources":["screen"],"Reviews":[{"Entity":"Data","Fields":["id","name"],"Owner":"domain","Reason":"pending","Test":"unit","UI":"?------"}]}`
	write("fields.json", raw)
	u := []Use{{Operation: "save", Location: "request", Field: "name"}}
	var b bytes.Buffer
	if err := Check("fields.json", u, &b, "report"); err != nil {
		t.Fatal(err)
	}
	write("fields.tsv", b.String())
	if err := Check("fields.json", u, io.Discard, "audit"); err != nil {
		t.Fatal(err)
	}
	fail := func(mode string) {
		t.Helper()
		if Check("fields.json", u, io.Discard, mode) == nil {
			t.Fatal("unexpected success", mode)
		}
	}
	fail("strict")
	write("screen", "v2")
	fail("audit")
	for _, pair := range [][2]string{{"id\",\"name", "name"}, {"name", "id"}, {"pending", ""}, {"?------", "y"}, {"save", "other"}, {`"unit":"model.go"`, `"unit":"missing"`}} {
		v := strings.Replace(raw, pair[0], pair[1], 1)
		if v == raw {
			t.Fatal(pair)
		}
		write("fields.json", v)
		fail("report")
	}
}

func TestNoBodyAndPrivateFields(t *testing.T) {
	uses, err := Scan([]byte(`{"paths":{"/":{"delete":{"operationId":"clear","responses":{"204":{}}}}}}`))
	if err != nil || len(uses) != 1 || uses[0].Field != "$operation" {
		t.Fatal(uses, err)
	}
	t.Chdir(t.TempDir())
	if err := os.WriteFile("row.go", []byte(`package example
 func save(r map[string]string){ r["index"]="value" }`), 0600); err != nil {
		t.Fatal(err)
	}
	model := Model{Path: "row.go", Name: "r", Entity: "Record", Keys: []string{"index"}}
	if rows, err := model.read(); err != nil || len(rows) != 1 {
		t.Fatal(rows, err)
	}
	model.Keys = []string{"absent"}
	if _, err := model.read(); err == nil {
		t.Fatal("missing write accepted")
	}
}

func TestTypedInventory(t *testing.T) {
	for _, schema := range []string{`{"type":"array","items":{}}`, `{"nullable":true}`, `{"type":"array"}`} {
		raw := []byte(`{"paths":{"/":{"get":{"operationId":"list","responses":{"200":{"content":{"application/json":{"schema":` + schema + `}}}}}}}}`)
		if _, err := Scan(raw); err != nil {
			t.Fatal(err)
		}
		if _, err := ScanTyped(raw); err == nil {
			t.Fatal(schema)
		}
	}
}
