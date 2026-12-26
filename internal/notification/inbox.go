package notification

import "context"

type Notice struct {
	ID   string `json:"id"`
	Kind string `json:"kind"`
	Body string `json:"body"`
	Read bool   `json:"read"`
	At   int64  `json:"at"`
}
type Channels struct {
	SMS  bool `json:"sms"`
	Push bool `json:"push"`
}
type Inbox interface {
	Channels(context.Context, string) (Channels, error)
	SetChannels(context.Context, string, Channels) error
	Notify(context.Context, string, string, string) error
	Notices(context.Context, string, int) ([]Notice, bool, error)
	ReadNotice(context.Context, string, string) (bool, error)
	SetInbox(context.Context, string, bool) error
}
