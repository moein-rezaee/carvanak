package identity

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"errors"
	"fmt"
	"math/big"
	"regexp"
	"time"
)

type ShopperStore interface {
	CustomerSessions
	ReserveLogin(context.Context, string, string, [32]byte, int64) (bool, error)
	FinishLogin(context.Context, string, [32]byte, bool) error
	ConsumeLogin(context.Context, string, [32]byte, int64) (bool, error)
	RevokeCustomer(context.Context, [32]byte) error
}
type CodeSender interface {
	SendLogin(context.Context, string, string) error
}
type Shopper struct {
	Store  ShopperStore
	Sender CodeSender
	Now    func() time.Time
}

var Limited = errors.New("login throttled")
var DeliveryFailed = errors.New("login code unavailable")
var mobile = regexp.MustCompile("^09[0-9]{9}$")

func (s Shopper) now() int64 {
	if s.Now != nil {
		return s.Now().Unix()
	}
	return time.Now().Unix()
}

func (s Shopper) Request(c context.Context, phone, ip string) (string, error) {
	if !mobile.MatchString(phone) {
		return "", Invalid
	}
	if s.Sender == nil {
		return "", DeliveryFailed
	}
	n, e := rand.Int(rand.Reader, big.NewInt(1000000))
	if e != nil {
		return "", e
	}
	code := fmt.Sprintf("%06d", n)
	challenge := rand.Text()
	hash := sha256.Sum256([]byte(challenge + ":" + code))
	ok, e := s.Store.ReserveLogin(c, phone, ip, hash, s.now())
	if e != nil {
		return "", e
	}
	if !ok {
		return "", Limited
	}
	sent := s.Sender.SendLogin(c, phone, code) == nil
	finish, cancel := context.WithTimeout(context.WithoutCancel(c), 3*time.Second)
	defer cancel()
	if e = s.Store.FinishLogin(finish, phone, hash, sent); e != nil {
		return "", e
	}
	if !sent {
		return "", DeliveryFailed
	}
	return challenge, nil
}
func (s Shopper) Verify(c context.Context, phone, challenge, code string) (string, error) {
	if !mobile.MatchString(phone) || challenge == "" || len(code) != 6 {
		return "", Invalid
	}
	ok, e := s.Store.ConsumeLogin(c, phone, sha256.Sum256([]byte(challenge+":"+code)), s.now())
	if e != nil {
		return "", e
	}
	if !ok {
		return "", Invalid
	}
	return IssueVerified(c, s.Store, phone)
}
