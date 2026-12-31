package main

import (
	"bytes"
	"carvanak/internal/identity"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/shared/partyref"
	"carvanak/internal/shared/plugins"
	"carvanak/internal/web"
	"encoding/json"
	"github.com/google/uuid"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestReconcileCLI(t *testing.T) {
	dir := os.Getenv("CARVANAK_TEST_ZIPS")
	if dir == "" {
		t.Skip("run packaging/check-cli.sh")
	}
	ctx := t.Context()
	must := func(err error) {
		t.Helper()
		if err != nil {
			t.Fatal(err)
		}
	}
	read := func(name string) []byte { b, err := os.ReadFile(filepath.Join(dir, name)); must(err); return b }
	_, _, err := web.ConfigureInstallation("identity", "", false)
	must(err)
	t.Cleanup(func() { web.ConfigureInstallation("all", "", false) })
	var foreign string
	for _, shop := range []string{"الف", "ب"} {
		db, err := sqlite.OpenEnabled(filepath.Join(t.TempDir(), "shop.db"), web.Enabled)
		must(err)
		defer db.Close()
		owner, err := (identity.Service{Store: db}).SetupAndLogin(ctx, identity.Shop{Name: shop, Lang: "fa", Unit: "IRT"}, "owner@example.org", "owner-password")
		must(err)
		_, err = db.ManagePlugins(ctx, true)
		must(err)
		e, err := web.LocalPlugins(db)
		must(err)
		defer e.Close()
		must(web.TrustPublisher(e, read("party.pub")))
		var state plugins.Listing
		for _, id := range []string{"users", "customer", "party"} {
			state, err = e.InstallZIP(ctx, true, state.Revision, read(id+".zip"))
			must(err)
		}
		mux := http.NewServeMux()
		web.MountPlugins(mux, e, db)
		api := web.WithPlugins(web.WithCustomerAPI(web.WithIntegrationDocs(mux, db, web.Scalar{}), web.ManagedCustomers{Store: db}, db, db, identity.LocalPolicy{}, web.LocalCustomer(db)), e)
		server := httptest.NewServer(api)
		defer server.Close()
		port := strings.TrimPrefix(server.URL, "http://127.0.0.1:")
		cli := func(module string, cmd any, want string, options ...string) []byte {
			t.Helper()
			var output bytes.Buffer
			action := "preview"
			if cmd != nil {
				action = "apply"
			}
			raw, err := json.Marshal(cmd)
			must(err)
			err = reconcile(ctx, append([]string{"refs", action, port, module}, options...), bytes.NewReader(raw), &output)
			if want == "" {
				must(err)
			} else if err == nil || !strings.Contains(err.Error(), want) {
				t.Fatalf("expected %s got %v %s", want, err, output.String())
			}
			return output.Bytes()
		}
		if foreign != "" {
			t.Setenv("CARVANAK_OWNER_SESSION", foreign)
			cli("users", nil, "401")
		}
		t.Setenv("CARVANAK_OWNER_SESSION", owner)
		foreign = owner
		for _, mode := range []string{"", "?reference=dark", "?reference=light"} {
			req := httptest.NewRequest("GET", "/admin/docs/party/openapi.json"+mode, nil)
			req.AddCookie(&http.Cookie{Name: "carvanak", Value: owner})
			rec := httptest.NewRecorder()
			api.ServeHTTP(rec, req)
			if rec.Code != 200 {
				t.Fatal(mode, rec.Code)
			}
			var doc struct {
				Paths map[string]map[string]struct {
					Security    []map[string][]string
					Responses   map[string]json.RawMessage
					RequestBody json.RawMessage
				}
			}
			must(json.Unmarshal(rec.Body.Bytes(), &doc))
			for _, consumer := range []string{"users", "customer"} {
				op := doc.Paths["/api/v1/plugins/references/"+consumer+"/reconcile"]["post"]
				if (mode == "" && (len(op.Security) != 1 || op.Security[0]["Session"] == nil)) || !bytes.Contains(op.RequestBody, []byte(`"compare"`)) || !bytes.Contains(op.Responses["200"], []byte("localName")) || !bytes.Contains(op.Responses["409"], []byte("example")) {
					t.Fatal(mode, consumer, "incomplete Scalar contract")
				}
			}
		}
		cli("users", nil, "invalid preview", "--status", "wrong")
		cli("users", nil, "400", "--party", "bad")

		toggle := func(action string) {
			t.Helper()
			state, err = e.Change(ctx, true, plugins.Command{ID: "party", Version: "1.0.0", Revision: state.Revision, Action: action})
			must(err)
		}
		toggle("disable")
		cli("users", nil, "503")
		cli("customer", nil, "503")
		role := identity.Role{ID: uuid.NewString(), Name: "اپراتور", Scopes: []string{}}
		must(db.SaveRole(ctx, role, false, nil))
		must(identity.AddPanelMember(ctx, db, identity.NewPanelMember{FirstName: "نام", LastName: "محلی", Phone: "09121234567", Email: "local@example.org", Password: "local-account-test", Confirmation: "local-account-test", NextRole: role.ID}))
		req := httptest.NewRequest("POST", "/v1/api/RealCustomer", strings.NewReader(`{"firstName":"سارا","phoneNumber":"09121234567"}`))
		req.Header.Set("X-Carvanak", "1")
		req.Header.Set("Content-Type", "application/json")
		req.AddCookie(&http.Cookie{Name: "carvanak", Value: owner})
		w := httptest.NewRecorder()
		api.ServeHTTP(w, req)
		if w.Code != 201 {
			t.Fatal(w.Code, w.Body.String())
		}
		toggle("enable")
		preview := func(module, status string) partyref.Review {
			t.Helper()
			var p partyref.Page
			must(json.Unmarshal(cli(module, nil, ""), &p))
			if len(p.Items) != 1 || p.Items[0].Status != status || p.Revision != state.Revision {
				t.Fatalf("%s expected %s, got %+v", module, status, p)
			}
			return p.Items[0]
		}
		decision := func(item partyref.Review, action string) partyref.Decision {
			return partyref.Decision{ID: item.ID, Generation: item.Generation, Revision: state.Revision, Action: action, Request: uuid.NewString()}
		}
		create := decision(preview("users", "unlinked"), "create")
		_, err = db.Exec("CREATE TRIGGER reject_decision BEFORE INSERT ON party_decisions BEGIN SELECT RAISE(ABORT,'rollback'); END")
		must(err)
		cli("users", create, "409")
		preview("users", "unlinked")
		var count int
		must(db.QueryRow("SELECT count(*) FROM core_plugin_data WHERE package_id LIKE 'party:%'").Scan(&count))
		if count != 0 {
			t.Fatal("orphan after rollback")
		}
		_, err = db.Exec("DROP TRIGGER reject_decision")
		must(err)
		first := cli("users", create, "")
		if !bytes.Equal(first, cli("users", create, "")) {
			t.Fatal("retry changed result")
		}
		user := preview("users", "linked")
		c := preview("customer", "unlinked")
		link := decision(c, "link")
		link.Party = user.Party
		link.Version = user.Shared
		bad := link
		bad.Version++
		cli("customer", bad, "409")
		cli("customer", link, "")
		customer := preview("customer", "linked")
		if customer.Party != user.Party {
			t.Fatal("wrong link")
		}
		var result partyref.Page
		must(json.Unmarshal(cli("customer", nil, "", "--party", user.Party, "--kind", "person", "--status", "linked", "--compare"), &result))
		if len(result.Items) != 1 || result.Items[0].ID != customer.ID || result.Items[0].Comparison == nil || result.Items[0].Comparison.Local != "سارا" || customer.Comparison != nil {
			t.Fatal("incorrect reverse lookup or leaked comparison")
		}
		must(json.Unmarshal(cli("customer", nil, "", "--party", uuid.NewString()), &result))
		if len(result.Items) != 0 {
			t.Fatal("wrong party filter")
		}
		undo := decision(customer, "undo")
		undo.Undo = link.Request
		cli("customer", undo, "")
		c = preview("customer", "unlinked")
		cli("customer", decision(c, "keep"), "")
		preview("customer", "local")
		toggle("disable")
		must(db.SaveStaffCard(ctx, user.ID, identity.StaffCard{Name: "نام کاری تازه", Phone: "09121234567"}))
		toggle("enable")
		stale := decision(preview("users", "linked"), "keep")
		_, err = e.Invoke(ctx, true, "party", "/api/v1/extensions/party/update", "put", json.RawMessage(`{"id":"`+user.Party+`","officialName":"نام رسمی تازه","expectedVersion":1}`))
		must(err)
		cli("users", stale, "409")
		stale.Action = "unknown"
		cli("users", stale, "400")
		cli("users", create, "409")
		cli("accessmanager", nil, "404")
		conflict := preview("users", "conflict")
		must(json.Unmarshal(cli("users", nil, "", "--status", "conflict", "--id", user.ID, "--compare"), &result))
		if len(result.Items) != 1 || result.Items[0].Comparison == nil {
			t.Fatal("missing comparison")
		}
		diff := result.Items[0].Comparison
		if diff.Official != "نام رسمی تازه" || diff.Local != "نام کاری تازه" || !diff.LocalChanged || !diff.SharedChanged {
			t.Fatal("wrong comparison")
		}
		keep := decision(conflict, "keep")
		cli("users", keep, "")
		undo = decision(preview("users", "linked"), "undo")
		undo.Undo = keep.Request
		cli("users", undo, "")
		preview("users", "conflict")
		wrong := decision(preview("users", "conflict"), "undo")
		wrong.Undo = keep.Request
		cli("users", wrong, "409")
		detach := decision(preview("users", "conflict"), "detach")
		cli("users", detach, "")
		back := decision(preview("users", "local"), "undo")
		back.Undo = detach.Request
		cli("users", back, "")
		preview("users", "conflict")
		card, err := db.StaffCard(ctx, user.ID)
		must(err)
		if card.Name != "نام کاری تازه" || card.Phone != "09121234567" {
			t.Fatal("local data changed")
		}
		data, _, err := db.PluginDocument(ctx, "party:"+user.Party)
		must(err)
		if !bytes.Contains(data, []byte("نام رسمی تازه")) {
			t.Fatal("official name overwritten")
		}
	}
}
