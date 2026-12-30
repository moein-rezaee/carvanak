package users

import (
	"context"
	"strings"
	"testing"
)

type captureDirectory struct{ calls int }

func (d *captureDirectory) ListMembers(_ context.Context, q Query) (Page, error) {
	d.calls++
	return Page{}, nil
}

func TestDirectoryFilters(t *testing.T) {
	d := new(captureDirectory)
	valid := Query{Page: 1, Size: 10, Search: strings.Repeat("آ", 256), Roles: []string{"اپراتور"}, Statuses: []string{"pending", "active", "disabled"}, Sort: []string{"name", "-role", "status", "-phone", "email"}}
	if _, err := List(t.Context(), d, valid); err != nil || d.calls != 1 {
		t.Fatal(err)
	}
	for _, change := range []func(*Query){
		func(q *Query) { q.Page = 1000001 }, func(q *Query) { q.Size = 11 }, func(q *Query) { q.Search += "a" },
		func(q *Query) { q.Roles = []string{" "} }, func(q *Query) { q.Roles = []string{strings.Repeat("آ", 76)} },
		func(q *Query) { q.Statuses = []string{"pending", "pending"} }, func(q *Query) { q.Statuses = []string{"deleted"} },
		func(q *Query) { q.Sort = []string{"role", "-role"} }, func(q *Query) { q.Sort = []string{"password"} },
	} {
		q := valid
		change(&q)
		if _, err := List(t.Context(), d, q); err != ErrQuery || d.calls != 1 {
			t.Errorf("invalid query reached directory: %+v", q)
		}
	}
}
