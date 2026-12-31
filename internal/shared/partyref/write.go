package partyref

import (
	"context"
	"encoding/json"
	"errors"
)

type Write struct {
	Module, Request, Fingerprint, Party, Kind string
	Owner                                     [32]byte
	Revision                                  int64
	Document                                  json.RawMessage
}
type Receipts interface {
	CreationReceipt(context.Context, Write) (string, error)
}
type writeKey struct{}

func WithWrite(ctx context.Context, w Write) context.Context {
	return context.WithValue(ctx, writeKey{}, w)
}
func Pending(ctx context.Context) (Write, bool) { w, ok := ctx.Value(writeKey{}).(Write); return w, ok }

var InvalidCreation = errors.New("invalid party creation")

// Creator stages a profile without committing it outside the consumer transaction.
type Creator interface {
	Prepare(context.Context, Write, string, string) (Write, error)
}
