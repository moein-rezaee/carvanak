package web

import (
	"carvanak/internal/customer"
	"carvanak/internal/identity"
	"carvanak/internal/platform/sqlite"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"reflect"
	"regexp"
	"strings"
	"testing"
)

func customerDB(t *testing.T) sqlite.DB {
	t.Helper()
	db, e := sqlite.Open(filepath.Join(t.TempDir(), "shop.db"))
	if e != nil {
		t.Fatal(e)
	}
	t.Cleanup(func() { db.Close() })
	return db
}
func customerHandler(db sqlite.DB, p CustomerIdentity) http.HandlerFunc {
	return customerHTTP(customer.Service{Store: db}, func(*http.Request) (CustomerIdentity, bool) { return p, true }, nil, http.NotFound)
}
func requestCustomer(h http.HandlerFunc, m, path, body string) (int, any) {
	r := httptest.NewRequest(m, "/v1/api/"+path, strings.NewReader(body))
	r.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()
	h(w, r)
	var v any
	if w.Body.Len() > 0 {
		if e := json.Unmarshal(w.Body.Bytes(), &v); e != nil {
			panic(w.Body.String())
		}
	}
	return w.Code, v
}
func customerFixturePermissions() []string {
	var grants []string
	for _, rt := range customerRoutes {
		grants = append(grants, rt.Permission)
	}
	return grants
}
func TestCustomerOracle(t *testing.T) {
	raw, err := os.ReadFile("testdata/customer.json")
	if err != nil {
		t.Fatal(err)
	}
	var cases []struct {
		Method, Path, Input string
		Status              int
		Body                any
	}
	if err = json.Unmarshal(raw, &cases); err != nil {
		t.Fatal(err)
	}
	db := customerDB(t)
	h := customerHandler(db, CustomerIdentity{Role: "SuperAdmin", Permissions: customerFixturePermissions(), VerifiedPhone: "09120000000", Subject: "svc-test", Tenant: "club", Scopes: []string{"customer.self"}})
	ids := map[string]string{}
	refs := map[string]string{}
	for i, c := range cases {
		for key, val := range refs {
			c.Path = strings.ReplaceAll(c.Path, "@"+key, val)
		}
		if i == 168 { // The historical transcript assumed an implicit phone link. Bind its declared fixture explicitly.
			h = customerHandler(db, CustomerIdentity{Role: "SuperAdmin", Permissions: customerFixturePermissions(), VerifiedPhone: testPhone, Subject: fixtureSubject, Tenant: "club", Scopes: []string{"customer.self"}})
			bindFixture(t, db, fixtureSubject)
		}
		if c.Path == "Customer/Debug/Claims" {
			h = customerHandler(db, CustomerIdentity{Role: "SuperAdmin", Permissions: customerFixturePermissions(), VerifiedPhone: testPhone, Subject: "svc-test", Tenant: "club", Scopes: []string{"customer.self"}})
		}
		code, body := requestCustomer(h, c.Method, c.Path, c.Input)
		if i == 47 { // Duplicate national ID no longer discloses an existing record.
			if code != 400 || body.(map[string]any)["errorCode"] != "duplicate_real_customer_national_id" {
				t.Fatal(code, body)
			}
			continue
		}
		if d, ok := body.(map[string]any); ok {
			delete(d, "traceId")
			if d["message"] != nil && c.Status == 404 {
				if d["messageFa"] != d["message"] || d["status"] != float64(404) || d["errorCode"] == nil {
					t.Error("missing profile error details")
				}
				delete(d, "messageFa")
				delete(d, "status")
				delete(d, "errorCode")
			} else if c.Status >= 400 {
				if d["messageFa"] == nil || d["messageFa"] == "" {
					t.Errorf("sample %d missing local message", i)
				}
				delete(d, "messageFa")
				if c.Status == 404 && d["detail"] == nil && d["errorCode"] == "not_found" {
					delete(d, "errorCode")
				}
			}
			if code == 201 && c.Status == 201 {
				if c.Path == "Me/Customer" {
					expected := c.Body.(map[string]any)
					ids[d["customer"].(map[string]any)["id"].(string)] = expected["customer"].(map[string]any)["id"].(string)
					ids[d["address"].(map[string]any)["id"].(string)] = expected["address"].(map[string]any)["id"].(string)
				} else {
					refs[c.Path] = d["id"].(string)
					ids[d["id"].(string)] = c.Body.(map[string]any)["id"].(string)
				}
			}
		}
		rawBody, _ := json.Marshal(body)
		normalized := string(rawBody)
		for actual, expected := range ids {
			normalized = strings.ReplaceAll(normalized, actual, expected)
		}
		body = nil
		_ = json.Unmarshal([]byte(normalized), &body)
		if code != c.Status || !reflect.DeepEqual(body, c.Body) {
			t.Errorf("sample %d %s %s got %d %v want %d %v", i+1, c.Method, c.Path, code, body, c.Status, c.Body)
		}
	}
}

