package licensing

import (
	"context"
	"crypto"
	"crypto/rsa"
	"crypto/sha256"
	"crypto/x509"
	"encoding/base64"
	"encoding/json"
	"encoding/pem"
	"fmt"
	"strings"
	"time"
	"unicode/utf16"
)

type Document struct {
	Version   int        `json:"formatVersion"`
	Tenant    string     `json:"tenantId"`
	Product   string     `json:"productId"`
	Serial    string     `json:"serialNumber"`
	Key       string     `json:"keyId"`
	Customer  string     `json:"customerName"`
	Machine   string     `json:"allowedMachineHash"`
	Expiry    *time.Time `json:"expireDate"`
	Issued    *time.Time `json:"issuedAt"`
	Features  []string   `json:"features"`
	Limits    Limits     `json:"limits"`
	Signature string     `json:"signature"`
}

func stamp(t time.Time) string { return t.UTC().Format("2006-01-02T15:04:05.0000000Z") }
func date(t *time.Time) *string {
	if t == nil {
		return nil
	}
	s := stamp(*t)
	return &s
}

// System.Text.Json Web uses upper-case UTF-16 escapes for non-ASCII and HTML-sensitive characters.
func quoted(s string) string {
	var out strings.Builder
	out.WriteByte('"')
	for _, r := range utf16.Encode([]rune(s)) {
		switch r {
		case '\\':
			out.WriteString(`\\`)
		case '\n':
			out.WriteString(`\n`)
		case '\r':
			out.WriteString(`\r`)
		case '\t':
			out.WriteString(`\t`)
		case '\b':
			out.WriteString(`\b`)
		case '\f':
			out.WriteString(`\f`)
		default:
			if r < 32 || r > 126 || strings.ContainsRune("\"'&+<>`", rune(r)) {
				fmt.Fprintf(&out, "\\u%04X", r)
			} else {
				out.WriteByte(byte(r))
			}
		}
	}
	out.WriteByte('"')
	return out.String()
}
func (d Document) payload() []byte {
	var b strings.Builder
	b.WriteString("{")
	field := func(name, value string) {
		if b.Len() > 1 {
			b.WriteByte(',')
		}
		b.WriteString(quoted(name) + ":" + value)
	}
	if d.Version == 2 {
		field("formatVersion", "2")
		field("tenantId", quoted(d.Tenant))
		field("productId", quoted(d.Product))
		field("serialNumber", quoted(d.Serial))
		field("keyId", quoted(d.Key))
	}
	field("customerName", quoted(d.Customer))
	field("allowedMachineHash", quoted(d.Machine))
	expiry, _ := json.Marshal(date(d.Expiry))
	field("expireDate", string(expiry))
	if d.Version == 2 {
		issued, _ := json.Marshal(date(d.Issued))
		field("issuedAt", string(issued))
	}
	features := make([]string, len(d.Features))
	for i, f := range d.Features {
		features[i] = quoted(f)
	}
	field("features", "["+strings.Join(features, ",")+"]")
	limits, _ := json.Marshal(d.Limits)
	field("limits", string(limits))
	b.WriteByte('}')
	return []byte(b.String())
}

type Verification struct {
	Valid   bool   `json:"isValid"`
	Failure string `json:"failure"`
}

func (d Document) Check(public string, now time.Time, machine *string) Verification {
	if d.Version != 1 && d.Version != 2 {
		return Verification{Failure: "UnsupportedFormat"}
	}
	bad := Verification{Failure: "BadSignature"}
	p, _ := pem.Decode([]byte(public))
	if p == nil {
		return bad
	}
	key, e := x509.ParsePKIXPublicKey(p.Bytes)
	if e != nil {
		return bad
	}
	k, ok := key.(*rsa.PublicKey)
	if !ok {
		return bad
	}
	sig, e := base64.StdEncoding.DecodeString(d.Signature)
	if e != nil {
		return bad
	}
	sum := sha256.Sum256(d.payload())
	if rsa.VerifyPKCS1v15(k, crypto.SHA256, sum[:], sig) != nil {
		return bad
	}
	if d.Expiry != nil && !d.Expiry.After(now) {
		return Verification{Failure: "Expired"}
	}
	if machine != nil {
		if d.Machine == "" {
			return Verification{Failure: "NotBound"}
		}
		if *machine != d.Machine {
			return Verification{Failure: "MachineMismatch"}
		}
	}
	return Verification{Valid: true}
}
func (s Service) verify(ctx context.Context, raw string) (Verification, error) {
	var result Verification
	if !valid(raw, 8000) {
		return result, Invalid
	}
	d := &Document{Version: 2}
	if json.Unmarshal([]byte(raw), &d) != nil {
		return result, Fault("The text is not a licence document.")
	}
	if d == nil {
		return result, Fault("The licence document is empty.")
	}
	if d.Version != 2 {
		return Verification{Failure: "UnsupportedFormat"}, nil
	}
	if d.Key == "" {
		return Verification{Failure: "UnknownKey"}, nil
	}
	e := s.Store.Licensing(ctx, false, func(r Repository) error {
		k, e := r.Key(d.Tenant, d.Key)
		if e == Missing {
			result.Failure = "UnknownKey"
			return nil
		}
		if e != nil {
			return e
		}
		result = d.Check(k.Public, time.Now(), nil)
		if !result.Valid {
			return nil
		}
		v, e := r.Lookup("", "", d.Tenant, d.Serial)
		if e == Missing {
			result = Verification{Failure: "UnknownLicense"}
			return nil
		}
		if e != nil {
			return e
		}
		if v.Status == "Revoked" || v.Status == "Suspended" {
			result = Verification{Failure: v.Status}
		}
		return nil
	})
	return result, e
}
