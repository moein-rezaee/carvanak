// Build an offline release. The private key never goes into the ZIP or site.
package main

import (
	"archive/zip"
	"carvanak/internal/shared/plugins"
	"crypto/ed25519"
	"encoding/json"
	"os"
	"path/filepath"
)

func check(e error) {
	if e != nil {
		panic(e)
	}
}
func read(path string) []byte { b, e := os.ReadFile(path); check(e); return b }
func main() {
	if len(os.Args) != 4 || filepath.Ext(os.Args[3]) != ".zip" {
		panic("usage: pack-plugin key.seed directory output.zip")
	}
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
	dir, dest := os.Args[2], os.Args[3]
	var m plugins.Manifest
	check(json.Unmarshal(read(filepath.Join(dir, "manifest.json")), &m.Package))
	m.ABI = plugins.ABI
	m.Hashes = map[string]string{}
	f, e := os.Create(dest)
	check(e)
	z := zip.NewWriter(f)
	add := func(name string, b []byte) { w, e := z.Create(name); check(e); _, e = w.Write(b); check(e) }
	for _, name := range []string{plugins.Backend, plugins.Script, plugins.Style, plugins.Spec, plugins.Locale, plugins.Plan} {
		b := read(filepath.Join(dir, name))
		m.Hashes[name] = plugins.Digest(b)
		add(name, b)
	}
	b, e := json.Marshal(m)
	check(e)
	add("manifest.json", b)
	add("signature", ed25519.Sign(key, b))
	check(z.Close())
	check(f.Close())
	pub := key.Public().(ed25519.PublicKey)
	_, _, err := plugins.Verify(read(dest), pub)
	check(err)
	check(os.WriteFile(dest[:len(dest)-4]+".pub", pub, 0644))
}
