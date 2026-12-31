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
	References(context.Context, string, []string) ([]Ref, error)
	ChangeReference(context.Context, [32]byte, string, Change, string, int64) (Ref, error)
}
