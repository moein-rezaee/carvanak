// Build an offline release. The private key never goes into the ZIP or site.
package main

import (
	"archive/zip"
	"carvanak/internal/shared/plugins"
	"crypto/ed25519"
	"encoding/json"
	"os"
)

func check(e error) {
	if e != nil {
		panic(e)
	}
}
func read(path string) []byte { b, e := os.ReadFile(path); check(e); return b }
func main() {
	path := os.Args[1]
	if _, e := os.Stat(path); os.IsNotExist(e) {
		_, key, e := ed25519.GenerateKey(nil)
		check(e)
		f, e := os.OpenFile(path, os.O_CREATE|os.O_EXCL|os.O_WRONLY, 0600)
		check(e)
		_, e = f.Write(key.Seed())
		check(e)
		check(f.Close())
	}
	key := ed25519.NewKeyFromSeed(read(path))
	check(os.WriteFile("bin/users.pub", key.Public().(ed25519.PublicKey), 0644))
	var packages []plugins.Package
	check(json.Unmarshal(read("internal/web/packages.json"), &packages))
	var m plugins.Manifest
	for _, p := range packages {
		if p.ID == "users" {
			m.Package = p
		}
	}
	if m.ID == "" {
		panic("missing users")
	}
	m.ABI = "users-wasi-v1"
	m.Hashes = map[string]string{}
	f, e := os.Create("bin/users.zip")
	check(e)
	z := zip.NewWriter(f)
	add := func(name string, b []byte) { w, e := z.Create(name); check(e); _, e = w.Write(b); check(e) }
	for _, name := range []string{"users.wasm", "users.js", "users.css", "openapi.json"} {
		path := "bin/users-package/" + name
		if name == "openapi.json" {
			path = "internal/web/users.openapi.json"
		}
		b := read(path)
		m.Hashes[name] = plugins.Digest(b)
		add(name, b)
	}
	b, e := json.Marshal(m)
	check(e)
	add("manifest.json", b)
	add("signature", ed25519.Sign(key, b))
	check(z.Close())
	check(f.Close())
}
