package plugins

import (
	"archive/zip"
	"bytes"
	"crypto/ed25519"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"io"
	"regexp"
	"slices"
	"strings"
)

const MaxArchive = 8 << 20
const ABI = "carvanak-wasi-v1"
const Backend = "backend/module.wasm"
const Script = "frontend/page.js"
const Style = "frontend/page.css"
const Spec = "openapi/api.json"
const Locale = "locales/fa.json"
const Plan = "migrations/init.json"

var resources = map[string]int{Backend: 8 << 20, Script: 2 << 20, Style: 512 << 10, Spec: 1 << 20, Locale: 65536, Plan: 65536}

type Manifest struct {
	Package
	ABI    string            `json:"abi"`
	Hashes map[string]string `json:"sha256"`
}

func Digest(b []byte) string { h := sha256.Sum256(b); return hex.EncodeToString(h[:]) }
func readEntry(f *zip.File, n int) ([]byte, error) {
	if n == 0 || !f.Mode().IsRegular() || f.UncompressedSize64 > uint64(n) {
		return nil, ErrInvalid
	}
	r, err := f.Open()
	if err != nil {
		return nil, ErrInvalid
	}
	defer r.Close()
	b, err := io.ReadAll(io.LimitReader(r, int64(n+1)))
	if err != nil || len(b) == 0 || len(b) > n {
		return nil, ErrInvalid
	}
	return b, nil
}

var symbol = regexp.MustCompile("^[A-Z][A-Za-z0-9]{0,47}$")

func Verify(raw []byte, pub ed25519.PublicKey) (Manifest, map[string][]byte, error) {
	return verify(raw, pub, false)
}
func verify(raw []byte, pub ed25519.PublicKey, legacy bool) (Manifest, map[string][]byte, error) {
	var m Manifest
	bad := func() (Manifest, map[string][]byte, error) { return Manifest{}, nil, ErrInvalid }
	if len(raw) > MaxArchive || len(pub) != ed25519.PublicKeySize {
		return bad()
	}
	z, err := zip.NewReader(bytes.NewReader(raw), int64(len(raw)))
	if err != nil || len(z.File) > 8 {
		return bad()
	}
	entries := map[string]*zip.File{}
	for _, f := range z.File {
		if entries[f.Name] != nil {
			return bad()
		}
		entries[f.Name] = f
	}
	if entries["manifest.json"] == nil || entries["signature"] == nil {
		return bad()
	}
	body, err := readEntry(entries["manifest.json"], 8192)
	if err != nil {
		return bad()
	}
	sig, err := readEntry(entries["signature"], 64)
	if err != nil || !ed25519.Verify(pub, body, sig) || json.Unmarshal(body, &m) != nil {
		return bad()
	}
	canonical, _ := json.Marshal(m)
	if !bytes.Equal(body, canonical) || !idPattern.MatchString(m.ID) || len(m.ID) > 48 || !versionPattern.MatchString(m.Version) || len(m.Modules) == 0 || !slices.Contains(m.Modules, m.ID) {
		return bad()
	}
	layout := map[string]string{}
	if m.ABI == ABI {
		if !ValidMetadata(m.Package) {
			return bad()
		}
		for k := range resources {
			if (legacy && m.Headless && k == Backend) || (!m.HasPanel() && (k == Script || k == Style)) {
				continue
			}
			layout[k] = k
		}
	} else if m.ABI == m.ID+"-wasi-v1" {
		layout = map[string]string{m.ID + ".wasm": Backend, m.ID + ".js": Script, m.ID + ".css": Style, "openapi.json": Spec}
	} else {
		return bad()
	}
	if len(entries) != len(layout)+2 || len(m.Hashes) != len(layout) {
		return bad()
	}
	data := map[string][]byte{}
	for name, k := range layout {
		if entries[name] == nil {
			return bad()
		}
		b, err := readEntry(entries[name], resources[k])
		if err != nil || m.Hashes[name] != Digest(b) {
			return bad()
		}
		data[k] = b
	}
	return m, data, nil
}

// HasPanel is independent of the API execution mode.
func (m Package) HasPanel() bool { return m.Export != "" }

// ValidMetadata is the shared publisher and runtime check for the current ABI.
func ValidMetadata(m Package) bool {
	if !m.ValidCapabilities() {
		return false
	}
	if menu := m.Menu; menu != nil {
		if !m.HasPanel() || !idPattern.MatchString(menu.Icon) {
			return false
		}
		for _, label := range []string{menu.GroupFa, menu.GroupEn} {
			if label == "" || strings.TrimSpace(label) != label || len(label) > 120 || strings.ContainsAny(label, "<>\r\n\t") {
				return false
			}
		}
	}
	return !(m.Bundled || (m.Access != "owner" && m.Access != "delegated") || (!m.Headless && !m.HasPanel() || m.HasPanel() && !symbol.MatchString(m.Export)) || strings.TrimSpace(m.Title) == "" || strings.TrimSpace(m.English) == "" || m.License == "")
}
