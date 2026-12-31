package partyref

import (
	"context"
	"encoding/json"
	"errors"
)

// Seed carries only explicitly shared creation data. Never forward a consumer request.
type Seed struct {
	FirstName      string `json:"firstName,omitempty"`
	LastName       string `json:"lastName,omitempty"`
	BirthDate      string `json:"birthDate,omitempty"`
	NationalID     string `json:"nationalId,omitempty"`
	CompanyName    string `json:"companyName,omitempty"`
	EconomicCode   string `json:"economicCode,omitempty"`
	OrganizationID string `json:"organizationId,omitempty"`
	Registration   string `json:"registrationNumber,omitempty"`
	Incorporated   string `json:"incorporationDate,omitempty"`
	Email          string `json:"contactEmail,omitempty"`
}
type Write struct {
	Seed                                      Seed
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
