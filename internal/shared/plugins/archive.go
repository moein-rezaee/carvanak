package plugins

import (
	"archive/zip"
	"bytes"
	"crypto/ed25519"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"io"
)

const MaxArchive = 8 << 20

var files = map[string]int{"manifest.json": 4096, "signature": 64, "users.wasm": 8 << 20, "users.js": 2 << 20, "users.css": 512 << 10, "openapi.json": 1 << 20}

type Manifest struct {
	Package
	ABI    string            `json:"abi"`
	Hashes map[string]string `json:"sha256"`
}

func Digest(b []byte) string { h := sha256.Sum256(b); return hex.EncodeToString(h[:]) }
func Verify(raw []byte, pub ed25519.PublicKey, p Package) (map[string][]byte, error) {
	if len(raw) > MaxArchive || len(pub) != ed25519.PublicKeySize {
		return nil, ErrInvalid
	}
	z, err := zip.NewReader(bytes.NewReader(raw), int64(len(raw)))
	if err != nil || len(z.File) != len(files) {
		return nil, ErrInvalid
	}
	data := map[string][]byte{}
	manifest := Manifest{p, "users-wasi-v1", map[string]string{}}
	for _, f := range z.File {
		n := files[f.Name]
		if n == 0 || data[f.Name] != nil || !f.Mode().IsRegular() || f.UncompressedSize64 > uint64(n) {
			return nil, ErrInvalid
		}
		r, err := f.Open()
		if err != nil {
			return nil, ErrInvalid
		}
		b, err := io.ReadAll(io.LimitReader(r, int64(n+1)))
		r.Close()
		if err != nil || len(b) == 0 || len(b) > n {
			return nil, ErrInvalid
		}
		data[f.Name] = b
		if f.Name != "manifest.json" && f.Name != "signature" {
			manifest.Hashes[f.Name] = Digest(b)
		}
	}
	canonical, _ := json.Marshal(manifest)
	if !bytes.Equal(data["manifest.json"], canonical) || !ed25519.Verify(pub, canonical, data["signature"]) {
		return nil, ErrInvalid
	}
	return data, nil
}
