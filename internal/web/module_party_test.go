package web

import (
	"carvanak/internal/identity"
	"carvanak/internal/platform/partyprovider"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/shared/partyref"
	"carvanak/internal/shared/plugins"
	"context"
	"encoding/json"
	"github.com/google/uuid"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

type testDirectory struct{ id string }

func (testDirectory) Available(context.Context) bool { return true }
func (d testDirectory) Kind(_ context.Context, id string) (string, error) {
	if id != d.id {
		return "", partyref.Missing
	}
	return "person", nil
}

func TestSignedPartyReferences(t *testing.T) {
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
	const path = referenceRoot + "customer"
	var otherOwner, otherID string
	party := uuid.NewString()
	var previous *plugins.Engine
	for _, shop := range []string{"الف", "ب"} {
		db, err := sqlite.OpenEnabled(filepath.Join(t.TempDir(), "site.db"), Enabled)
		check(err)
		defer db.Close()
		owner, err := (identity.Service{Store: db}).SetupAndLogin(ctx, identity.Shop{Name: shop, Lang: "fa", Unit: "IRT"}, "owner@example.org", "owner-password")
		check(err)
		_, err = db.ManagePlugins(ctx, true)
		check(err)
		e, err := LocalPlugins(db)
		check(err)
		defer e.Close()
		check(TrustPublisher(e, file("party.pub")))
		state, err := e.InstallZIP(ctx, true, 0, file("customer.zip"))
		check(err)
		mux := http.NewServeMux()
		MountPlugins(mux, e, db)
		api := WithPlugins(WithCustomerAPI(mux, ManagedCustomers{Store: db}, db, db, identity.LocalPolicy{}, LocalCustomer(db)), e)
		call := func(actor, verb, url, body string, status int) string {
			t.Helper()
			r := httptest.NewRequest(verb, url, strings.NewReader(body))
			r.AddCookie(&http.Cookie{Name: "carvanak", Value: actor})
			r.Header.Set("X-Carvanak", "1")
			r.Header.Set("Content-Type", "application/json")
			w := httptest.NewRecorder()
			api.ServeHTTP(w, r)
			if w.Code != status {
				t.Fatalf("%s %s got %d want %d %s", verb, url, w.Code, status, w.Body.String())
			}
			return w.Body.String()
		}
		var record struct{ ID string }
		check(json.Unmarshal([]byte(call(owner, "POST", "/v1/api/RealCustomer", `{"firstName":"سارا","phoneNumber":"09121234567"}`, 201)), &record))
		change := `{"id":"` + record.ID + `","partyId":"` + party + `","requestId":"` + uuid.NewString() + `","expectedVersion":0}`
		lookup := `{"ids":["` + record.ID + `"]}`
		profile := strings.Replace(lookup, "{", `{"profile":true,`, 1)
		verify := func(source, name string, degraded bool) {
			t.Helper()
			var reply struct{ Profile partyref.Result }
			check(json.Unmarshal([]byte(call(owner, "POST", path, profile, 200)), &reply))
			if reply.Profile.Source != source || reply.Profile.Name != name || reply.Profile.Degraded != degraded {
				t.Fatalf("profile mismatch: %+v", reply)
			}
		}
		verify("local", "سارا", false)
		call(owner, "PUT", path, change, 503)
		state, err = e.InstallZIP(ctx, true, state.Revision, file("party.zip"))
		check(err)
		call(owner, "PUT", path, change, 404)
		call(owner, "POST", "/api/v1/extensions/party/create", `{"id":"`+party+`","kind":"person","officialName":"`+shop+`"}`, 200)
		if otherOwner != "" {
			call(otherOwner, "POST", path, lookup, 401)
			call(owner, "PUT", path, strings.Replace(change, record.ID, otherID, 1), 409)
			if strings.Contains(call(owner, "POST", path, strings.Replace(lookup, record.ID, otherID, 1), 200), party) {
				t.Fatal("cross-shop reference")
			}
		}
		verify("local", "سارا", false)
		call(owner, "PUT", path, change, 200)
		verify("party", shop, false)
		forced := http.NewServeMux()
		MountPluginsWithProviders(forced, e, db, partyref.Providers{Default: testDirectory{party}, Overrides: map[string]partyref.Directory{"customer": nil}})
		normal := api
		if previous != nil {
			wrong := http.NewServeMux()
			MountPluginsWithDirectory(wrong, e, db, partyprovider.Local{Engine: previous})
			api = WithPlugins(wrong, e)
			call(owner, "POST", path, profile, 503)
		}
		previous = e
		api = WithPlugins(forced, e)
		verify("local", "سارا", true)
		api = normal
		verify("party", shop, false)
		if otherID != "" {
			call(owner, "POST", path, strings.Replace(profile, record.ID, otherID, 1), 404)
		}
		call(owner, "DELETE", "/api/v1/extensions/party/delete", `{"id":"`+party+`","expectedVersion":1}`, 409)
		state, err = e.Change(ctx, true, plugins.Command{ID: "party", Version: "1.0.0", Action: "disable", Revision: state.Revision})
		check(err)
		verify("local", "سارا", true)
		got := call(owner, "POST", path, lookup, 200)
		if !strings.Contains(got, party) || !strings.Contains(got, `"available":false`) {
			t.Fatal(got)
		}
		call(owner, "PUT", path, `{"id":"`+record.ID+`","partyId":"","requestId":"`+uuid.NewString()+`","expectedVersion":1}`, 200)
		// Switch only the directory while the local package remains disabled.
		alternate := http.NewServeMux()
		MountPluginsWithDirectory(alternate, e, db, testDirectory{party})
		api = WithPlugins(alternate, e)
		next := strings.Replace(strings.Replace(change, `"expectedVersion":0`, `"expectedVersion":2`, 1), party, uuid.NewString(), 1)
		call(owner, "PUT", path, next, 404)
		next = `{"id":"` + record.ID + `","partyId":"` + party + `","requestId":"` + uuid.NewString() + `","expectedVersion":2}`
		call(owner, "PUT", path, next, 200)
		if !strings.Contains(call(owner, "POST", path, lookup, 200), `"version":3`) {
			t.Fatal("replacement directory did not persist")
		}
		call(owner, "POST", referenceRoot+"accessmanager", lookup, 404)
		otherOwner, otherID = owner, record.ID
	}
}
