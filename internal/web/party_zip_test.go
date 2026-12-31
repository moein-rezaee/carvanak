package web

import (
	"carvanak/internal/identity"
	"carvanak/internal/platform/bridge"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/shared/plugins"
	"encoding/json"
	"errors"
	"github.com/google/uuid"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestSignedPartyLifecycle(t *testing.T) {
	dir := os.Getenv("CARVANAK_TEST_ZIPS")
	if dir == "" {
		t.Skip("run packaging/check-cli.sh")
	}
	ctx := t.Context()
	check := func(err error) {
		t.Helper()
		if err != nil {
			t.Fatal(err)
		}
	}
	file := func(f string) []byte { raw, err := os.ReadFile(filepath.Join(dir, f)); check(err); return raw }
	old := registered
	t.Cleanup(func() { registered = old })
	_, _, err := ConfigureInstallation("identity", "", false)
	check(err)
	raw := file("party.zip")
	const root = "/api/v1/extensions/party/"
	const id = "12345678-1234-4234-8234-0123456789ab"
	const read = `{"id":"` + id + `"}`
	var foreignOwner, foreignShopper string
	for _, name := range []string{"مینا", "آوا"} {
		db, err := sqlite.OpenEnabled(filepath.Join(t.TempDir(), "shop.db"), Enabled)
		check(err)
		defer db.Close()
		owner, err := (identity.Service{Store: db}).SetupAndLogin(ctx, identity.Shop{Name: name, Lang: "fa", Unit: "IRT"}, "owner@example.org", "owner-password")
		check(err)
		_, err = db.ManagePlugins(ctx, true)
		check(err)
		e, err := LocalPlugins(db)
		check(err)
		defer e.Close()
		check(TrustPublisher(e, file("party.pub")))
		bad := append([]byte(nil), raw...)
		bad[0] ^= 1
		if _, err = e.InstallZIP(ctx, true, 0, bad[:len(bad)/2]); err == nil {
			t.Fatal("accepted invalid archive")
		}
		state, err := e.InstallZIP(ctx, true, 0, file("party-service.zip"))
		check(err)
		mux := http.NewServeMux()
		MountPlugins(mux, e, db)
		api := WithPlugins(mux, e)
		call := func(action, body string, status int, login bool) string {
			t.Helper()
			method := "POST"
			if action == "delete" {
				method = "DELETE"
			}
			if action == "update" {
				method = "PUT"
			}
			r := httptest.NewRequest(method, root+action, strings.NewReader(body))
			r.Header.Set("X-Carvanak", "1")
			r.Header.Set("Content-Type", "application/json")
			if login {
				r.AddCookie(&http.Cookie{Name: "carvanak", Value: owner})
			}
			w := httptest.NewRecorder()
			api.ServeHTTP(w, r)
			if w.Code != status {
				t.Fatalf("%s expected %d got %d %s", action, status, w.Code, w.Body.String())
			}
			return w.Body.String()
		}
		call("read", read, 401, false)
		call("read", read, 404, true)
		call("read", `{"id":"users"}`, 400, true)
		create := `{"id":"` + id + `","kind":"person","officialName":"` + name + `"}`
		call("create", create, 200, true)
		state, err = e.UpdateZIP(ctx, true, "party", state.Revision, raw)
		check(err)
		if got := call("read", `{"id":"`+id+`"}`, 200, true); !strings.Contains(got, name) {
			t.Fatal("lost party on panel update")
		}
		call("create", create, 200, true)
		call("create", strings.Replace(create, name, "دیگر", 1), 409, true)
		call("list", `{}`, 401, false)
		for _, invalid := range []string{`{"size":51}`, `{"page":0}`, `{"page":null}`, `{"sort":"phone"}`, `{"kind":"other"}`, `{"tenant":"other"}`, `{"direction":"up"}`, `null`} {
			call("list", invalid, 400, true)
		}
		if got := call("list", `{"page":1,"size":1,"search":"`+name+`","kind":"person"}`, 200, true); !strings.Contains(got, name) || !strings.Contains(got, `"total":1`) {
			t.Fatal(got)
		}
		extra := "12345678-1234-4234-8234-0123456789ac"
		extraBody := strings.Replace(strings.Replace(create, id, extra, 1), "person", "organization", 1)
		call("create", extraBody, 200, true)
		if got := call("list", `{"size":1,"page":2}`, 200, true); !strings.Contains(got, extra) || !strings.Contains(got, `"total":2`) {
			t.Fatal(got)
		}
		if got := call("list", `{"kind":"organization"}`, 200, true); !strings.Contains(got, extra) || strings.Contains(got, id) {
			t.Fatal(got)
		}
		if got := call("list", `{"sort":"id","direction":"desc","size":1}`, 200, true); !strings.Contains(got, extra) {
			t.Fatal(got)
		}
		del := `{"id":"` + extra + `","expectedVersion":1}`
		call("delete", strings.Replace(del, ":1}", ":2}", 1), 409, true)
		call("delete", del, 200, true)
		call("delete", del, 404, true)
		call("create", extraBody, 404, true)
		if got := call("list", `{}`, 200, true); strings.Contains(got, extra) || !strings.Contains(got, `"total":1`) {
			t.Fatal(got)
		}
		if _, err = e.InvokeStaff(ctx, []string{"plugin.party.read"}, "party", root+"list", "post", json.RawMessage(`{}`)); !errors.Is(err, plugins.ErrForbidden) {
			t.Fatal(err)
		}
		if _, err = e.InvokeStaff(ctx, []string{"plugin.party.list"}, "party", root+"list", "post", json.RawMessage(`{}`)); err != nil {
			t.Fatal(err)
		}
		shopper, err := identity.IssueVerified(ctx, db, "09121234567")
		check(err)
		links := bridge.ShopperLinks(db, e)
		change := identity.PartyChange{PartyID: id, RequestID: uuid.NewString()}
		for _, pair := range [][2]string{{foreignOwner, shopper}, {owner, foreignShopper}, {shopper, shopper}} {
			if _, err = links.Change(ctx, pair[0], pair[1], change); !errors.Is(err, identity.Invalid) {
				t.Fatal("cross-shop or customer-only link", err)
			}
		}
		foreignOwner, foreignShopper = owner, shopper
		first, err := links.Change(ctx, owner, shopper, change)
		check(err)
		if got := call("links", read, 200, true); !strings.Contains(got, `"count":1`) {
			t.Fatal(got)
		}
		call("delete", strings.Replace(del, extra, id, 1), 409, true)
		replay, err := links.Change(ctx, owner, shopper, change)
		check(err)
		if first != replay || first.Version != 1 || first.ID != id {
			t.Fatal(first, replay)
		}
		change.RequestID = uuid.NewString()
		if _, err = links.Change(ctx, owner, shopper, change); !errors.Is(err, identity.ErrLinkConflict) {
			t.Fatal("stale link")
		}
		other, err := identity.IssueVerified(ctx, db, "09121234567")
		check(err)
		if ref, err := links.Resolve(ctx, other); err != nil || ref.ID != "" {
			t.Fatal("shared contact transferred link")
		}
		edit := `{"id":"` + id + `","officialName":"` + name + ` جدید","expectedVersion":1}`
		if _, err = e.InvokeStaff(ctx, []string{"plugin.party.read"}, "party", root+"update", "put", json.RawMessage(edit)); !errors.Is(err, plugins.ErrForbidden) {
			t.Fatal(err)
		}
		edit = strings.TrimSuffix(edit, "}") + `,"profile":{"firstName":"Test","contactEmail":"private@example.org","nationalId":"1234567890"}}`
		if _, err = e.InvokeStaff(ctx, []string{"plugin.party.update"}, "party", root+"update", "put", json.RawMessage(edit)); !errors.Is(err, plugins.ErrInvalid) {
			t.Fatal("staff changed owner profile", err)
		}
		call("update", edit, 200, true)
		for action, body := range map[string]string{"list": "{}", "read": read} {
			view, err := e.InvokeStaff(ctx, []string{"plugin.party." + action}, "party", root+action, "post", json.RawMessage(body))
			check(err)
			if strings.Contains(string(view), "private") || strings.Contains(string(view), "1234567890") {
				t.Fatal("private fields leaked", action)
			}
		}
		if !strings.Contains(call("read", read, 200, true), "private@example.org") {
			t.Fatal("missing owner fields")
		}
		call("update", strings.Replace(edit, "جدید", "قدیمی", 1), 409, true)
		before := call("read", read, 200, true)
		if !strings.Contains(before, name+" جدید") {
			t.Fatal(before)
		}
		state, err = e.UpdateZIP(ctx, true, "party", state.Revision, file("party-next.zip"))
		check(err)
		if call("read", read, 200, true) != before {
			t.Fatal("update lost record")
		}
		changed := `{"id":"` + id + `","officialName":"` + name + ` تازه","expectedVersion":2}`
		call("update", changed, 200, true)
		after := call("read", read, 200, true)
		if !strings.Contains(after, "private@example.org") || !strings.Contains(after, "v2 "+name) {
			t.Fatal(after)
		}
		for _, a := range []string{"disable", "uninstall"} {
			state, err = e.Change(ctx, true, plugins.Command{ID: "party", Version: "1.0.0", Action: a, Revision: state.Revision})
			check(err)
			if _, err = links.Resolve(ctx, shopper); !errors.Is(err, identity.ErrPartyUnavailable) {
				t.Fatal("offline provider", err)
			}
			if _, err = e.Invoke(ctx, true, "party", root+"read", "post", json.RawMessage(read)); err == nil {
				t.Fatal(a)
			}
		}
		_, err = e.InstallZIP(ctx, true, state.Revision, raw)
		check(err)
		if ref, err := links.Resolve(ctx, shopper); err != nil || ref != first {
			t.Fatal("lost reference", err)
		}
		ref, err := links.Change(ctx, owner, shopper, identity.PartyChange{RequestID: uuid.NewString(), Expected: 1})
		check(err)
		if ref.ID != "" || ref.Version != 2 {
			t.Fatal("unlink", ref)
		}
		got, err := e.InvokeStaff(ctx, []string{"plugin.party.read"}, "party", root+"read", "post", json.RawMessage(read))
		check(err)
		if call("read", read, 200, true) != after || strings.Contains(string(got), "private@example.org") || !strings.Contains(string(got), "v2 "+name) {
			t.Fatalf("reinstall %s %s", after, got)
		}
	}
}
