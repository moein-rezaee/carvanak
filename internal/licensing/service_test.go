package licensing

import (
	"testing"
	"time"
)

func TestRules(t *testing.T) {
	now := time.Now().UTC()
	v := License{Status: "Active"}
	c := Command{Features: " B, a, B ,,foo.bar "}
	if e := v.change("amend", c, now); e != nil || v.Features != "a,b,foo.bar" {
		t.Fatal(e, v)
	}
	for _, f := range []string{" , ", "a/b", "a b"} {
		c.Features = f
		if v.change("amend", c, now) == nil {
			t.Fatal(f)
		}
	}
	c.Reason = "test"
	for _, op := range []string{"suspend", "suspend", "resume", "revoke", "revoke"} {
		if e := v.change(op, c, now); e != nil {
			t.Fatal(e)
		}
	}
	for _, op := range []string{"renew", "resume", "suspend", "unbind", "amend"} {
		if v.change(op, c, now) == nil {
			t.Fatal(op)
		}
	}
}
