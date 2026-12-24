package ticketing

import (
	"testing"
	"time"
)

func TestLifecycle(t *testing.T) {
	now := time.Now().UTC()
	x := Ticket{Status: Support}
	do := func(op string, staff, note bool, want string, err error) {
		t.Helper()
		now = now.Add(time.Minute)
		_, e := x.Apply(Actor{ID: "actor", Staff: staff}, Command{Action: op, Body: "text", Internal: note}, now)
		if e != err || x.Status != want {
			t.Fatal(op, x, e)
		}
	}
	do("reply", true, true, Support, nil)
	do("reply", true, false, Customer, nil)
	do("resolve", false, false, Resolved, nil)
	at := x.ResolvedAt
	do("resolve", true, false, Resolved, nil)
	do("reply", true, false, Resolved, nil)
	if at != x.ResolvedAt {
		t.Fatal("changed resolution")
	}
	do("reply", false, false, Support, nil)
	if x.ResolvedAt != nil {
		t.Fatal("still resolved")
	}
	do("reopen", false, false, Support, InvalidState)
	do("close", false, false, Closed, nil)
	end := x.ClosedAt
	do("close", true, false, Closed, nil)
	if end != x.ClosedAt {
		t.Fatal("changed close time")
	}
	for _, op := range []string{"reply", "assign", "release", "triage", "resolve"} {
		do(op, true, false, Closed, IsClosed)
	}
	do("reopen", true, false, "Open", nil)
	if x.ClosedAt != nil || x.ResolvedAt != nil {
		t.Fatal(x)
	}
}