func TestCustomerFlow(t *testing.T) {
	db := customerDB(t)
	admin := customerHandler(db, CustomerIdentity{Permissions: customerFixturePermissions()})
	call := func(h http.HandlerFunc, m, path, input string, want int) map[string]any {
		t.Helper()
		code, v := requestCustomer(h, m, path, input)
		if code != want {
			t.Fatalf("%s %s got %d %v want %d", m, path, code, v, want)
		}
		d, _ := v.(map[string]any)
		return d
	}
	post := func(path, b string) string { return call(admin, "POST", path, b, 201)["id"].(string) }
	country := post("Country", `{"name":"ایران"}`)
	province := post("Province", fmt.Sprintf(`{"name":"فارس","countryId":"%s"}`, country))
	city := post("City", fmt.Sprintf(`{"name":"شیراز","provinceId":"%s","countryId":"%s"}`, province, country))
	full := fmt.Sprintf(`{"firstName":"سارا","nationalId":"1234567890","addressTitle":" خانه ","address":" خیابان ","provinceId":"%s","cityId":"%s","phoneNumber":"09121111111","isMain":false}`, province, city)
	local := customerHTTP(customer.Service{Store: db}, LocalCustomer(db), nil, http.NotFound)
	login := func(phone string) http.HandlerFunc {
		token, e := identity.IssueVerified(t.Context(), db, phone)
		if e != nil {
			t.Fatal(e)
		}
		return func(w http.ResponseWriter, r *http.Request) {
			r.Header.Set("Authorization", "Bearer "+token)
			local(w, r)
		}
	}
	a, b := login("+۹۸۹۱۲۳۴۵۶۷۸۹"), login("09121111111")
	call(local, "GET", "Me/Customer", "", 401)
	call(a, "GET", "Customer/Paged", "", 403)
	call(a, "POST", "City", "{}", 403)
	if call(a, "GET", "Me/ProfileStatus", "", 200)["requiredAction"] != "signup" {
		t.Fatal("missing signup")
	}
	if call(a, "POST", "Me/Customer", strings.Replace(full, province, country, 1), 400)["errorCode"] != "invalid_city_province" {
		t.Fatal("province")
	}
	if _, e := db.Exec("CREATE TRIGGER fail_address BEFORE INSERT ON customer_addresses BEGIN SELECT RAISE(ABORT,'rollback'); END"); e != nil {
		t.Fatal(e)
	}
	call(a, "POST", "Me/Customer", full, 500)
	call(a, "GET", "Me/Customer", "", 404)
	if _, e := db.Exec("DROP TRIGGER fail_address"); e != nil {
		t.Fatal(e)
	}
	results := make(chan int, 8)
	for range 8 {
		go func() { code, _ := requestCustomer(a, "POST", "Me/Customer", full); results <- code }()
	}
	counts := map[int]int{}
	for range 8 {
		counts[<-results]++
	}
	if counts[201] != 1 || counts[400] != 7 {
		t.Fatal(counts)
	}
	if call(a, "GET", "Me/ProfileStatus", "", 200)["requiredAction"] != "none" {
		t.Fatal("incomplete")
	}
	current := call(a, "GET", "Me/Customer", "", 200)
	address := current["addresses"].([]any)[0].(map[string]any)
	if address["isMain"] != true || address["title"] != "خانه" || address["city"].(map[string]any)["name"] != "شیراز" {
		t.Fatal(address)
	}
	if call(b, "POST", "Me/Customer", full, 400)["errorCode"] != "duplicate_real_customer_national_id" {
		t.Fatal("duplicate id")
	}
	call(b, "POST", "Me/Customer", strings.Replace(full, "1234567890", "0234567890", 1), 201)
	path := "Me/Addresses/" + address["id"].(string)
	call(b, "DELETE", path, "", 404)
	call(b, "PUT", path, full, 404)
	call(a, "DELETE", path, "", 204)
	if call(a, "GET", "Me/ProfileStatus", "", 200)["requiredAction"] != "complete_profile" {
		t.Fatal("delete")
	}
	call(a, "POST", "Me/Customer", strings.Replace(full, "سارا", "مینا", 1), 201)
	if call(a, "GET", "Me/Customer", "", 200)["firstName"] != "سارا" {
		t.Fatal("overwritten profile")
	}
	if call(admin, "GET", "Customer/Paged", "", 200)["totalCount"] != float64(2) {
		t.Fatal("duplicate profile")
	}
}
func TestCustomerPolicies(t *testing.T) {
	if len(customerRoutes) != 56 {
		t.Fatal(len(customerRoutes))
	}
	db := customerDB(t)
	anon := customerHTTP(customer.Service{Store: db}, nil, nil, http.NotFound)
	for _, rt := range customerRoutes {
		path := regexp.MustCompile(`\{[^}]+\}`).ReplaceAllString(rt.Path, "11111111-2222-3333-4444-555555555555")
		code, _ := requestCustomer(anon, rt.Method, path, "{}")
		if (code == 401) != (rt.Permission != "Anonymous") {
			t.Errorf("%v anonymous %d", rt, code)
		}
	}
	for _, tc := range []struct {
		scope, method, path string
		want                int
	}{
		{"customer.read", "GET", "Customer/Paged", 200}, {"customer.read", "POST", "RealCustomer", 403}, {"customer.write", "GET", "Customer/Paged", 403}, {"customer.self", "GET", "Country", 200}, {"customer.self", "GET", "Phone/Paged", 403}, {"customer.self", "GET", "Me/ProfileStatus", 200}, {"none", "GET", "Customer/Debug/Claims", 200},
	} {
		h := customerHandler(db, CustomerIdentity{Scopes: []string{tc.scope}})
		code, _ := requestCustomer(h, tc.method, tc.path, "{}")
		if code != tc.want {
			t.Errorf("%v got %d", tc, code)
		}
	}
}

