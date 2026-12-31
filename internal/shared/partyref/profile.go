package partyref

import (
	"context"
	"errors"
	"slices"
)

const Shared = "party"
const Local = "local"

// Basics is the owner-only projection. Credentials, identifiers and private addresses are never joined.
type Basics struct {
	FirstName    string `json:"firstName,omitempty"`
	LastName     string `json:"lastName,omitempty"`
	CompanyName  string `json:"companyName,omitempty"`
	ContactEmail string `json:"contactEmail,omitempty"`
}
type Profile struct {
	Basics
	ID      string `json:"id"`
	Kind    string `json:"kind"`
	Name    string `json:"officialName"`
	Version int64  `json:"version"`
}
type Profiles interface {
	Profile(context.Context, string) (Profile, error)
}
type Resolver struct {
	Directory Directory
	Kinds     []string
}

func (r Resolver) Provider(ctx context.Context) string {
	if len(r.Kinds) > 0 && r.Directory != nil && r.Directory.Available(ctx) {
		return Shared
	}
	return Local
}

type Result struct {
	Profile
	Source   string `json:"source"`
	Degraded bool   `json:"degraded"`
}

// The caller derives linkedID from the authenticated shop, never from input.
func (r Resolver) Resolve(ctx context.Context, local Profiles, id, linkedID string) (Result, error) {
	base, err := local.Profile(ctx, id)
	if err != nil {
		return Result{}, err
	}
	if base.ID != id || !slices.Contains(r.Kinds, base.Kind) {
		return Result{}, Conflict
	}
	fallback := Result{base, Local, linkedID != ""}
	if linkedID == "" || r.Provider(ctx) == Local {
		return fallback, nil
	}
	shared, ok := r.Directory.(Profiles)
	if !ok {
		return fallback, nil
	}
	p, err := shared.Profile(ctx, linkedID)
	if errors.Is(err, Unavailable) {
		return fallback, nil
	}
	if err != nil {
		return Result{}, err
	}
	if p.ID != linkedID || p.Kind != base.Kind || p.Version < 1 || p.Name == "" {
		return Result{}, Conflict
	}
	return Result{p, Shared, false}, nil
}

// Providers is configured once per shop, never populated from request parameters.
type Providers struct {
	Default   Directory
	Overrides map[string]Directory
}

func (p Providers) For(module string) Directory {
	if v, ok := p.Overrides[module]; ok {
		return v
	}
	return p.Default
}
