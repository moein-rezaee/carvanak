package integration

import (
	"context"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/binary"
	"encoding/hex"
	"encoding/json"
	"github.com/google/uuid"
	"slices"
	"strings"
	"time"
)

type Fault string

func (f Fault) Error() string { return string(f) }

const (
	Invalid      Fault = "invalid_request"
	Unauthorized Fault = "invalid_key"
	Forbidden    Fault = "scope_denied"
	Conflict     Fault = "idempotency_conflict"
	Stale        Fault = "version_mismatch"
	Expired      Fault = "cursor_expired"
	Missing      Fault = "not_found"
	Required     Fault = "precondition_required"
)
const MainStock = "00000000-0000-4000-8000-000000000004"

var Resources = map[string]string{
	"products": "catalog.read", "items": "catalog.read", "prices": "catalog.read", "stocks": "catalog.read", "units": "catalog.read", "currencies": "catalog.read", "sale-types": "catalog.read",
	"customers": "customers.read", "addresses": "customers.read", "phones": "customers.read",
	"orders": "orders.read", "payments": "payments.read", "invoices": "invoices.read", "receipts": "invoices.read",
}

type Key struct {
	CursorSecret []byte     `json:"-"`
	ID           string     `json:"id"`
	Shop         string     `json:"shopId"`
	Name         string     `json:"name"`
	Scopes       []string   `json:"scopes"`
	Created      time.Time  `json:"createdAt"`
	Revoked      *time.Time `json:"revokedAt"`
}

func (k Key) Allows(scope string) bool { return slices.Contains(k.Scopes, scope) }

type Change struct {
	Version  int64           `json:"version"`
	Resource string          `json:"resource"`
	ID       string          `json:"id"`
	Deleted  bool            `json:"deleted"`
	Data     json.RawMessage `json:"data"`
}
type Page struct {
	Items []Change `json:"items"`
	Next  string   `json:"nextCursor"`
	More  bool     `json:"hasMore"`
}
type Mutation struct {
	Item   string `json:"itemId"`
	Stock  string `json:"stockId,omitempty"`
	Delta  int64  `json:"delta,omitempty"`
	Price  int64  `json:"price,omitempty"`
	Reason string `json:"reason"`
}
type Write struct {
	Mutation
	Version                         int64
	KeyID, Token, Operation, Digest string
}
type Result struct {
	ID      string      `json:"changeId"`
	Item    string      `json:"itemId"`
	Version int64       `json:"version"`
	Stock   json.Number `json:"stock"`
	Price   *int64      `json:"price,omitempty"`
}
type Audit struct {
	Request string    `json:"requestId"`
	Key     string    `json:"keyId"`
	Action  string    `json:"action"`
	Status  int       `json:"status"`
	At      time.Time `json:"at"`
}
type Credentials interface {
	CreateIntegrationKey(context.Context, Key, []byte) (Key, error)
	IntegrationKey(context.Context, []byte) (Key, error)
	IntegrationKeys(context.Context) ([]Key, error)
	RevokeIntegrationKey(context.Context, string, time.Time) error
	RecordIntegration(context.Context, Audit) error
	IntegrationHistory(context.Context) ([]Audit, error)
}
type Feed interface {
	Changes(context.Context, []string, int64, int) ([]Change, int64, error)
	Resource(context.Context, string, string) (Change, error)
}
type Catalog interface {
	ApplyCatalogChange(context.Context, Write) (Result, error)
}
type Service struct {
	Now     func() time.Time
	Keys    Credentials
	Feed    Feed
	Catalog Catalog
}

