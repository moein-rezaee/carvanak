package licensing

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"github.com/google/uuid"
	"regexp"
	"slices"
	"strings"
	"time"
	"unicode/utf16"
)

type Fault string

func (f Fault) Error() string { return string(f) }

const (
	Invalid Fault = "Invalid licence request."
	Missing Fault = "not_found"
	Denied  Fault = "tenant_access_denied"
	Address Fault = "invalid_address"
	BadCode Fault = "The activation key is not valid."
	Revoked Fault = "This licence was revoked."
)

type Meta struct {
	ID      string     `json:"id"`
	Tenant  string     `json:"tenantId"`
	Created time.Time  `json:"createdAtUtc"`
	Updated *time.Time `json:"updatedAtUtc"`
}
type Limits struct {
	Companies *int32 `json:"maxCompanies"`
	Devices   *int32 `json:"maxDevices"`
	Groups    *int32 `json:"maxDeviceGroups"`
}
type Terms struct {
	Customer string     `json:"customerId"`
	Name     string     `json:"customerName"`
	Product  string     `json:"productId"`
	Features string     `json:"features"`
	Expiry   *time.Time `json:"expiresAtUtc"`
	Machine  *string    `json:"machineHash"`
	Limits
	Invoice string `json:"invoiceId,omitempty"`
}
type License struct {
	Meta
	Terms
	Serial    string     `json:"serialNumber"`
	Prefix    string     `json:"keyPrefix"`
	Status    string     `json:"status"`
	Bound     *time.Time `json:"boundAtUtc"`
	Key       string     `json:"signingKeyId"`
	Issued    time.Time  `json:"issuedAtUtc"`
	RevokedAt *time.Time `json:"revokedAtUtc"`
	Reason    *string    `json:"statusReason"`
}
type Key struct {
	Meta
	KeyID   string     `json:"keyId"`
	Public  string     `json:"publicKeyPem"`
	Status  string     `json:"status"`
	Retired *time.Time `json:"retiredAtUtc"`
}
type Event struct {
	Meta
	LicenseID string    `json:"licenseId"`
	Action    string    `json:"action"`
	Actor     string    `json:"actor"`
	Outcome   string    `json:"outcome"`
	Detail    *string   `json:"detail"`
	Occurred  time.Time `json:"occurredAtUtc"`
}
type Command struct {
	Terms
	ID       string `json:"id"`
	Tenant   string `json:"tenantId"`
	Reason   string `json:"reason"`
	Code     string `json:"activationKey"`
	Document string `json:"documentJson"`
}
type Actor struct {
	ID, Tenant string
	Operator   bool
}
type Filter struct {
	Tenant, Status, Customer, LicenseID string
	Page, Size                          int
}
type Page[T any] struct {
	Items []T `json:"items"`
	Total int `json:"totalCount"`
}
type Repository interface {
	HasLicenses() (bool, error)
	Lookup(id, digest, tenant, serial string) (License, error)
	Save(License, string) error
	Key(tenant, id string) (Key, error)
	PutKey(Key) error
	Audit(Event) error
	List(Filter) (Page[License], error)
	Events(Filter) (Page[Event], error)
	Keys(string) ([]Key, error)
}
type Store interface {
	Licensing(context.Context, bool, func(Repository) error) error
}
type Secrets interface {
	Digest(code string, initialize bool) (string, error)
	Generate(tenant, id string) (string, error)
	Sign(tenant, id string, payload []byte) (string, error)
}
type Purchases interface {
	LicensePurchase(context.Context, string, string, string) (bool, error)
}
type Service struct {
	Store     Store
	Secrets   Secrets
	Purchases Purchases
}

func (a Actor) allows(tenant string) bool {
	return a.ID != "" && (a.Operator || a.Tenant == tenant && tenant != "")
}

var segment = regexp.MustCompile("^[a-z0-9][a-z0-9_-]{0,62}$")
var feature = regexp.MustCompile("^[a-z0-9_.-]{1,64}$")

