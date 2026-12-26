// Package ratings owns scores independently of target domains and review text.
package ratings

import "context"

type Target struct {
	Kind string `json:"kind"`
	Key  string `json:"key"`
}
type Vote struct {
	Target
	ID    string `json:"id"`
	Stars int    `json:"stars"`
	State string `json:"state"`
}
type Summary struct {
	Count   int     `json:"count"`
	Average float64 `json:"average"`
	Mine    *Vote   `json:"mine"`
}
type Store interface {
	Score(context.Context, Target, string) (Summary, error)
	Rate(context.Context, Target, string, int) error
	Withdraw(context.Context, Target, string) error
	PendingRatings(context.Context, string) ([]Vote, error)
	DecideRating(context.Context, string, bool) (bool, error)
}
type Resolver func(context.Context, string) (string, error)
type Service struct {
	Store   Store
	Targets map[string]Resolver
}

func Valid(stars int) bool { return stars >= 1 && stars <= 5 }
