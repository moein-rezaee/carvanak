package plugins

import (
	"encoding/json"
	"errors"
	"testing"
)

func TestExchangeFrames(t *testing.T) {
	x := exchange{call: func(port string, raw json.RawMessage) (any, error) {
		if port != "read" || string(raw) != "42" {
			t.Fatal("unexpected port")
		}
		return true, nil
	}}
	for _, s := range []string{`{"port":"read",`, `"args":42}` + "\n"} {
		if _, err := x.Write([]byte(s)); err != nil {
			t.Fatal(err)
		}
	}
	if x.input.String() != "true\n" {
		t.Fatal("missing port result")
	}
	x.input.Reset()
	if _, err := x.Write([]byte("{\"result\":42}\n")); err != nil || string(x.result) != "42" {
		t.Fatal("invalid result")
	}
	if _, err := x.Write([]byte("{\"result\":43}\n")); !errors.Is(err, ErrInvalid) {
		t.Fatal("accepted duplicate result")
	}
}
func TestExchangeRejectsInvalidCalls(t *testing.T) {
	for _, s := range []string{`{}`, `{"args":1,"result":true}`, `{"port":"delete","args":1,"result":true}`, `{"port":"read"}`, `{"result":1}{"result":2}`} {
		x := exchange{call: func(string, json.RawMessage) (any, error) { t.Fatal("unexpected call"); return nil, nil }}
		if _, err := x.Write([]byte(s + "\n")); !errors.Is(err, ErrInvalid) {
			t.Fatal(s)
		}
	}
	x := exchange{call: func(string, json.RawMessage) (any, error) { return nil, ErrForbidden }}
	if _, err := x.Write([]byte("{\"port\":\"write\",\"args\":1}\n")); !errors.Is(err, ErrForbidden) {
		t.Fatal(err)
	}
	if _, err := x.Write([]byte("{\"result\":true}\n")); !errors.Is(err, ErrForbidden) {
		t.Fatal("guest suppressed port failure")
	}
}
