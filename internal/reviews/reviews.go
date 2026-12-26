package reviews

import (
	"context"
	"strings"
	"unicode/utf8"
)

type Review struct {
	ID    string `json:"id"`
	Item  string `json:"item"`
	Stars int    `json:"stars"`
	Text  string `json:"text"`
	State string `json:"state"`
}

func (r *Review) Valid() bool {
	r.Text = strings.TrimSpace(r.Text)
	return r.Stars >= 1 && r.Stars <= 5 && r.Text != "" && utf8.RuneCountInString(r.Text) <= 1000 && !strings.ContainsRune(r.Text, 0)
}

type Store interface {
	Opinions(context.Context, string, string) ([]Review, error)
	Submit(context.Context, string, Review) error
	RemoveOpinion(context.Context, string, string) error
	Moderate(context.Context, string, bool) (bool, error)
}
