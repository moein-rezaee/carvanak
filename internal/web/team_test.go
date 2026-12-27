package web

import (
	"bytes"
	"carvanak/internal/identity"
	"carvanak/internal/notification"
	"carvanak/internal/platform/sqlite"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"image"
	"image/jpeg"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

func TestTeamLifecycle(t *testing.T) {
	c := t.Context()
	file := filepath.Join(t.TempDir(), "team.db")
	d, e := sqlite.Open(file)
	if e != nil {
		t.Fatal(e)
	}
	defer func() { d.Close() }()
	svc := identity.Service{Store: d}
	token, e := svc.SetupAndLogin(c, identity.Shop{Name: "Test", Lang: "fa", Unit: "IRT"}, "owner@example.org", "owner-password")
	if e != nil {
		t.Fatal(e)
	}
	setup := func() http.Handler {
		mux := http.NewServeMux()
		OwnerOperations(mux, d, d, d, d, d)
		OwnerSMS(mux, d, notification.Service{Store: d, SMS: notifyFixture{}, Templates: map[string]notification.Template{"otp": {ID: "42"}, "order": {ID: "43"}}})
		mux.HandleFunc("/v1/api/Coupons", func(w http.ResponseWriter, r *http.Request) {
			if _, ok := ownerSession(d)(r); !ok {
				w.WriteHeader(401)
				return
			}
			w.WriteHeader(204)
		})
		return TeamAccess(mux, d, d)
	}
	h := setup()
	call := func(who, method, path, body string, want int) string {
		t.Helper()
		r := httptest.NewRequest(method, path, strings.NewReader(body))
		r.AddCookie(&http.Cookie{Name: "carvanak", Value: who})
		r.Header.Set("Content-Type", "application/json")
		if body != "" {
			r.Header.Set("X-Carvanak", "1")
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != want {
			t.Fatalf("%s %s got %d want %d %s", method, path, w.Code, want, w.Body)
		}
		return w.Body.String()
	}
	const team = "/admin/api/team"
	call("", "GET", team, "", 401)
	call(token, "POST", team, "", 403)
	call(token, "POST", team, `{"role":{"name":"bad","scopes":["identity.write"]}}`, 400)
	call(token, "POST", team, `{"role":{"name":"accounts","scopes":["discount.read"]}}`, 204)
	data, e := d.TeamDirectory(c)
	if e != nil || len(data.Roles) != 1 {
		t.Fatal(e)
	}
	role := data.Roles[0]
	call(token, "POST", team, `{"member":{"email":"staff@example.org","roleId":"`+role.ID+`","active":true},"password":"secret-password"}`, 204)
	call(token, "POST", team, `{"remove":true,"role":{"id":"`+role.ID+`","name":"accounts","scopes":["discount.read"]}}`, 409)
	staff, e := svc.Login(c, "staff@example.org", "secret-password")
	if e != nil {
		t.Fatal(e)
	}
	call(staff, "GET", team, "", 401)
	call("", "GET", "/admin/api/me", "", 401)
	call(staff, "PUT", "/admin/api/me", `{"role":"owner","email":"fake@example.org"}`, 400)
	if body := call(staff, "GET", "/admin/api/me", "", 200); !strings.Contains(body, "staff@example.org") || !strings.Contains(body, "accounts") {
		t.Fatal("missing account details")
	}
	const notices = "/admin/api/me/notices"
	call("", "GET", notices, "", 401)
	call(staff, "PUT", notices, `{"keys":["reviews/example"]}`, 204)
	if !strings.Contains(call(staff, "GET", notices, "", 200), "reviews/example") || strings.Contains(call(token, "GET", notices, "", 200), "reviews/example") {
		t.Fatal("notice scope")
	}
	var picture bytes.Buffer
	if err := jpeg.Encode(&picture, image.NewRGBA(image.Rect(0, 0, 16, 16)), nil); err != nil {
		t.Fatal(err)
	}
	call(staff, "PUT", "/admin/api/me", `{"portrait":"YWJj"}`, 400)
	call(staff, "PUT", "/admin/api/me", `{"portrait":"`+base64.StdEncoding.EncodeToString(picture.Bytes())+`"}`, 204)
	call(staff, "PUT", "/admin/api/me", `{"name":"Staff Only","phone":"12345"}`, 204)
	if !strings.Contains(call(staff, "GET", "/admin/api/me", "", 200), "portrait") || strings.Contains(call(token, "GET", "/admin/api/me", "", 200), "portrait") {
		t.Fatal("portrait isolation")
	}
	call(staff, "PUT", "/admin/api/me", `{"name":"Staff Only","phone":"12345","portrait":""}`, 204)
	if strings.Contains(call(staff, "GET", "/admin/api/me", "", 200), "portrait") {
		t.Fatal("portrait removal")
	}
	if strings.Contains(call(token, "GET", "/admin/api/me", "", 200), "Staff Only") || !strings.Contains(call(staff, "GET", "/admin/api/me", "", 200), "Staff Only") {
		t.Fatal("staff profile isolation")
	}
	call(staff, "GET", "/v1/api/Coupons", "", 204)
	call(staff, "POST", "/v1/api/Coupons", "{}", 403)
	call(token, "POST", team, `{"role":{"id":"`+role.ID+`","name":"sales","scopes":["discount.write"]}}`, 204)
	call(staff, "POST", "/v1/api/Coupons", "{}", 204)
	const agents = "/admin/api/ticket-assignees"
	call("", "GET", agents, "", 401)
	call(staff, "GET", agents, "", 403)
	call(token, "POST", team, `{"role":{"id":"`+role.ID+`","name":"sales","scopes":["ticketing.read"]}}`, 204)
	call(staff, "GET", agents, "", 403)
	call(token, "POST", team, `{"role":{"id":"`+role.ID+`","name":"sales","scopes":["ticketing.write"]}}`, 204)
	for _, session := range []string{token, staff} {
		raw := call(session, "GET", agents, "", 200)
		if !strings.Contains(raw, "Staff Only") || strings.Contains(raw, "12345") || strings.Contains(raw, "scopes") {
			t.Fatal("unexpected ticket directory fields")
		}
	}
	call(token, "POST", team, `{"role":{"id":"`+role.ID+`","name":"sales","scopes":["discount.write"]}}`, 204)
	call(staff, "GET", agents, "", 403)
	raw := call(token, "GET", team, "", 200)
	if strings.Contains(raw, "secret-password") || !strings.Contains(raw, "POST /v1/api/Coupons") {
		t.Fatal("audit")
	}
	var dir identity.Directory
	if json.Unmarshal([]byte(raw), &dir) != nil || len(dir.Members) != 1 {
		t.Fatal("directory")
	}
	d.Close()
	d, e = sqlite.Open(file)
	if e != nil {
		t.Fatal(e)
	}
	svc.Store = d
	h = setup()
	call(staff, "GET", "/v1/api/Coupons", "", 204)
	call(token, "POST", team, `{"member":{"id":"`+dir.Members[0].ID+`","email":"staff@example.org","roleId":"`+role.ID+`","active":false}}`, 204)
	call(staff, "GET", "/v1/api/Coupons", "", 401)
	if _, e = svc.Login(c, "staff@example.org", "secret-password"); e == nil {
		t.Fatal("inactive login")
	}
	call(token, "GET", "/v1/api/Push/Counts", "", 200)
	call(token, "POST", "/v1/api/Notifications/Business", `{"phoneNumber":"09120000000","templateKey":"otp","parameters":["demo"]}`, 403)
	call(token, "POST", "/v1/api/Notifications/Business", `{"phoneNumber":"09120000000","templateKey":"order","parameters":["demo"]}`, 200)
	for _, phone := range []string{"09120000000", "09120000001"} {
		if _, e = d.Favorite(c, phone, "unavailable", true); e != nil {
			t.Fatal(e)
		}
	}
	summary := call(token, "GET", "/admin/api/popular-wishes", "", 200)
	if !strings.Contains(summary, `"count":2`) || strings.Contains(summary, "0912") {
		t.Fatal(summary)
	}
	call(token, "GET", "/admin/api/popular-wishes", "", 200)
	other, e := svc.Login(c, "owner@example.org", "owner-password")
	if e != nil {
		t.Fatal(e)
	}
	call(token, "DELETE", "/admin/api/sessions/others", "", 403)
	call(token, "DELETE", "/admin/api/sessions/others", "{}", 204)
	if d.Valid(c, sha256.Sum256([]byte(other)), time.Now().Unix()) {
		t.Fatal("other session retained")
	}
	call(token, "GET", "/admin/api/sessions", "", 200)
}
