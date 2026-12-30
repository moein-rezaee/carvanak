package web

import (
	"bytes"
	"carvanak/internal/identity"
	"carvanak/internal/platform/sqlite"
	"context"
	"crypto/sha256"
	"errors"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"testing"
)

type testStaffPolicy struct {
	actor string
	fail  bool
	calls int
}

func (p *testStaffPolicy) EffectiveGrants(_ context.Context, actor string, assigned []string) ([]string, error) {
	p.calls++
	if p.fail || actor != p.actor {
		return nil, errors.New("policy unavailable")
	}
	return nil, nil
}

func TestIAMShopIsolation(t *testing.T) {
	ctx := t.Context()
	check := func(err error) {
		t.Helper()
		if err != nil {
			t.Fatal(err)
		}
	}
	type shop struct {
		db           sqlite.DB
		handler      http.Handler
		owner, staff string
	}
	role := identity.Role{ID: "14d30d0e-02e6-42bb-8434-4d896c5d0422", Name: "operator", Scopes: []string{"discount.read"}}
	member := identity.Member{ID: "ab3765ed-5db4-4530-a55d-089185be9536", Email: "operator@example.org", Role: role.ID, Active: true}
	const password = "initial-password"
	enabled := func(id string) bool { return id == "discount" }
	open := func(name string) shop {
		db, err := sqlite.Open(filepath.Join(t.TempDir(), name+".db"))
		check(err)
		t.Cleanup(func() { db.Close() })
		svc := identity.Service{Store: db}
		owner, err := svc.SetupAndLogin(ctx, identity.Shop{Name: name, Lang: "fa", Unit: "IRT"}, "owner@example.org", "owner-password")
		check(err)
		check(identity.ManageRole(ctx, db, role, false, enabled))
		check(identity.ManageMember(ctx, db, member, password))
		staff, err := svc.Login(ctx, member.Email, password)
		check(err)
		return shop{db, TeamAccess(http.NewServeMux(), db, db), owner, staff}
	}
	a, b := open("first"), open("second")
	expect := func(s shop, token, path string, want int) {
		t.Helper()
		r := httptest.NewRequest("GET", path, nil)
		r.AddCookie(&http.Cookie{Name: "carvanak", Value: token})
		w := httptest.NewRecorder()
		s.handler.ServeHTTP(w, r)
		if w.Code != want {
			t.Fatalf("%s got %d want %d", path, w.Code, want)
		}
	}
	const me = "/admin/api/me"
	const team = "/admin/api/team"
	for _, pair := range [][2]shop{{a, b}, {b, a}} {
		home, other := pair[0], pair[1]
		expect(home, home.owner, team, 200)
		expect(home, home.staff, me, 200)
		expect(home, other.owner, team, 401)
		expect(home, other.staff, me, 401)
		expect(home, home.staff, team, 401)
	}
	// Both databases deliberately have the same member ID. Swapping the
	// decision provider for one installation must not affect the other.
	bind := func(site shop, policy identity.StaffPolicy) shop {
		mux := http.NewServeMux()
		mux.HandleFunc("GET /v1/api/Coupons", func(w http.ResponseWriter, r *http.Request) {
			if !staffAuthorized(r) {
				w.WriteHeader(401)
				return
			}
			w.WriteHeader(204)
		})
		site.handler = LocalPanelAuth(site.db, identity.Service{Store: site.db}).TeamAccessWith(mux, site.db, policy)
		return site
	}
	const coupons = "/v1/api/Coupons"
	local := bind(b, identity.LocalPolicy{})
	policy := &testStaffPolicy{actor: member.ID}
	limited := bind(a, policy)
	expect(local, b.staff, coupons, 204)
	expect(limited, b.staff, coupons, 401)
	expect(limited, a.owner, team, 200)
	if policy.calls != 0 {
		t.Fatal("foreign or owner session passed to staff policy")
	}
	expect(limited, a.staff, coupons, 403)
	expect(limited, a.staff, me, 200)
	expect(limited, a.staff, team, 401)
	expect(limited, a.staff, "/admin/docs/discount", 403)
	policy.fail = true
	expect(limited, a.staff, coupons, 503)
	expect(local, b.staff, coupons, 204)
	expect(bind(a, identity.LocalPolicy{}), a.staff, coupons, 204)
	d := a.db
	login := func(pass string) string {
		t.Helper()
		token, err := identity.StaffLogin(ctx, d, member.Email, pass)
		check(err)
		return token
	}
	_, before, err := d.StaffCredential(ctx, member.Email)
	check(err)
	next := identity.Role{ID: "3d44806f-a7df-45e8-b863-4483b2988c6f", Name: "editor", Scopes: []string{"discount.write"}}
	check(identity.ManageRole(ctx, d, next, false, enabled))
	member.Role = next.ID
	check(identity.ChangeMembership(ctx, d, member))
	expect(a, a.staff, me, 401)
	_, after, err := d.StaffCredential(ctx, member.Email)
	check(err)
	if !bytes.Equal(before.Hash, after.Hash) || !bytes.Equal(before.Salt, after.Salt) {
		t.Fatal("role change modified credentials")
	}
	active := login(password)
	const updated = "changed-password"
	check(identity.ChangeStaffPassword(ctx, d, member.ID, updated))
	expect(a, active, me, 401)
	if _, err := identity.StaffLogin(ctx, d, member.Email, password); err == nil {
		t.Fatal("old password accepted")
	}
	dir, err := d.TeamDirectory(ctx)
	check(err)
	member.Status = identity.MemberActive
	if len(dir.Members) != 1 || dir.Members[0] != member {
		t.Fatal("password change modified membership")
	}
	active = login(updated)
	check(d.Revoke(ctx, sha256.Sum256([]byte(active))))
	expect(a, active, me, 401)
	active = login(updated)
	_, err = d.ExecContext(ctx, "UPDATE identity_staff_sessions SET expires=unixepoch()")
	check(err)
	expect(a, active, me, 401)
	active = login(updated)
	member.Active = false
	check(identity.ChangeMembership(ctx, d, member))
	if _, err := identity.StaffLogin(ctx, d, member.Email, updated); err == nil {
		t.Fatal("suspended member authenticated")
	}
	member.Active = true
	check(identity.ChangeMembership(ctx, d, member))
	expect(a, active, me, 401)
	expect(a, login(updated), me, 200)
	expect(b, b.staff, me, 200)
	expect(b, b.owner, team, 200)
	expect(a, a.owner, team, 200)
}
