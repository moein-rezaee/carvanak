package plugins

import (
	"archive/zip"
	"bytes"
	"crypto/ed25519"
	"encoding/json"
	"slices"
	"testing"
)

func TestSignedArchive(t *testing.T) {
	pub, key, _ := ed25519.GenerateKey(nil)
	p := Package{ID: "users", Version: "1.0.0", Modules: []string{"users"}, Requires: []string{"identity"}}
	for _, tc := range []string{"valid", "payload", "signature", "duplicate", "path", "dependency", "limit"} {
		t.Run(tc, func(t *testing.T) {
			m := Manifest{p, "users-wasi-v1", map[string]string{}}
			var b bytes.Buffer
			z := zip.NewWriter(&b)
			add := func(name string, v []byte) {
				w, err := z.Create(name)
				if err != nil {
					t.Fatal(err)
				}
				if _, err = w.Write(v); err != nil {
					t.Fatal(err)
				}
			}
			for _, name := range []string{"users.wasm", "users.css", "users.js", "openapi.json"} {
				v := []byte(name)
				if name == "users.js" && tc == "limit" {
					v = make([]byte, resources[Script]+1)
				}
				m.Hashes[name] = Digest(v)
				if name == "users.js" {
					switch tc {
					case "payload":
						v[0] ^= 1
					case "duplicate":
						name = "users.css"
					case "path":
						name = "../users.js"
					}
				}
				add(name, v)
			}
			if tc == "dependency" {
				m.Requires = nil
			}
			raw, _ := json.Marshal(m)
			add("manifest.json", raw)
			sig := ed25519.Sign(key, raw)
			if tc == "signature" {
				sig[0] ^= 1
			}
			add("signature", sig)
			if err := z.Close(); err != nil {
				t.Fatal(err)
			}
			m2, _, err := Verify(b.Bytes(), pub)
			if !slices.Equal(m2.Requires, p.Requires) {
				err = ErrInvalid
			}
			if (err == nil) != (tc == "valid") {
				t.Fatal(tc, err)
			}
		})
	}
}

func TestPanelMenuMetadata(t *testing.T) {
	p := Package{Headless: true, Access: "delegated", Title: "نمونه", English: "Example", License: "free", Export: "ExamplePanel", Menu: &PanelMenu{"", "مدیریت مشتریان", "Customer management", "user-round"}}
	if !ValidMetadata(p) {
		t.Fatal("valid panel menu rejected")
	}
	for _, menu := range []PanelMenu{{"", "", "Group", "users"}, {"", "گروه", "Group", "../bad"}, {"", "گروه", "<bad>", "users"}} {
		p.Menu = &menu
		if ValidMetadata(p) {
			t.Fatal("invalid panel menu accepted")
		}
	}
	p.Menu = &PanelMenu{"", "گروه", "Group", "users"}
	p.Export = ""
	if ValidMetadata(p) {
		t.Fatal("menu without panel accepted")
	}
}
