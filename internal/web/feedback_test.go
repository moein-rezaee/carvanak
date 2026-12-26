package web

import (
	"carvanak/internal/reviews"
	"crypto/sha256"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func TestFeedbackPrivacy(t *testing.T) {
	s, _ := checkoutFixture(t)
	h := s.Handler()
	c := t.Context()
	snap, e := s.Feedback.Products.Snapshot(c)
	if e != nil {
		t.Fatal(e)
	}
	id := snap.Items[0].Id
	exp := time.Now().Add(time.Hour).Unix()
	for k, u := range map[string]string{"a": testPhone, "b": "09120000001"} {
		if e := s.Auth.Store.SaveCustomerSession(c, sha256.Sum256([]byte(k)), u, exp); e != nil {
			t.Fatal(e)
		}
	}
	if e := s.Shop.PutSession(c, sha256.Sum256([]byte("owner")), exp); e != nil {
		t.Fatal(e)
	}
	call := func(who, m, path, data string, status int) string {
		t.Helper()
		r := httptest.NewRequest(m, "/checkout/api/"+path, strings.NewReader(data))
		r.Header.Set("X-Carvanak", "1")
		r.Header.Set("Content-Type", "application/json")
		name := customerCookie
		if who == "owner" {
			name = "carvanak"
		}
		r.AddCookie(&http.Cookie{Name: name, Value: who})
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != status || strings.Contains(w.Body.String(), testPhone) {
			t.Fatalf("%s %s: %d %s", m, path, w.Code, w.Body)
		}
		return w.Body.String()
	}
	wish, review := "wishlist/"+id, "reviews/"+id
	call("", "PUT", wish, "{}", 401)
	call("a", "PUT", "wishlist/1", "{}", 404)
	for range 2 {
		call("a", "PUT", wish, "{}", 204)
	}
	if strings.Count(call("a", "GET", "wishlist", "", 200), id) != 1 || strings.Contains(call("b", "GET", "wishlist", "", 200), id) {
		t.Fatal("wishlist isolation")
	}
	call("b", "DELETE", wish, "{}", 204)
	call("a", "DELETE", wish, "{}", 204)
	call("a", "PUT", review, `{"stars":6,"text":"bad"}`, 400)
	call("a", "PUT", review, `{"stars":3,"text":"  "}`, 400)
	call("a", "PUT", review, `{"stars":5,"text":"private"}`, 204)
	call("a", "GET", "moderation", "", 403)
	queue := func() string {
		t.Helper()
		var x struct{ Reviews []reviews.Review }
		if json.Unmarshal([]byte(call("owner", "GET", "moderation", "", 200)), &x) != nil || len(x.Reviews) != 1 {
			t.Fatal(x)
		}
		return "moderation/" + x.Reviews[0].ID
	}
	old := queue()
	call("a", "PUT", review, `{"stars":4,"text":"replacement"}`, 204)
	call("owner", "PUT", old, `{"approve":true}`, 409)
	if strings.Contains(call("b", "GET", review, "", 200), "replacement") {
		t.Fatal("unmoderated")
	}
	call("owner", "PUT", queue(), `{"approve":true}`, 204)
	call("b", "DELETE", review, "", 204)
	if !strings.Contains(call("", "GET", review, "", 200), "replacement") {
		t.Fatal("missing approved")
	}
	call("a", "PUT", review, `{"stars":1,"text":"edited"}`, 204)
	call("owner", "PUT", queue(), `{"approve":false}`, 204)
	if strings.Contains(call("", "GET", review, "", 200), "edited") {
		t.Fatal("rejected")
	}
	call("a", "DELETE", review, "", 204)
}

func TestFeedbackIndependentRegistration(t *testing.T) {
	for _, name := range []string{"wishlist", "reviews"} {
		t.Run(name, func(t *testing.T) {
			s, _ := checkoutFixture(t)
			if name == "wishlist" {
				s.Feedback.Reviews = nil
			} else {
				s.Feedback.Wishes = nil
			}
			h := s.Handler()
			for path, module := range map[string]string{"wishlist": "wishlist", "moderation": "reviews"} {
				w := httptest.NewRecorder()
				h.ServeHTTP(w, httptest.NewRequest("GET", "/checkout/api/"+path, nil))
				if (w.Code == 404) != (module != name) {
					t.Fatalf("%s: %d", path, w.Code)
				}
			}
		})
	}
}
