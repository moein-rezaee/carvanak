package licensekeys

import (
	"crypto"
	"crypto/hmac"
	"crypto/rand"
	"crypto/rsa"
	"crypto/sha256"
	"crypto/x509"
	"encoding/base64"
	"encoding/hex"
	"encoding/pem"
	"errors"
	"os"
	"path/filepath"
	"regexp"
)

type Local struct{ Dir string }

var segment = regexp.MustCompile("^[a-z0-9][a-z0-9_-]{0,62}$")

func (l Local) path(tenant, id string) (string, error) {
	if !segment.MatchString(tenant) || !segment.MatchString(id) {
		return "", errors.New("invalid key path")
	}
	return filepath.Join(l.Dir, tenant, "platform", "shared", "licensing", id, "v1", "PRIVATE_KEY_PEM"), nil
}
func create(path string, data []byte) error {
	dir := filepath.Dir(path)
	if e := os.MkdirAll(dir, 0700); e != nil {
		return e
	}
	f, e := os.CreateTemp(dir, ".new-")
	if e != nil {
		return e
	}
	defer os.Remove(f.Name())
	if _, e = f.Write(data); e == nil {
		e = f.Sync()
	}
	ce := f.Close()
	if e != nil {
		return e
	}
	if ce != nil {
		return ce
	}
	return os.Link(f.Name(), path)
}
func (l Local) Digest(code string, initialize bool) (string, error) {
	path := filepath.Join(l.Dir, "pepper")
	key, e := os.ReadFile(path)
	if os.IsNotExist(e) && initialize {
		buf := make([]byte, 32)
		rand.Read(buf)
		if e = create(path, []byte(hex.EncodeToString(buf))); e != nil && !os.IsExist(e) {
			return "", e
		}
		key, e = os.ReadFile(path)
	}
	if e != nil {
		return "", e
	}
	if len(key) < 32 {
		return "", errors.New("invalid licensing pepper")
	}
	mac := hmac.New(sha256.New, key)
	mac.Write([]byte("license-key:" + code))
	return hex.EncodeToString(mac.Sum(nil)), nil
}
func (l Local) Generate(tenant, id string) (string, error) {
	path, e := l.path(tenant, id)
	if e != nil {
		return "", e
	}
	key, e := rsa.GenerateKey(rand.Reader, 3072)
	if e != nil {
		return "", e
	}
	priv, e := x509.MarshalPKCS8PrivateKey(key)
	if e != nil {
		return "", e
	}
	pub, e := x509.MarshalPKIXPublicKey(&key.PublicKey)
	if e != nil {
		return "", e
	}
	if e = create(path, pem.EncodeToMemory(&pem.Block{Type: "PRIVATE KEY", Bytes: priv})); e != nil {
		return "", e
	}
	return string(pem.EncodeToMemory(&pem.Block{Type: "PUBLIC KEY", Bytes: pub})), nil
}
func (l Local) Sign(tenant, id string, payload []byte) (string, error) {
	path, e := l.path(tenant, id)
	if e != nil {
		return "", e
	}
	data, e := os.ReadFile(path)
	if e != nil {
		return "", e
	}
	block, _ := pem.Decode(data)
	if block == nil {
		return "", errors.New("missing private key")
	}
	value, e := x509.ParsePKCS8PrivateKey(block.Bytes)
	if e != nil {
		return "", e
	}
	key, ok := value.(*rsa.PrivateKey)
	if !ok {
		return "", errors.New("invalid private key")
	}
	sum := sha256.Sum256(payload)
	sig, e := rsa.SignPKCS1v15(rand.Reader, key, crypto.SHA256, sum[:])
	return base64.StdEncoding.EncodeToString(sig), e
}
