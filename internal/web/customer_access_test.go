package web

import (
	"carvanak/internal/customer"
	"carvanak/internal/identity"
	"carvanak/internal/platform/sqlite"
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestCustomerHeadlessIsolation(t *testing.T) {
	ctx := t.Context()
	type shop struct {
		db                   sqlite.DB
		api                  http.Handler
		owner, staff, bearer string
	}
	const list = "plugin.customer.customer-getpaged"
	const add = "plugin.customer.realcustomer-create"
	const roleID = "d4f1b1b8-da48-4c79-88ba-4d798b0d07be"
	check := func(err error) {
		t.Helper()
		if err != nil {
			t.Fatal(err)
		}
	}
	assign := func(db sqlite.DB, key string) {
		r := httptest.NewRequest("GET", "/", nil)
		check(identity.ManageRoleWithPermissions(ctx, db, identity.Role{ID: roleID, Name: "operator", Scopes: []string{key}}, false, Enabled, activePermissions(r)))
	}
	open := func(name, key string) shop {
		db := customerDB(t)
		auth := identity.Service{Store: db}
		owner, e := auth.SetupAndLogin(ctx, identity.Shop{Name: name, Lang: "fa", Unit: "IRT"}, "owner@example.org", "owner-password")
		check(e)
		assign(db, key)
		member := identity.Member{ID: "ab3765ed-5db4-4530-a55d-089185be9536", Email: "operator@example.org", Role: roleID, Active: true}
		check(identity.ManageMember(ctx, db, member, "operator-password"))
		session, e := auth.Login(ctx, member.Email, "operator-password")
		check(e)
		bearer, e := identity.IssueVerified(ctx, db, "09121234567")
		check(e)
		mux := http.NewServeMux()
		mux.Handle("/", WithIntegrationDocs(http.NotFoundHandler(), db, Scalar{}))
		api := http.NewServeMux()
		api.Handle("/admin/docs/", TeamAccess(mux, db, db))
		api.Handle("/", CustomerAPI(customer.Service{Store: db}, db, db, identity.LocalPolicy{}, LocalCustomer(db)))
		return shop{db, api, owner, session, bearer}
	}
	a, b := open("first", list), open("second", add)
	call := func(s shop, cookie, bearer, method, path, body string, want int) string {
		t.Helper()
		r := httptest.NewRequest(method, path, strings.NewReader(body))
		r.Header.Set("Content-Type", "application/json")
		r.Header.Set("X-Carvanak", "1")
		if cookie != "" {
			r.AddCookie(&http.Cookie{Name: "carvanak", Value: cookie})
		}
		if bearer != "" {
			r.Header.Set("Authorization", "Bearer "+bearer)
		}
		w := httptest.NewRecorder()
		s.api.ServeHTTP(w, r)
		if w.Code != want {
			t.Fatalf("%s %s got %d want %d %.150s", method, path, w.Code, want, w.Body.String())
		}
		return w.Body.String()
	}
	const page = "/v1/api/Customer/Paged"
	const create = "/v1/api/RealCustomer"
	const body = `{"firstName":"سارا","phoneNumber":"09121234567"}`
	const me = "/v1/api/Me/Customer"
	const spec = "/admin/docs/customer/openapi.json"
	call(a, a.owner, "", "GET", "/admin", "", 404)
	call(a, a.staff, "", "GET", page, "", 200)
	call(a, a.staff, "", "POST", create, body, 403)
	call(b, b.staff, "", "GET", page, "", 403)
	call(b, b.staff, "", "POST", create, body, 201)
	call(b, a.staff, "", "GET", page, "", 401)
	call(b, a.owner, "", "GET", page, "", 401)
	call(b, b.owner, a.bearer, "GET", me, "", 401)
	call(b, "", b.bearer, "GET", me, "", 404)
	call(a, "", a.bearer, "GET", me, "", 404)
	call(b, "", b.bearer, "GET", page, "", 403)
	call(b, b.owner, "", "GET", me, "", 403)
	call(a, a.owner, "", "POST", create, `{"firstName":"سارا","FirstName":"رضا"}`, 400)
	if strings.Contains(call(a, a.owner, "", "GET", page, "", 200), "سارا") || !strings.Contains(call(b, b.owner, "", "GET", page, "", 200), "سارا") {
		t.Fatal("cross-shop customer data")
	}
	for _, mode := range []string{"light", "dark"} {
		for _, s := range []shop{a, b} {
			doc := call(s, s.staff, "", "GET", spec+"?reference="+mode, "", 200)
			var view struct {
				Paths map[string]map[string]any
				Tags  []struct{ Name string }
			}
			check(json.Unmarshal([]byte(doc), &view))
			if strings.Contains(doc, `"contacts":`) {
				t.Fatal("owner-only contact set in staff documentation")
			}
			ownerSpec := call(s, s.owner, "", "GET", spec+"?reference="+mode, "", 200)
			if !strings.Contains(ownerSpec, `"contacts":`) || !strings.Contains(ownerSpec, `"status":409`) {
				t.Fatal("missing owner contact or conflict schema")
			}
			if len(view.Paths) != 1 || (view.Paths[page] != nil) != (s.staff == a.staff) || (view.Paths[create] != nil) != (s.staff == b.staff) {
				t.Fatal("Scalar leaked another grant")
			}
			group := "Customers"
			if s.staff == b.staff {
				group = "Individuals"
			}
			if len(view.Tags) != 1 || view.Tags[0].Name != group {
				t.Fatalf("unexpected staff groups %+v", view.Tags)
			}
			if !strings.Contains(doc, "messageFa") || !strings.Contains(doc, "اجازهٔ انجام") {
				t.Fatal("missing translated problem")
			}
		}
	}
	assign(a.db, add)
	call(a, a.staff, "", "GET", page, "", 403)
	call(a, a.staff, "", "POST", create, body, 201)
	call(b, b.staff, "", "GET", page, "", 403)
	call(a, a.staff, "", "POST", "/v1/api/LegalCustomer", `{}`, 403)
	const categories = "/v1/api/CustomerCategory"
	const categoryBody = `{"title":"همکاران","code":10}`
	call(a, a.staff, "", "POST", categories, categoryBody, 403)
	assign(a.db, "plugin.customer.category-create")
	call(a, a.staff, "", "POST", categories, `{"title":"  ","code":10}`, 400)
	call(a, a.staff, "", "POST", categories, `{"title":"تست","code":-1}`, 400)
	var cat, client struct{ ID string }
	decodeID := func(body string, target *struct{ ID string }) {
		t.Helper()
		if json.Unmarshal([]byte(body), target) != nil || target.ID == "" {
			t.Fatal("missing id", body)
		}
	}
	decodeID(call(a, a.staff, "", "POST", categories, categoryBody, 201), &cat)
	endpoint := categories + "/" + cat.ID
	call(a, a.staff, "", "PUT", endpoint, categoryBody, 403)
	call(b, b.owner, "", "GET", endpoint, "", 404)
	linked := `{"firstName":"سارا","categoryId":"` + cat.ID + `"}`
	call(b, b.owner, "", "POST", create, linked, 400)
	decodeID(call(a, a.owner, "", "POST", create, linked, 201), &client)
	assign(a.db, "plugin.customer.category-update")
	call(a, a.staff, "", "PUT", endpoint, `{"title":"همکاران ویژه","code":11}`, 204)
	call(a, a.staff, "", "DELETE", endpoint, "", 403)
	assign(a.db, "plugin.customer.category-delete")
	if out := call(a, a.staff, "", "DELETE", endpoint, "", 409); !strings.Contains(out, "category_in_use") {
		t.Fatal(out)
	}
	if out := call(a, a.owner, "", "GET", create+"/"+client.ID, "", 200); !strings.Contains(out, "همکاران ویژه") {
		t.Fatal(out)
	}
	call(a, a.owner, "", "PUT", create+"/"+client.ID, `{"firstName":"سارا","categoryId":null}`, 204)
	call(a, a.staff, "", "DELETE", endpoint, "", 204)
	call(a, a.owner, "", "GET", endpoint, "", 404)
	t.Run("ContactGrants", func(t *testing.T) {
		for kind, fields := range map[string]string{
			"Phone":   `"number":"09121234567","type":1`,
			"Address": `"address":"خیابان","title":"خانه"`,
		} {
			scope := "plugin.customer." + strings.ToLower(kind) + "-"
			endpoint := "/v1/api/" + kind
			body := `{"customerId":"` + client.ID + `",` + fields + `}`
			assign(a.db, scope+"create")
			var saved struct{ ID string }
			decodeID(call(a, a.staff, "", "POST", endpoint, body, 201), &saved)
			path := endpoint + "/" + saved.ID
			call(b, b.owner, "", "GET", path, "", 404)
			call(a, a.staff, "", "PUT", path, body, 403)
			assign(a.db, scope+"update")
			call(a, a.staff, "", "PUT", path, body, 204)
			call(a, a.staff, "", "DELETE", path, "", 403)
			assign(a.db, scope+"delete")
			call(a, a.staff, "", "DELETE", path, "", 204)
		}
	})
	t.Run("Geography", func(t *testing.T) {
		const base = "/v1/api/"
		const countryBody = `{"name":"ایران","isoCode":"IR"}`
		assign(a.db, list)
		call(a, a.staff, "", "GET", base+"Country/Paged", "", 403)
		call(a, a.staff, "", "POST", base+"Country", countryBody, 403)
		call(a, a.owner, "", "POST", base+"Country", `{"name":"ایران","isoCode":"12"}`, 400)
		ids := map[string]string{}
		data := map[string]string{"Country": countryBody}
		kinds := []string{"Country", "Province", "City"}
		for _, kind := range kinds {
			scope := "plugin.customer." + strings.ToLower(kind) + "-"
			endpoint := base + kind
			switch kind {
			case "Province":
				data[kind] = `{"name":"تهران","code":"01","countryId":"` + ids["Country"] + `"}`
			case "City":
				data[kind] = `{"name":"ری","countryId":"` + ids["Country"] + `","provinceId":"` + ids["Province"] + `"}`
			}
			assign(a.db, scope+"create")
			var saved struct{ ID string }
			decodeID(call(a, a.staff, "", "POST", endpoint, data[kind], 201), &saved)
			ids[kind] = saved.ID
			if kind != "Country" {
				call(b, b.owner, "", "POST", endpoint, data[kind], 400)
			}
			path := endpoint + "/" + saved.ID
			call(b, b.owner, "", "GET", path, "", 404)
			call(a, a.staff, "", "PUT", path, data[kind], 403)
			assign(a.db, scope+"update")
			call(a, a.staff, "", "POST", endpoint, data[kind], 403)
			call(a, a.staff, "", "PUT", path, data[kind], 204)
			call(a, a.staff, "", "DELETE", path, "", 403)
			doc := call(a, a.staff, "", "GET", spec, "", 200)
			if !strings.Contains(doc, scope+"update") || strings.Contains(doc, scope+"delete") {
				t.Fatal("unexpected Scalar location access", kind)
			}
		}
		assign(a.db, "plugin.customer.country-getpaged")
		call(a, a.staff, "", "GET", base+"Country", "", 403)
		call(a, a.owner, "", "POST", base+"Country", `{"name":"Canada","isoCode":"CA"}`, 201)
		result := call(a, a.staff, "", "GET", base+"Country/Paged?pageSize=1&sortBy=isoCode&sortDirection=desc", "", 200)
		if !strings.Contains(result, ids["Country"]) || strings.Contains(result, "Canada") {
			t.Fatal(result)
		}
		result = call(a, a.staff, "", "GET", base+"Country/Paged?name=can", "", 200)
		if !strings.Contains(result, "Canada") || strings.Contains(result, ids["Country"]) {
			t.Fatal(result)
		}
		call(a, a.staff, "", "GET", base+"Country/Paged?sortBy=unknown", "", 400)
		for _, kind := range kinds[:2] {
			assign(a.db, "plugin.customer."+strings.ToLower(kind)+"-delete")
			if out := call(a, a.staff, "", "DELETE", base+kind+"/"+ids[kind], "", 400); !strings.Contains(out, "location_in_use") {
				t.Fatal(out)
			}
		}
		for i := len(kinds) - 1; i >= 0; i-- {
			kind := kinds[i]
			assign(a.db, "plugin.customer."+strings.ToLower(kind)+"-delete")
			call(a, a.staff, "", "DELETE", base+kind+"/"+ids[kind], "", 204)
		}
	})
	const missingCategory = "/v1/api/CustomerCategory/11111111-2222-3333-4444-555555555555"
	assign(a.db, "plugin.customer.category-update")
	call(a, a.staff, "", "PUT", missingCategory, `{"title":"آزمایشی","code":10}`, 404)
	call(a, a.owner, "", "GET", missingCategory, "", 404)
	assign(a.db, add)
	req := httptest.NewRequest("POST", create, strings.NewReader(body))
	req.AddCookie(&http.Cookie{Name: "carvanak", Value: a.staff})
	rec := httptest.NewRecorder()
	a.api.ServeHTTP(rec, req)
	if rec.Code != 403 {
		t.Fatal("missing write header accepted")
	}
}
func TestCustomerGuardedContract(t *testing.T) {
	if _, err := AuditModule(builtins, "no-such-module"); err == nil {
		t.Fatal("missing module accepted")
	}
	raw := registered.specs["customer"]
	for _, change := range [][2]string{{"plugin.customer.customer-getpaged", "plugin.customer.phone-create"}, {"#/components/responses/Problem401", "#/components/responses/BrokenReference"}, {`"bearer":[]`, `"untrusted":[]`}} {
		changed := strings.ReplaceAll(string(raw), change[0], change[1])
		if _, err := auditContract("customer", []byte(changed)); err == nil {
			t.Fatal("accepted invalid contract", change)
		}
	}
}

func TestCustomerGrantMatrix(t *testing.T) {
	count, err := AuditModule(builtins, "customer")
	if err != nil || count != 56 {
		t.Fatal(count, err)
	}
	r := httptest.NewRequest("GET", "/", nil)
	grants := activePermissions(r)
	off := r.WithContext(context.WithValue(r.Context(), pluginView{}, registered.without("customer")))
	disabled := activePermissions(off)
	seen := map[string]bool{}
	for _, rt := range customerRoutes {
		key := rt.grant()
		if key == "" {
			continue
		}
		if seen[key] || !grants[key] || disabled[key] {
			t.Fatal("grant registration", key)
		}
		seen[key] = true
		for _, other := range customerRoutes {
			if other.staffAllowed([]string{key}) != (other == rt) {
				t.Fatal("grant overlap", key, other)
			}
		}
		for _, role := range []string{"operator", "SuperAdmin"} {
			if (CustomerIdentity{Role: role}).allows(rt) {
				t.Fatal("ambient role", rt)
			}
		}
		if rt.Method != "GET" && (CustomerIdentity{Scopes: []string{"customer.self", "customer.read"}}).allows(rt) {
			t.Fatal("read scope changed data", rt)
		}
	}
	if len(seen) != 38 {
		t.Fatal(len(seen))
	}
}
