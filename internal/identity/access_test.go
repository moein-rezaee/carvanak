package identity

import (
	"context"
	"crypto/sha256"
	"errors"
	"slices"
	"testing"
)

type membershipStub struct {
	actor  string
	scopes []string
	err    error
}

func (m membershipStub) StaffAccess(_ context.Context, key [32]byte) (string, []string, error) {
	if key != sha256.Sum256([]byte("session")) {
		return "", nil, nil
	}
	return m.actor, m.scopes, m.err
}

type policyFunc func(context.Context, string, []string) ([]string, error)

func (f policyFunc) EffectiveGrants(ctx context.Context, id string, g []string) ([]string, error) {
	return f(ctx, id, g)
}

func TestStaffProviderBoundary(t *testing.T) {
	enabled := func(id string) bool { return id == "discount" || id == "users" }
	member := membershipStub{"staff", []string{"discount.read", "users.write", "catalog.write"}, nil}
	s := StaffAccessService{member, LocalPolicy{}}
	check := func(want []string, fail bool) {
		t.Helper()
		p, e := s.Resolve(t.Context(), "session", enabled)
		if fail {
			if e == nil || p != nil {
				t.Fatalf("expected closed failure: %v %v", p, e)
			}
			return
		}
		if e != nil || p == nil || p.Actor != "staff" || p.Grants == nil || !slices.Equal(p.Grants, want) {
			t.Fatalf("unexpected principal %v %v", p, e)
		}
	}
	check([]string{"discount.read"}, false)
	s.Policy = policyFunc(func(_ context.Context, _ string, g []string) ([]string, error) {
		g[0] = "discount.write"
		return g, nil
	})
	check(nil, true)
	if member.scopes[0] != "discount.read" {
		t.Fatal("provider changed membership")
	}
	s.Policy = policyFunc(func(context.Context, string, []string) ([]string, error) { return nil, nil })
	check(nil, false)
	s.Policy = nil
	check(nil, true)
	s.Policy = LocalPolicy{}
	for _, bad := range []membershipStub{{"owner", []string{}, nil}, {"", []string{}, nil}, {"staff", nil, errors.New("offline")}} {
		s.Membership = bad
		check(nil, true)
	}
	s.Membership = member
	if p, e := s.Resolve(t.Context(), "foreign", enabled); p != nil || e != nil {
		t.Fatal("foreign session accepted")
	}
}

func TestPluginPolicyCeiling(t *testing.T) {
	const read = "plugin.inventory.read"
	const approve = "plugin.inventory.approve"
	member := membershipStub{"staff", []string{read}, nil}
	access := StaffAccessService{member, LocalPolicy{}}
	enabled := func(string) bool { return true }
	p, err := access.ResolveWithPermissions(t.Context(), "session", enabled, nil)
	if err != nil || p == nil || p.Grants == nil || len(p.Grants) != 0 {
		t.Fatal("disabled grant escaped")
	}
	access.Policy = policyFunc(func(context.Context, string, []string) ([]string, error) { return []string{approve}, nil })
	if p, err = access.ResolveWithPermissions(t.Context(), "session", enabled, map[string]bool{read: true, approve: true}); err == nil || p != nil {
		t.Fatal("provider exceeded local role")
	}
}
