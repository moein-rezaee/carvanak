package licensing

import (
	"encoding/json"
	"os"
	"testing"
)

func TestKitDocuments(t *testing.T) {
	pub, e := os.ReadFile("testdata/sample.pem")
	if e != nil {
		t.Fatal(e)
	}
	for _, path := range []string{"testdata/sample1.json", "testdata/sample2.json"} {
		raw, e := os.ReadFile(path)
		if e != nil {
			t.Fatal(e)
		}
		var d Document
		if e = json.Unmarshal(raw, &d); e != nil {
			t.Fatal(e)
		}
		machine := "m"
		if v := d.Check(string(pub), *d.Issued, &machine); !v.Valid {
			t.Fatal(path, v)
		}
		if v := d.Check(string(pub), *d.Expiry, &machine); v.Failure != "Expired" {
			t.Fatal(path, v)
		}
		d.Customer = "changed"
		if v := d.Check(string(pub), *d.Issued, &machine); v.Failure != "BadSignature" {
			t.Fatal(path, v)
		}
	}
}
