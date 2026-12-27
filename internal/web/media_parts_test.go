package web

import (
	"context"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestMediaPartRecovery(t *testing.T) {
	m := mediaParts{parts: make(map[string]*mediaPart)}
	const url = "/api/v1/media?upload=336dff12-fc25-41ee-9381-09776870816b&total=6&part="
	call := func(actor, op, data string, want int) string {
		r := httptest.NewRequest("POST", url+op, strings.NewReader(data))
		w := httptest.NewRecorder()
		m.receive(w, r.WithContext(context.WithValue(r.Context(), workerKey{}, actor)), func(w http.ResponseWriter, r *http.Request) {
			b, e := io.ReadAll(r.Body)
			if e != nil || string(b) != "abcdef" {
				t.Fatal(e, string(b))
			}
			w.WriteHeader(201)
		})
		if w.Code != want {
			t.Fatalf("%s %d", op, w.Code)
		}
		return w.Body.String()
	}
	call("a", "append&offset=0", "abc", 200)
	call("a", "append&offset=0", "abc", 200)
	if !strings.Contains(call("b", "status", "", 200), `"offset":0`) {
		t.Fatal("cross-account leak")
	}
	call("b", "finish", "", 409)
	call("a", "finish", "", 409)
	call("a", "append&offset=5", "f", 409)
	if !strings.Contains(call("a", "status", "", 200), `"offset":3`) {
		t.Fatal("unexpected checkpoint")
	}
	call("a", "append&offset=3", "def", 200)
	call("a", "finish", "", 201)
	call("a", "finish", "", 409)
	call("a", "append&offset=0", "abc", 200)
	call("a", "cancel", "", 204)
	if len(m.parts) != 0 {
		t.Fatal("pending file retained")
	}
}
