package identity

import (
	"context"
	"crypto/sha256"
	"errors"
	"slices"
	"strings"
)

// Bind both ports to one installation at composition time. An actor ID is
// local to that installation. Policy providers receive no cookie or digest.
type StaffPolicy interface {
	EffectiveGrants(ctx context.Context, actor string, assigned []string) ([]string, error)
}

// LocalPolicy accepts the current role snapshot. The IAM ceiling below also
// applies to replacement providers, including when a module is disabled.
type LocalPolicy struct{}

func (LocalPolicy) EffectiveGrants(_ context.Context, _ string, assigned []string) ([]string, error) {
	return assigned, nil
}

type StaffAccessService struct {
	Membership StaffSessions
	Policy     StaffPolicy
}

type StaffPrincipal struct {
	Actor  string
	Grants []string
}

var errInvalidAccess = errors.New("invalid staff access provider result")

// Resolve reads session validity, membership and role atomically on every
// request. Only an absent staff session can continue to owner verification.
func (s StaffAccessService) Resolve(ctx context.Context, token string, enabled func(string) bool) (*StaffPrincipal, error) {
	return s.ResolveWithPermissions(ctx, token, enabled, nil)
}
func (s StaffAccessService) ResolveWithPermissions(ctx context.Context, token string, enabled func(string) bool, permissions map[string]bool) (*StaffPrincipal, error) {
	if s.Membership == nil || s.Policy == nil || token == "" || enabled == nil {
		return nil, errInvalidAccess
	}
	actor, assigned, err := s.Membership.StaffAccess(ctx, sha256.Sum256([]byte(token)))
	if err != nil {
		return nil, err
	}
	if assigned == nil {
		return nil, nil
	}
	if strings.TrimSpace(actor) == "" || actor == "owner" {
		return nil, errInvalidAccess
	}
	effective, err := s.Policy.EffectiveGrants(ctx, actor, slices.Clone(assigned))
	if err != nil {
		return nil, err
	}
	if err = ctx.Err(); err != nil {
		return nil, err
	}
	// A nil decision means no permissions, never a transition to owner.
	p := &StaffPrincipal{Actor: actor, Grants: []string{}}
	for _, grant := range effective {
		if strings.HasPrefix(grant, "plugin.") && strings.Count(grant, ".") == 2 {
			if permissions[grant] {
				if !slices.Contains(assigned, grant) {
					return nil, errInvalidAccess
				}
				p.Grants = append(p.Grants, grant)
			}
			continue
		}
		id, op, _ := strings.Cut(grant, ".")
		if !Delegable(id) || !enabled(id) || (op != "read" && op != "write") {
			continue
		}
		if !Allows(assigned, id, op == "write") {
			return nil, errInvalidAccess
		}
		p.Grants = append(p.Grants, grant)
	}
	return p, nil
}
