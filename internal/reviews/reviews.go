package reviews

import (
	"context"
	"strings"
	"unicode/utf8"
)

type Review struct {
	Subject string `json:"-"`
	Reply   string `json:"reply,omitempty"`
	Author  string `json:"author,omitempty"`
	ID      string `json:"id"`
	Item    string `json:"item"`

	Text  string `json:"text"`
	State string `json:"state"`
}

func (r *Review) Valid() bool {
	r.Text = strings.TrimSpace(r.Text)
	return r.Text != "" && utf8.RuneCountInString(r.Text) <= 1000 && !strings.ContainsRune(r.Text, 0)
}

type Store interface {
	ReplyPending(context.Context, string, string) (bool, error)
	PendingOpinions(context.Context, string) ([]Review, error)
	ModerateWithReply(context.Context, string, bool, string) (bool, error)
	Opinions(context.Context, string, string) ([]Review, error)
	Submit(context.Context, string, Review) error
	RemoveOpinion(context.Context, string, string) error
	Moderate(context.Context, string, bool) (bool, error)
}
