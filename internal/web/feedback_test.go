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

func interactionFixture(t *testing.T) (string, func(string, string, string, string, int) string) {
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
	return id, call
}
func TestRatingPrivacy(t *testing.T) {
	id, call := interactionFixture(t)
	product, seller := "ratings/product/"+id, "ratings/seller/store"
	call("", "PUT", product, `{"stars":5}`, 401)
	call("a", "PUT", product, `{"stars":0}`, 400)
	call("a", "PUT", product, `{"stars":6}`, 400)
	call("a", "PUT", "ratings/other/"+id, `{"stars":2}`, 404)
	call("a", "PUT", "ratings/seller/other", `{"stars":2}`, 404)
	call("a", "PUT", product, `{"stars":5}`, 204)
	call("b", "GET", "ratings/pending", "", 403)
	pending := func() string {
		var q []struct{ ID string }
		if json.Unmarshal([]byte(call("owner", "GET", "ratings/pending", "", 200)), &q) != nil || len(q) != 1 {
			t.Fatal(q)
		}
		return "ratings/pending/" + q[0].ID
	}
	old := pending()
	call("a", "PUT", product, `{"stars":4}`, 204)
	call("owner", "PUT", old, `{"approve":true}`, 409)
	if strings.Contains(call("b", "GET", product, "", 200), "pending") {
		t.Fatal("private score leaked")
	}
	call("owner", "PUT", pending(), `{"approve":true}`, 204)
	call("a", "PUT", seller, `{"stars":1}`, 204)
	call("owner", "PUT", pending(), `{"approve":false}`, 204)
	call("b", "DELETE", product, "{}", 204)
	call("a", "PUT", "reviews/"+id, `{"text":"separate"}`, 204)
	call("a", "DELETE", "reviews/"+id, "{}", 204)
	if !strings.Contains(call("", "GET", product, "", 200), `"average":4`) || !strings.Contains(call("", "GET", seller, "", 200), `"count":0`) {
		t.Fatal("mixed targets")
	}
	call("a", "DELETE", product, "{}", 204)
	if !strings.Contains(call("a", "GET", seller, "", 200), "rejected") {
		t.Fatal("missing seller vote")
	}
}
func TestFeedbackPrivacy(t *testing.T) {
	id, call := interactionFixture(t)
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
	call("a", "PUT", review, `{"text":"  "}`, 400)
	call("a", "PUT", review, `{"text":"private"}`, 204)
	call("a", "GET", "moderation", "", 403)
	queue := func() string {
		t.Helper()
		var x struct{ Reviews []reviews.Review }
		if json.Unmarshal([]byte(call("owner", "GET", "moderation", "", 200)), &x) != nil || len(x.Reviews) != 1 {
			t.Fatal(x)
		}
		return "moderation/" + x.Reviews[0].ID
	}
	if strings.Contains(call("owner", "GET", "moderation?item=unrelated", "", 200), "private") {
		t.Fatal("unrelated moderation result")
	}
	old := queue()
	call("a", "PUT", review, `{"text":"replacement"}`, 204)
	call("owner", "PUT", old, `{"approve":true}`, 409)
	if strings.Contains(call("b", "GET", review, "", 200), "replacement") {
		t.Fatal("unmoderated")
	}
	call("owner", "PUT", queue(), `{"approve":false,"reply":"invalid"}`, 400)
	call("owner", "PUT", queue(), `{"reply":"thank you"}`, 204)
	for _, who := range []string{"", "a", "b"} {
		if strings.Contains(call(who, "GET", review, "", 200), "thank you") != (who == "a") {
			t.Fatal("private reply visibility", who)
		}
	}
	call("owner", "PUT", queue(), `{"approve":true}`, 204)
	if !strings.Contains(call("", "GET", review, "", 200), "thank you") {
		t.Fatal("missing reply")
	}
	call("b", "DELETE", review, "", 204)
	if !strings.Contains(call("", "GET", review, "", 200), "replacement") {
		t.Fatal("missing approved")
	}
	call("a", "PUT", review, `{"text":"edited"}`, 204)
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

func TestRatingsDisabled(t *testing.T) {
	original := registered
	defer func() { registered = original }()
	registered = registered.without("ratings")
	s, _ := checkoutFixture(t)
	if s.Ratings != nil || registered.specs["ratings"] != nil {
		t.Fatal("disabled rating contribution")
	}
	for _, m := range registered.modules {
		for _, p := range m.Admin {
			if p.Anchor == "ratings" {
				t.Fatal("admin page still registered")
			}
		}
	}
	h := s.Handler()
	for path, want := range map[string]int{"ratings/seller/store": 404, "ratings/pending": 404, "moderation": 403, "wishlist": 401} {
		w := httptest.NewRecorder()
		h.ServeHTTP(w, httptest.NewRequest("GET", "/checkout/api/"+path, nil))
		if w.Code != want {
			t.Fatal(path, w.Code)
		}
	}
}