func TestCompanyProfileAPI(t *testing.T) {
	db := customerDB(t)
	admin := customerHandler(db, CustomerIdentity{Permissions: customerFixturePermissions()})
	company := `{"companyName":"Acme","organizationId":"12345678901","registrationNumber":"B-42","incorporationDate":"2024-02-29"}`
	for _, bad := range []string{strings.Replace(company, "2024", "2023", 1), strings.Replace(company, "12345678901", "oops", 1), strings.Replace(company, "B-42", "!", 1)} {
		if code, _ := requestCustomer(admin, "POST", "LegalCustomer", bad); code != 400 {
			t.Fatalf("invalid company accepted %d", code)
		}
	}
	code, created := requestCustomer(admin, "POST", "LegalCustomer", company)
	if code != 201 {
		t.Fatal(code, created)
	}
	id := created.(map[string]any)["id"].(string)
	if code, _ = requestCustomer(admin, "POST", "LegalCustomer", company); code != 400 {
		t.Fatal("duplicate", code)
	}
	path := "LegalCustomer/" + id
	code, answer := requestCustomer(admin, "PUT", path, `{"companyName":"Acme Inc"}`)
	if code != 204 && code != 200 {
		t.Fatal(code, answer)
	}
	code, answer = requestCustomer(admin, "GET", path, "")
	if code != 200 || answer.(map[string]any)["registrationNumber"] != "B-42" {
		t.Fatal("legacy update lost company info", code, answer)
	}
	other := customerHandler(customerDB(t), CustomerIdentity{Permissions: customerFixturePermissions()})
	if code, x := requestCustomer(other, "GET", path, ""); code == 200 && x != nil {
		t.Fatal("cross-shop read")
	}
	if code, _ := requestCustomer(other, "POST", "LegalCustomer", company); code != 201 {
		t.Fatal("tenant uniqueness", code)
	}
}
