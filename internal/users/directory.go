// Package users owns the panel directory use case. IAM owns all records.
package users

import (
	"context"
	"errors"
	"slices"
	"strings"
)

type RoleOption struct {
	Value string `json:"value"`
	Label string `json:"label"`
}
type Member struct {
	Thumbnail []byte `json:"thumbnail,omitempty"`
	RoleID    string `json:"roleId,omitempty"`
	ID        string `json:"id"`
	Name      string `json:"name"`
	Email     string `json:"email"`
	Phone     string `json:"phone"`
	Role      string `json:"role"`
	Status    string `json:"status"`
}
type Page struct {
	Assignable []RoleOption `json:"assignable"`
	Rows       []Member     `json:"rows"`
	Total      int          `json:"total"`
	Roles      []string     `json:"roles"`
}
type Query struct {
	ID                    string
	Search                string
	Roles, Statuses, Sort []string
	Page, Size            int
}
type Directory interface {
	ListMembers(context.Context, Query) (Page, error)
}

var ErrQuery = errors.New("invalid directory query")

func List(ctx context.Context, d Directory, q Query) (Page, error) {
	q.Search = strings.TrimSpace(q.Search)
	if len(q.Search) > 512 || q.Page < 1 || q.Page > 1000000 || !slices.Contains([]int{10, 25, 50}, q.Size) || len(q.Sort) > 5 || len(q.Roles) > 100 || len(q.Statuses) > 3 {
		return Page{}, ErrQuery
	}
	for _, s := range q.Statuses {
		if s != "pending" && s != "active" && s != "disabled" {
			return Page{}, ErrQuery
		}
	}
	for _, s := range q.Sort {
		if !slices.Contains([]string{"name", "email", "phone", "role", "status"}, strings.TrimPrefix(s, "-")) {
			return Page{}, ErrQuery
		}
	}
	return d.ListMembers(ctx, q)
}
