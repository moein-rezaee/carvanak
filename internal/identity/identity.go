package identity

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"errors"
	"golang.org/x/crypto/argon2"
	"net/mail"
	"strings"
	"time"
)

type Shop struct{ Name, Lang, Unit string }
type Owner struct {
	Email      string
	Salt, Hash []byte
}
type PublicUsers interface {
	PublicUsers(context.Context, []string) (map[string]string, error)
	UserSubject(context.Context, string) (string, error)
}
type Store interface {
	PublicUsers
	Shop(context.Context) (Shop, error)
	Install(context.Context, Shop, Owner) error
	Owner(context.Context) (Owner, error)
	PutSession(context.Context, [32]byte, int64) error
	Valid(context.Context, [32]byte, int64) bool
	Revoke(context.Context, [32]byte) error
}
type Service struct{ Store Store }

var Invalid = errors.New("invalid credentials or settings")

func derive(pass string, salt []byte) []byte {
	return argon2.IDKey([]byte(pass), salt, 2, 32*1024, 1, 32)
}
func (s Service) Setup(ctx context.Context, shop Shop, email, pass string) error {
	shop.Name = strings.TrimSpace(shop.Name)
	email = strings.ToLower(strings.TrimSpace(email))
	a, e := mail.ParseAddress(email)
	if e != nil || a.Address != email || len(email) > 254 || len(pass) < 12 || len(pass) > 256 || shop.Name == "" || len(shop.Name) > 250 || (shop.Lang != "fa" && shop.Lang != "en") || (shop.Unit != "IRR" && shop.Unit != "IRT") {
		return Invalid
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	return s.Store.Install(ctx, shop, Owner{email, salt, derive(pass, salt)})
}
func (s Service) Login(ctx context.Context, email, pass string) (string, error) {
	o, e := s.Store.Owner(ctx)
	if e != nil {
		return "", e
	}
	if !strings.EqualFold(o.Email, strings.TrimSpace(email)) {
		if team, ok := s.Store.(StaffCredentials); ok {
			return StaffLogin(ctx, team, email, pass)
		}
		return "", Invalid
	}
	if subtle.ConstantTimeCompare(derive(pass, o.Salt), o.Hash) != 1 {
		return "", Invalid
	}
	return s.session(ctx)
}

// SetupAndLogin only issues a session after this request successfully
// installs the owner. A competing installer cannot acquire a session.
func (s Service) SetupAndLogin(ctx context.Context, shop Shop, email, pass string) (string, error) {
	if err := s.Setup(ctx, shop, email, pass); err != nil {
		return "", err
	}
	return s.session(ctx)
}

func (s Service) session(ctx context.Context) (string, error) {
	t := rand.Text()
	return t, s.Store.PutSession(ctx, sha256.Sum256([]byte(t)), time.Now().Add(12*time.Hour).Unix())
}