func (s Service) Issue(ctx context.Context, name string, scopes []string) (Key, string, error) {
	name = strings.TrimSpace(name)
	if name == "" || len(name) > 120 || len(scopes) == 0 || len(scopes) > 16 {
		return Key{}, "", Invalid
	}
	for _, scope := range scopes {
		valid := scope == "inventory.write" || scope == "prices.write"
		for _, read := range Resources {
			valid = valid || scope == read
		}
		if !valid {
			return Key{}, "", Invalid
		}
	}
	slices.Sort(scopes)
	k := Key{ID: uuid.NewString(), Name: name, Scopes: slices.Compact(scopes), Created: time.Now().UTC()}
	var buf [32]byte
	rand.Read(buf[:])
	secret := "cv1_" + base64.RawURLEncoding.EncodeToString(buf[:])
	digest := sha256.Sum256([]byte(secret))
	k, e := s.Keys.CreateIntegrationKey(ctx, k, digest[:])
	if e != nil {
		return Key{}, "", e
	}
	return k, secret, nil
}
func (s Service) Authenticate(ctx context.Context, token string) (Key, error) {
	if len(token) != 47 || !strings.HasPrefix(token, "cv1_") {
		return Key{}, Unauthorized
	}
	digest := sha256.Sum256([]byte(token))
	return s.Keys.IntegrationKey(ctx, digest[:])
}
func cursor(secret []byte, n, issued int64) string {
	b := binary.BigEndian.AppendUint64(nil, uint64(n))
	b = binary.BigEndian.AppendUint64(b, uint64(issued))
	mac := hmac.New(sha256.New, secret)
	mac.Write(b)
	return base64.RawURLEncoding.EncodeToString(mac.Sum(b))
}
func (s Service) Pull(ctx context.Context, k Key, after string, limit int) (Page, error) {
	var p Page
	if limit < 1 || limit > 100 {
		return p, Invalid
	}
	var kinds []string
	for kind, scope := range Resources {
		if k.Allows(scope) {
			kinds = append(kinds, kind)
		}
	}
	if len(kinds) == 0 {
		return p, Forbidden
	}
	now := time.Now()
	if s.Now != nil {
		now = s.Now()
	}
	if len(k.CursorSecret) != 32 {
		return p, Unauthorized
	}
	n := int64(-1) // A fresh snapshot may start before the oldest retained tombstone.
	if after != "" {
		b, e := base64.RawURLEncoding.DecodeString(after)
		if e != nil || len(b) != 48 {
			return p, Invalid
		}
		n = int64(binary.BigEndian.Uint64(b))
		issued := int64(binary.BigEndian.Uint64(b[8:]))
		if n < 0 || !hmac.Equal([]byte(cursor(k.CursorSecret, n, issued)), []byte(after)) {
			return p, Invalid
		}
		if now.Sub(time.Unix(issued, 0)) > 30*24*time.Hour {
			return p, Expired
		}
	}
	rows, high, e := s.Feed.Changes(ctx, kinds, n, limit+1)
	if e != nil {
		return p, e
	}
	if len(rows) > limit {
		p.More = true
		rows = rows[:limit]
		high = rows[limit-1].Version
	}
	p.Items = rows
	p.Next = cursor(k.CursorSecret, high, now.Unix())
	return p, nil
}
func (s Service) Apply(ctx context.Context, k Key, w Write) (Result, error) {
	if w.Operation != "inventory" && w.Operation != "prices" {
		return Result{}, Invalid
	}
	if !k.Allows(w.Operation + ".write") {
		return Result{}, Forbidden
	}
	if w.Version < 1 {
		return Result{}, Required
	}
	if len(w.Token) < 1 || len(w.Token) > 128 || strings.TrimSpace(w.Token) != w.Token {
		return Result{}, Invalid
	}
	id, e := uuid.Parse(w.Item)
	if e != nil || id == uuid.Nil || strings.TrimSpace(w.Reason) == "" || len(w.Reason) > 1000 {
		return Result{}, Invalid
	}
	if w.Operation == "inventory" && (w.Stock != MainStock || w.Delta == 0 || w.Price != 0) || w.Operation == "prices" && (w.Stock != "" || w.Delta != 0 || w.Price <= 0) {
		return Result{}, Invalid
	}
	w.Item = id.String()
	w.KeyID = k.ID
	raw, _ := json.Marshal(w)
	hash := sha256.Sum256(raw)
	w.Digest = hex.EncodeToString(hash[:])
	return s.Catalog.ApplyCatalogChange(ctx, w)
}
