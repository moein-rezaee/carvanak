// Package accessmanager projects IAM data for the management plugin. IAM alone
// owns assignments, grant validation, concurrency control and persistence.
package accessmanager

import (
	"context"
	"slices"
)

type Role struct {
	ID      string   `json:"id"`
	Name    string   `json:"name"`
	Scopes  []string `json:"scopes"`
	Members int      `json:"members"`
}
type Directory struct {
	Roles     []Role   `json:"roles"`
	Available []string `json:"available"`
}
type Source interface {
	Roles(context.Context) ([]Role, []string, error)
}

func List(ctx context.Context, s Source, available []string) (Directory, error) {
	roles, assignments, err := s.Roles(ctx)
	if err != nil {
		return Directory{}, err
	}
	counts := map[string]int{}
	for _, id := range assignments {
		counts[id]++
	}
	for i, r := range roles {
		roles[i].Members = counts[r.ID]
	}
	slices.Sort(available)
	return Directory{roles, slices.Compact(available)}, nil
}
