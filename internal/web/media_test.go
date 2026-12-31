package web

import (
	"bytes"
	"carvanak/internal/catalog"
	"carvanak/internal/customer"
	"carvanak/internal/media"
	"carvanak/internal/platform/localmedia"
	"carvanak/internal/ticketing"
	"crypto/sha256"
	"encoding/json"
	"image"
	"image/png"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"testing"
	"time"
)

func TestMediaLibrary(t *testing.T) {
	d, b, _, orders := discountFixture(t)
	ctx := t.Context()
	if e := d.CustomerTransaction(ctx, func(r customer.Repository) error {
		return r.Save("Customer", customer.Row{"id": "second", "subjectId": secondSubject, "profileOrigin": "self", "normalized": customer.Phone("09122222222")})
	}); e != nil {
		t.Fatal(e)
	}
	root, e := os.OpenRoot(t.TempDir())
	if e != nil {
		t.Fatal(e)
	}
	defer root.Close()
	store := localmedia.Storage{Root: root}
	s := media.New(d, store, localmedia.WebP{}, 1<<20)
	if e = d.PutSession(ctx, sha256.Sum256([]byte("owner")), time.Now().Unix()+60); e != nil {
		t.Fatal(e)
	}
	mux := http.NewServeMux()
	MediaRoutes(mux, s, d, http.NotFoundHandler())
	h := WithTickets(mux, ticketing.Service{Store: d, Orders: orders}, d, b.Profiles, func(r *http.Request) (CustomerIdentity, bool) {
		if r.Header.Get("Authorization") == "second" {
			return CustomerIdentity{Subject: "second", VerifiedPhone: "09122222222"}, true
		}
		return CustomerIdentity{Subject: "a", VerifiedPhone: testPhone}, r.Header.Get("Authorization") == "buyer"
	}, nil, s)
	call := func(who, method, path, body string, status int) *httptest.ResponseRecorder {
		t.Helper()
		r := httptest.NewRequest(method, path, bytes.NewBufferString(body))
		r.Header.Set("Content-Type", "application/json")
		if who == "owner" || who == "csrf" {
			r.AddCookie(&http.Cookie{Name: "carvanak", Value: "owner"})
		} else {
			r.Header.Set("Authorization", who)
		}
		if who != "csrf" {
			r.Header.Set("X-Carvanak", "1")
		}
		if status == 206 {
			r.Header.Set("Range", "bytes=1-3")
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != status {
			t.Fatalf("%s got %d want %d %.150s", path, w.Code, status, w.Body.String())
		}
		return w
	}
	id := func(w *httptest.ResponseRecorder, key string) string {
		var x map[string]any
		if e := json.Unmarshal(w.Body.Bytes(), &x); e != nil {
			t.Fatal(e)
		}
		return x[key].(string)
	}
	const api = "/api/v1/media"
	const lib = "/media/library/"
	call("", "GET", api, "", 401)
	call("csrf", "POST", api+"?name=a", "text", 403)
	call("owner", "POST", api+"?name=a&imageOnly=true", "text", 400)
	call("owner", "POST", api+"?name=a&folder=../b", "text", 400)
	private := id(call("owner", "POST", api+"?name=a.pdf", "%PDF-1.6", 201), "id")
	call("", "GET", lib+private, "", 404)
	if call("owner", "GET", lib+private, "", 206).Body.String() != "PDF" {
		t.Fatal("range")
	}
	call("owner", "PUT", api+"/"+private, `{"revision":1,"name":"b.pdf","folder":"a/b"}`, 204)
	call("owner", "DELETE", api+"/"+private, `{"revision":1}`, 409)
	call("owner", "DELETE", api+"/"+private, `{"revision":2}`, 204)
	call("owner", "GET", lib+private, "", 404)
	var src bytes.Buffer
	if e = png.Encode(&src, image.NewNRGBA(image.Rect(0, 0, 640, 240))); e != nil {
		t.Fatal(e)
	}
	upload := func() string {
		return id(call("owner", "POST", api+"?name=a.png&public=true", src.String(), 201), "id")
	}
	asset := upload()
	if upload() != asset {
		t.Fatal("duplicate")
	}
	for path, width := range map[string]int{lib + asset: 640, "/media/taxonomy/" + asset + ".webp": 320} {
		config, format, e := image.DecodeConfig(call("", "GET", path, "", 200).Body)
		if e != nil || format != "webp" || config.Width != width {
			t.Fatal(config, format, e)
		}
	}
	term, e := d.WriteTerm(ctx, catalog.Term{Kind: "category", Name: "سفر", Image: asset})
	if e != nil {
		t.Fatal(e)
	}
	call("owner", "DELETE", api+"/"+asset, `{"revision":1}`, 409)
	call("owner", "PUT", api+"/"+asset, `{"name":"b","revision":1}`, 409)
	term.Image = ""
	if _, e = d.WriteTerm(ctx, term); e != nil {
		t.Fatal(e)
	}
	call("owner", "DELETE", api+"/"+asset, `{"revision":1}`, 204)
	const tickets = "/api/my-tickets/"
	ticket := id(call("buyer", "POST", tickets+"create", `{"subject":"تحویل","category":"Technical","priority":"Normal","message":"سلام"}`, 200), "ticketId")
	file := id(call("buyer", "POST", tickets+"upload?id="+ticket+"&name=a.txt", "private", 201), "id")
	download := tickets + "download?id=" + ticket + "&file=" + file
	call("owner", "GET", lib+file, "", 404)
	call("owner", "DELETE", api+"/"+file, `{"revision":1}`, 404)
	call("buyer", "GET", download, "", 404)
	call("buyer", "POST", tickets+"reply", `{"id":"`+ticket+`","text":"answer","attachment":"media:`+file+`"}`, 200)
	call("", "GET", download, "", 401)
	call("second", "GET", download, "", 404)
	call("second", "POST", tickets+"upload?id="+ticket+"&name=b.txt", "other", 404)
	call("second", "POST", tickets+"reply", `{"id":"`+ticket+`","text":"other"}`, 404)
	if call("buyer", "GET", download, "", 200).Body.String() != "private" {
		t.Fatal("ticket")
	}
	chunk := "/api/tickets/upload?id=" + ticket + "&name=x.txt&upload=336dff12-fc25-41ee-9381-09776870816b&total=5&part="
	call("owner", "POST", chunk+"append&offset=0", "fi", 200)
	call("owner", "POST", chunk+"finish", "", 409)
	if !strings.Contains(call("owner", "POST", chunk+"status", "", 200).Body.String(), `"offset":2`) {
		t.Fatal("missing offset")
	}
	call("owner", "POST", chunk+"append&offset=2", "rst", 200)
	a1 := id(call("owner", "POST", chunk+"finish", "", 201), "id")
	a2 := id(call("owner", "POST", "/api/tickets/upload?id="+ticket+"&name=y.txt", "second", 201), "id")
	post := func(b string, status int) {
		call("owner", "POST", "/api/tickets/reply", `{"id":"`+ticket+`","text":"files","attachments":["media:`+a1+`","media:`+b+`"]}`, status)
	}
	post(a1, 400)
	post(file, 400)
	post(a2, 200)
	chat := func() string {
		return call("owner", "GET", "/api/tickets/find?view=chat&id="+ticket, "", 200).Body.String()
	}
	preview := func() string { return call("owner", "GET", "/api/tickets/search?preview=1", "", 200).Body.String() }
	if !strings.Contains(preview(), `"unread":2`) {
		t.Fatal("missing unread count")
	}
	if strings.Contains(chat(), `"read":true`) {
		t.Fatal("premature receipt")
	}
	if strings.Contains(preview(), `"unread":`) {
		t.Fatal("unread count not cleared")
	}
	call("buyer", "GET", tickets+"find?id="+ticket, "", 200)
	if !strings.Contains(chat(), `"read":true`) {
		t.Fatal("missing receipt")
	}
	for _, key := range []string{a1, a2} {
		link := tickets + "download?id=" + ticket + "&file=" + key
		call("buyer", "GET", link, "", 200)
		call("second", "GET", link, "", 404)
	}
	org := func(body string, status int) { call("owner", "POST", api+"?organize=1", body, status) }
	org(`{"action":"create","destination":"album/one"}`, 204)
	org(`{"action":"rename","source":"album","destination":"album/sub"}`, 400)
	org(`{"action":"rename","source":"album","destination":"book"}`, 204)
	org(`{"action":"remove","source":"book/one"}`, 204)
	movable := id(call("owner", "POST", api+"?name=z.txt", "example", 201), "id")
	org(`{"action":"move","destination":"book","files":[{"id":"`+movable+`","revision":1},{"id":"`+a1+`","revision":1}]}`, 409)
	org(`{"action":"move","destination":"book","files":[{"id":"`+movable+`","revision":1}]}`, 204)
	org(`{"action":"remove","source":"book"}`, 409)
	org(`{"action":"rename","source":"book","destination":"gallery"}`, 204)
	if !strings.Contains(call("owner", "GET", api+"/"+movable, "", 200).Body.String(), `"folder":"gallery"`) {
		t.Fatal("folder rename")
	}
	tiny := media.New(d, store, localmedia.WebP{}, 1)
	if _, e = tiny.Upload(ctx, media.Upload{Edit: media.Edit{Name: "test"}, MIME: "text/plain"}, bytes.NewBufferString("too much")); e != media.Full {
		t.Fatal(e)
	}
	if e = d.StageMedia(ctx, "interrupted"); e != nil {
		t.Fatal(e)
	}
	if _, e = store.Put(ctx, "interrupted-source", bytes.NewBufferString("x")); e != nil {
		t.Fatal(e)
	}
	if e = s.Recover(ctx); e != nil {
		t.Fatal(e)
	}
	if _, e = root.Stat("interrupted-source"); !os.IsNotExist(e) {
		t.Fatal(e)
	}
	call("buyer", "GET", download, "", 200)
}
