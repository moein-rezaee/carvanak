package partyref

import (
	"context"
	"errors"
)

type Ref struct {
	ID      string `json:"id"`
	Party   string `json:"partyId"`
	Version int64  `json:"version"`
}
type Change struct {
	ID       string  `json:"id"`
	Party    *string `json:"partyId"`
	Expected *int64  `json:"expectedVersion"`
	Request  string  `json:"requestId"`
}

var Conflict = errors.New("party reference conflict")

type Store interface {
	References(context.Context, []string) ([]Ref, error)
	ChangeReference(context.Context, [32]byte, Change, string, int64) (Ref, error)
}

// Directory is scoped to the authenticated shop by the composition root.
type Directory interface {
	Available(context.Context) bool
	Kind(context.Context, string) (string, error)
}

var Missing = errors.New("party missing")
var Unavailable = errors.New("party unavailable")

// Consumers return an adapter bound to one namespace. Unknown consumers fail closed.
type Consumers interface {
	ReferenceStore(string) (Store, bool)
}
type Records interface {
	Profiles
	Kinds(context.Context, []string) (map[string]string, error)
}
