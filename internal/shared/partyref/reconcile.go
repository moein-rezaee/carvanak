package partyref

import (
	"context"
	"slices"
)

// Reconciliation is scoped to one store and one registered consumer.
// A generation fences changes to either profile, link or previous decision.
type Filter struct {
	After   string `json:"after,omitempty"`
	ID      string `json:"id,omitempty"`
	Party   string `json:"partyId,omitempty"`
	Status  string `json:"status,omitempty"`
	Kind    string `json:"kind,omitempty"`
	Compare bool   `json:"compare,omitempty"`
}

func Statuses() []string { return []string{"linked", "conflict", "broken", "unlinked", "local"} }
func (q Filter) Valid() bool {
	return (q.Status == "" || slices.Contains(Statuses(), q.Status)) && (q.Kind == "" || q.Kind == "person" || q.Kind == "organization")
}

type Comparison struct {
	Local         string `json:"localName"`
	Official      string `json:"officialName"`
	SharedKind    string `json:"partyKind"`
	LocalChanged  bool   `json:"localChanged"`
	SharedChanged bool   `json:"partyChanged"`
}
type Review struct {
	Comparison *Comparison `json:"comparison,omitempty"`
	ID         string      `json:"id"`
	Kind       string      `json:"kind"`
	Party      string      `json:"partyId"`
	Generation int64       `json:"generation"`
	Link       int64       `json:"linkVersion"`
	Shared     int64       `json:"partyVersion"`
	Status     string      `json:"status"`
}
type Page struct {
	Revision int64    `json:"revision"`
	Items    []Review `json:"items"`
	Next     string   `json:"next,omitempty"`
}
type Decision struct {
	ID         string `json:"id"`
	Action     string `json:"action"`
	Generation int64  `json:"generation"`
	Revision   int64  `json:"revision"`
	Request    string `json:"requestId"`
	Party      string `json:"partyId,omitempty"`
	Version    int64  `json:"partyVersion,omitempty"`
	Undo       string `json:"undoOf,omitempty"`
}
type Reconciler interface {
	Query(context.Context, Filter, int64) (Page, error)
	Preview(context.Context, string, int64) (Page, error)
	Decide(context.Context, [32]byte, Decision, Creator) (Review, error)
}

// Never infer identity from contact data or interpret a display name as an
// instruction to overwrite an official name.
func Classify(local, shared Profile, linked string, changedLocal, changedShared, reviewed bool) string {
	if linked == "" {
		if reviewed && !changedLocal {
			return "local"
		}
		return "unlinked"
	}
	if shared.ID != linked || shared.Kind != local.Kind || shared.Version < 1 {
		return "broken"
	}
	if changedLocal && changedShared && local.Name != shared.Name {
		return "conflict"
	}
	return "linked"
}