func size(s string) int          { return len(utf16.Encode([]rune(s))) }
func valid(s string, n int) bool { return strings.TrimSpace(s) != "" && size(s) <= n }
func optional(s string) *string {
	s = strings.TrimSpace(s)
	if s == "" {
		return nil
	}
	return &s
}
func random(n int) string { b := make([]byte, n); rand.Read(b); return hex.EncodeToString(b) }
func (v *License) change(op string, c Command, now time.Time) error {
	if v.Status == "Revoked" {
		if op == "revoke" {
			return nil
		}
		return Revoked
	}
	switch op {
	case "issue", "amend":
		if !valid(c.Features, 2000) {
			return Invalid
		}
		for _, x := range []struct {
			name string
			n    *int32
		}{{"MaxCompanies", c.Companies}, {"MaxDevices", c.Devices}, {"MaxDeviceGroups", c.Groups}} {
			if x.n != nil && *x.n < 0 {
				return Fault(x.name + " must be zero or more, or empty for unlimited.")
			}
		}
		var names []string
		for _, raw := range strings.Split(c.Features, ",") {
			f := strings.ToLower(strings.TrimSpace(raw))
			if f == "" {
				continue
			}
			if !feature.MatchString(f) {
				return Fault("The feature '" + f + "' may hold only letters, digits, '-', '_' and '.' (64 at most).")
			}
			names = append(names, f)
		}
		if len(names) == 0 {
			return Invalid
		}
		slices.Sort(names)
		v.Features = strings.Join(slices.Compact(names), ",")
		v.Limits = c.Limits
		if op == "issue" {
			return nil
		}
	case "renew":
		if c.Expiry != nil && !c.Expiry.After(now) {
			return Fault("ExpiresAtUtc must be in the future.")
		}
		v.Expiry = c.Expiry
	case "unbind":
		v.Machine = nil
		v.Bound = nil
	case "suspend", "revoke":
		if !valid(c.Reason, 500) {
			return Invalid
		}
		if op == "suspend" {
			if v.Status == "Suspended" {
				return nil
			}
			v.Status = "Suspended"
		} else {
			v.Status = "Revoked"
			v.RevokedAt = &now
		}
		v.Reason = optional(c.Reason)
	case "resume":
		if v.Status == "Active" {
			return nil
		}
		v.Status = "Active"
		v.Reason = nil
	default:
		return Invalid
	}
	v.Updated = &now
	return nil
}
func (v License) usable(now time.Time) error {
	if v.Status == "Revoked" {
		return Revoked
	}
	if v.Status == "Suspended" {
		return Fault("This licence is suspended.")
	}
	if v.Expiry != nil && !v.Expiry.After(now) {
		return Fault("This licence has expired.")
	}
	return nil
}
func meta(tenant string, now time.Time) Meta {
	return Meta{ID: uuid.NewString(), Tenant: tenant, Created: now}
}
func (s Service) active(r Repository, tenant string, rotate bool, now time.Time) (Key, error) {
	if !segment.MatchString(tenant) {
		return Key{}, Address
	}
	k, e := r.Key(tenant, "")
	if e == nil && !rotate {
		return k, nil
	}
	if e != nil && e != Missing {
		return Key{}, e
	}
	if e == nil {
		k.Status = "Retired"
		k.Retired = &now
		k.Updated = &now
		if e = r.PutKey(k); e != nil {
			return Key{}, e
		}
	}
	id := "k" + now.Format("20060102") + "-" + random(4)
	pub, e := s.Secrets.Generate(tenant, id)
	if e != nil {
		return Key{}, e
	}
	k = Key{Meta: meta(tenant, now), KeyID: id, Public: pub, Status: "Active"}
	return k, r.PutKey(k)
}
func (s Service) Execute(ctx context.Context, a Actor, op string, c Command) (any, error) {
	if (op == "revoke" || op == "suspend") && !valid(c.Reason, 500) {
		return nil, Invalid
	}
	if op == "verify" {
		return s.verify(ctx, c.Document)
	}
	if op != "activate" && a.ID == "" {
		return nil, Denied
	}
	if op == "issue" || op == "rotate" {
		if !a.allows(c.Tenant) {
			return nil, Denied
		}
		if !segment.MatchString(c.Tenant) {
			return nil, Address
		}
	}
	if op == "issue" && c.Invoice != "" {
		if c.Tenant != "local" || s.Purchases == nil {
			return nil, Denied
		}
		ok, e := s.Purchases.LicensePurchase(ctx, c.Invoice, c.Customer, c.Product)
		if e != nil {
			return nil, e
		}
		if !ok {
			return nil, Fault("A matching paid invoice is required.")
		}
	}
	var result any
	var refusal error
	e := s.Store.Licensing(ctx, true, func(r Repository) error {
		now := time.Now().UTC().Truncate(100 * time.Nanosecond)
		action := "license." + op
		actor := a.ID
		audit := func(tenant, id, outcome, detail string) error {
			if !valid(actor, 200) {
				return Invalid
			}
			if size(strings.TrimSpace(detail)) > 1000 {
				return Fault("Detail must be at most 1000 characters.")
			}
			return r.Audit(Event{Meta: meta(tenant, now), LicenseID: id, Action: action, Actor: actor, Outcome: outcome, Detail: optional(detail), Occurred: now})
		}
		if op == "rotate" {
			k, e := s.active(r, c.Tenant, true, now)
			if e != nil {
				return e
			}
			action = "signing-key.rotate"
			result = map[string]string{"keyId": k.KeyID, "publicKeyPem": k.Public}
			return audit(c.Tenant, uuid.Nil.String(), "succeeded", "keyId="+k.KeyID)
		}
		var v License
		var e error
		var digest, detail string
		switch op {
		case "issue":
			if !valid(c.Customer, 128) || !valid(c.Name, 200) || !valid(c.Product, 64) {
				return Invalid
			}
			if c.Expiry != nil && !c.Expiry.After(now) {
				return Fault("ExpiresAtUtc must be in the future.")
			}
			v = License{Meta: meta(c.Tenant, now), Terms: c.Terms, Serial: "LIC-" + strings.ToUpper(random(6)), Status: "Active", Issued: now}
			v.Customer = strings.TrimSpace(v.Customer)
			v.Name = strings.TrimSpace(v.Name)
			v.Product = strings.TrimSpace(v.Product)
			if v.Machine != nil {
				v.Machine = optional(*v.Machine)
				if v.Machine != nil {
					if size(*v.Machine) > 128 {
						return Invalid
					}
					v.Bound = &now
				}
			}
			if e = v.change(op, c, now); e != nil {
				return e
			}
			k, e := s.active(r, c.Tenant, false, now)
			if e != nil {
				return e
			}
			v.Key = k.KeyID
			code := generateCode()
			v.Prefix = code[:4]
			exists, err := r.HasLicenses()
			if err != nil {
				return err
			}
			digest, e = s.Secrets.Digest(normalize(code), !exists)
			if e != nil {
				return e
			}
			result = map[string]string{"licenseId": v.ID, "serialNumber": v.Serial, "activationKey": code, "keyPrefix": v.Prefix}
			detail = "serial=" + v.Serial + ";product=" + v.Product
		case "activate":
			actor = "machine"
			if c.Machine == nil || !valid(*c.Machine, 128) || !valid(c.Code, 64) {
				return Invalid
			}
			code := normalize(c.Code)
			if len(code) == 20 {
				exists, err := r.HasLicenses()
				if err != nil {
					return err
				}
				if !exists {
					refusal = BadCode
					return audit("unknown", uuid.Nil.String(), "refused", "unknown key")
				}
				hash, err := s.Secrets.Digest(code, false)
				if err != nil {
					return err
				}
				v, e = r.Lookup("", hash, "", "")
			} else {
				e = Missing
			}
			if e == Missing {
				refusal = BadCode
				return audit("unknown", uuid.Nil.String(), "refused", "unknown key")
			}
			if e != nil {
				return e
			}
			machine := strings.TrimSpace(*c.Machine)
			refusal = v.usable(now)
			if refusal == nil && v.Machine != nil && *v.Machine != machine {
				refusal = Fault("This licence is bound to another machine.")
			}
			if refusal != nil {
				return audit(v.Tenant, v.ID, "refused", refusal.Error())
			}
			detail = "known machine"
			if v.Machine == nil {
				v.Machine = &machine
				v.Bound = &now
				v.Updated = &now
				detail = "bound"
			}
		default:
			v, e = r.Lookup(c.ID, "", "", "")
			if e != nil {
				return e
			}
			if !a.allows(v.Tenant) {
				return Denied
			}
			if op == "export" {
				if e = v.usable(now); e != nil {
					return e
				}
			} else {
				if e = v.change(op, c, now); e != nil {
					return e
				}
				switch op {
				case "suspend", "revoke":
					detail = c.Reason
				case "amend":
					detail = "features=" + v.Features
				case "renew":
					detail = "expires="
					if v.Expiry != nil {
						detail += stamp(*v.Expiry)
					}
				}
			}
		}
		if op == "activate" || op == "export" {
			if v.Machine == nil {
				return Fault("A licence is signed only after it is bound to a machine.")
			}
			k, err := s.active(r, v.Tenant, false, now)
			if err != nil {
				return err
			}
			if v.Key != k.KeyID {
				v.Key = k.KeyID
				v.Updated = &now
			}
			doc := Document{Version: 2, Tenant: v.Tenant, Product: v.Product, Serial: v.Serial, Key: v.Key, Customer: v.Name, Machine: *v.Machine, Expiry: v.Expiry, Issued: &now, Features: strings.Split(v.Features, ","), Limits: v.Limits}
			doc.Signature, e = s.Secrets.Sign(v.Tenant, v.Key, doc.payload())
			if e != nil {
				return e
			}
			result = doc
		}
		if e = r.Save(v, digest); e != nil {
			return e
		}
		return audit(v.Tenant, v.ID, "succeeded", detail)
	})
	if e != nil {
		return nil, e
	}
	if refusal != nil {
		return nil, refusal
	}
	return result, nil
}
func generateCode() string {
	const alphabet = "0123456789ABCDEFGHJKMNPQRSTVWXYZ"
	var b [20]byte
	rand.Read(b[:])
	for i, n := range b {
		b[i] = alphabet[n&31]
	}
	return fmt.Sprintf("%s-%s-%s-%s-%s", b[:4], b[4:8], b[8:12], b[12:16], b[16:])
}
func normalize(s string) string {
	return strings.NewReplacer("-", "", " ", "", "O", "0", "I", "1", "L", "1", "U", "V").Replace(strings.ToUpper(s))
}

func (s Service) Query(ctx context.Context, a Actor, op, id string, f Filter) (any, error) {
	if op != "licenses/find" && !valid(f.Tenant, 64) {
		return nil, Invalid
	}
	if op != "signing-keys/find" && op != "licenses/find" && !a.allows(f.Tenant) {
		return nil, Denied
	}
	var out any
	e := s.Store.Licensing(ctx, false, func(r Repository) error {
		var e error
		switch op {
		case "licenses/find":
			v, err := r.Lookup(id, "", "", "")
			if err != nil {
				return err
			}
			if !a.allows(v.Tenant) {
				return Denied
			}
			out = v
		case "licenses/search":
			out, e = r.List(f)
		case "license-events/search":
			out, e = r.Events(f)
		case "signing-keys/search":
			keys, err := r.Keys(f.Tenant)
			if err != nil {
				return err
			}
			out = map[string]any{"items": keys}
		case "signing-keys/find":
			if !valid(id, 64) {
				return Invalid
			}
			k, err := r.Key(f.Tenant, id)
			if err != nil {
				return err
			}
			out = map[string]string{"publicKeyPem": k.Public, "status": k.Status}
		default:
			return Invalid
		}
		return e
	})
	return out, e
}
