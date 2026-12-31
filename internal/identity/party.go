package identity

import (
	"context"
	"crypto/sha256"
	"errors"
	"github.com/google/uuid"
	"time"
)

// PartyDirectory is an optional read port. Its fence protects a local commit
// against a concurrent provider update, disable or uninstall.
type PartyDirectory interface {
	VerifyPerson(context.Context, string) (int64, error)
}
type PartyRef struct {
	ID      string
	Version int64
}
type PartyChange struct {
	PartyID, RequestID string
	Expected           int64
}
type LinkStore interface {
	CustomerSessions
	Valid(context.Context, [32]byte, int64) bool
	CurrentParty(context.Context, string) (PartyRef, error)
	CommitParty(context.Context, [32]byte, [32]byte, string, PartyChange, int64) (PartyRef, error)
}
type PartyLinks struct {
	Store     LinkStore
	Directory PartyDirectory
}

var ErrPartyUnavailable = errors.New("party provider unavailable")
var ErrLinkConflict = errors.New("identity link conflict")

func canonicalID(s string) bool {
	id, e := uuid.Parse(s)
	return e == nil && id.Version() == 4 && id.Variant() == uuid.RFC4122 && id.String() == s
}

// Linking is a privileged, explicit operation. A reference never authenticates anyone.
func (l PartyLinks) Change(ctx context.Context, owner, shopper string, change PartyChange) (PartyRef, error) {
	var zero PartyRef
	a, b := sha256.Sum256([]byte(owner)), sha256.Sum256([]byte(shopper))
	now := time.Now().Unix()
	if l.Store == nil || owner == "" || shopper == "" || !canonicalID(change.RequestID) || change.Expected < 0 || !l.Store.Valid(ctx, a, now) {
		return zero, Invalid
	}
	p, err := l.Store.ShopperSession(ctx, b, now)
	if err != nil || !canonicalID(p.Subject) {
		return zero, Invalid
	}
	fence := int64(-1)
	if change.PartyID != "" {
		if !canonicalID(change.PartyID) {
			return zero, Invalid
		}
		if l.Directory == nil {
			return zero, ErrPartyUnavailable
		}
		fence, err = l.Directory.VerifyPerson(ctx, change.PartyID)
		if err != nil {
			return zero, err
		}
	}
	return l.Store.CommitParty(ctx, a, b, p.Subject, change, fence)
}
func (l PartyLinks) Resolve(ctx context.Context, shopper string) (PartyRef, error) {
	var zero PartyRef
	if l.Store == nil || shopper == "" {
		return zero, Invalid
	}
	p, err := l.Store.ShopperSession(ctx, sha256.Sum256([]byte(shopper)), time.Now().Unix())
	if err != nil || !canonicalID(p.Subject) {
		return zero, Invalid
	}
	ref, err := l.Store.CurrentParty(ctx, p.Subject)
	if err != nil || ref.ID == "" {
		return ref, err
	}
	if l.Directory == nil {
		return zero, ErrPartyUnavailable
	}
	if _, err = l.Directory.VerifyPerson(ctx, ref.ID); err != nil {
		return zero, err
	}
	return ref, nil
}
