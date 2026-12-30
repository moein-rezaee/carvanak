package plugindev

import (
	"archive/zip"
	"bytes"
	"carvanak/internal/shared/plugins"
	"crypto/ed25519"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
)

func Seed(path string, create bool) (ed25519.PrivateKey, error) {
	if create {
		_, key, err := ed25519.GenerateKey(nil)
		if err != nil {
			return nil, err
		}
		f, err := os.OpenFile(path, os.O_CREATE|os.O_EXCL|os.O_WRONLY, 0600)
		if err != nil {
			return nil, err
		}
		_, err = f.Write(key.Seed())
		closeErr := f.Close()
		if err != nil {
			return nil, err
		}
		if closeErr != nil {
			return nil, closeErr
		}
	}
	b, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	if len(b) != ed25519.SeedSize {
		return nil, fmt.Errorf("expected a 32-byte Ed25519 seed")
	}
	return ed25519.NewKeyFromSeed(b), nil
}

func Archive(dir string, key ed25519.PrivateKey) ([]byte, error) {
	var m plugins.Manifest
	if err := readJSON(filepath.Join(dir, "manifest.json"), &m.Package); err != nil {
		return nil, err
	}
	m.ABI = plugins.ABI
	m.Hashes = map[string]string{}
	var buf bytes.Buffer
	z := zip.NewWriter(&buf)
	add := func(name string, b []byte) error {
		w, e := z.Create(name)
		if e != nil {
			return e
		}
		_, e = w.Write(b)
		return e
	}
	for _, name := range []string{plugins.Backend, plugins.Script, plugins.Style, plugins.Spec, plugins.Locale, plugins.Plan} {
		if m.Headless && (name == plugins.Backend || name == plugins.Script || name == plugins.Style) {
			continue
		}
		b, e := os.ReadFile(filepath.Join(dir, name))
		if e != nil {
			return nil, e
		}
		m.Hashes[name] = plugins.Digest(b)
		if e = add(name, b); e != nil {
			return nil, e
		}
	}
	body, e := json.Marshal(m)
	if e != nil {
		return nil, e
	}
	if e = add("manifest.json", body); e != nil {
		return nil, e
	}
	if e = add("signature", ed25519.Sign(key, body)); e != nil {
		return nil, e
	}
	if e = z.Close(); e != nil {
		return nil, e
	}
	_, _, e = plugins.Verify(buf.Bytes(), key.Public().(ed25519.PublicKey))
	return buf.Bytes(), e
}

func writeFile(dest string, data []byte) error {
	f, e := os.CreateTemp(filepath.Dir(dest), ".carvanak-*")
	if e != nil {
		return e
	}
	defer os.Remove(f.Name())
	_, e = f.Write(data)
	ce := f.Close()
	if e != nil {
		return e
	}
	if ce != nil {
		return ce
	}
	return os.Rename(f.Name(), dest)
}

func Publish(dest string, raw []byte, key ed25519.PrivateKey) error {
	if !strings.HasSuffix(dest, ".zip") {
		return fmt.Errorf("expected .zip output")
	}
	if err := os.MkdirAll(filepath.Dir(dest), 0755); err != nil {
		return err
	}
	pub := key.Public().(ed25519.PublicKey)
	target := strings.TrimSuffix(dest, ".zip") + ".pub"
	if old, e := os.ReadFile(target); e == nil && !bytes.Equal(old, pub) {
		return fmt.Errorf("refusing to replace a different publisher key: %s", target)
	}
	if err := writeFile(target, pub); err != nil {
		return err
	}
	return writeFile(dest, raw)
}
