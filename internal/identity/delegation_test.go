package identity

import (
	"slices"
	"testing"
)

func TestDelegationRequiresLiveGrantAndProviderConsent(t *testing.T) {
	actor := "operator"
	for action, grant := range map[string]string{"create": "create", "activate": "activate", "role": "assign-role", "approve": "approve", "password": "reset-password", "profile": "profile", "suspend": "suspend"} {
		t.Run(action, func(t *testing.T) {
			key := "plugin.users." + grant
			a := StaffAction{Actor: actor, ID: "target", Action: action, RoleID: "low", NextRole: "low"}
			ctx := WithStaffPrincipal(t.Context(), StaffPrincipal{Actor: actor, Grants: []string{key}})
			held := EffectiveStaffGrants(ctx, actor, []string{key, "plugin.users.read"})
			if !slices.Equal(held, []string{key}) || !MayManage(held, a) || MayManage(EffectiveStaffGrants(ctx, actor, []string{"other"}), a) || MayManage(EffectiveStaffGrants(ctx, "other", []string{key}), a) || Covers(held, []string{key, "extra"}) {
				t.Fatal("grant ceiling violated")
			}
			for _, a.ID = range []string{"owner", actor} {
				if MayManage(held, a) {
					t.Fatal("protected target")
				}
			}
		})
	}
}
