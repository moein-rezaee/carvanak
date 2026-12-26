package theme

import (
	"context"
	"errors"
	"github.com/google/uuid"
	"regexp"
	"strings"
)

var (
	Invalid  = errors.New("invalid theme")
	Missing  = errors.New("theme missing")
	Conflict = errors.New("theme conflict")
	key      = regexp.MustCompile("^[a-z][a-z0-9-]{0,47}$")
	version  = regexp.MustCompile("^[0-9]{1,6}\\.[0-9]{1,6}\\.[0-9]{1,6}$")
)

const Default = "builtin"

type Manifest struct {
	Key     string   `json:"key"`
	Name    string   `json:"name"`
	Version string   `json:"version"`
	API     int      `json:"api"`
	Assets  []string `json:"assets"`
}
type Info struct {
	ID string `json:"id"`
	Manifest
}
type Bundle struct {
	Info
	Layout, CSS string
}
type State struct {
	Active   string `json:"active"`
	Previous string `json:"previous"`
	Revision int64  `json:"revision"`
	Themes   []Info `json:"themes"`
}
type Store interface {
	Home(context.Context) (Home, error)
	SetHome(context.Context, Home) error
	Themes(context.Context) (State, error)
	Theme(context.Context, string) (Bundle, error)
	AddTheme(context.Context, Bundle) error
	SwitchTheme(context.Context, string, int64) error
}
type Decoder interface{ Decode([]byte) (Bundle, error) }
type View struct{ Name, Lang, Unit, Page, Title string }
type Renderer interface {
	Render(Bundle, View) (string, string, error)
}
type Service struct {
	Store    Store
	Decoder  Decoder
	Renderer Renderer
}

func (s Service) check(b Bundle) error {
	if !key.MatchString(b.Key) || b.Key == Default || !version.MatchString(b.Version) || b.API != 1 || strings.TrimSpace(b.Name) == "" || len(b.Name) > 160 || len(b.Assets) != 1 || b.Assets[0] != "style.css" {
		return Invalid
	}
	for _, lang := range []string{"fa", "en"} {
		for _, page := range []string{"home", "product", "reading"} {
			if _, _, e := s.Renderer.Render(b, View{"Store", lang, "IRR", page, "Title"}); e != nil {
				return Invalid
			}
		}
	}
	return nil
}
func (s Service) Install(c context.Context, data []byte) (Info, error) {
	b, e := s.Decoder.Decode(data)
	if e != nil {
		return Info{}, Invalid
	}
	b.ID = uuid.NewString()
	if e = s.check(b); e != nil {
		return Info{}, e
	}
	return b.Info, s.Store.AddTheme(c, b)
}
func (s Service) Switch(c context.Context, id string, revision int64) error {
	state, e := s.Store.Themes(c)
	if e != nil {
		return e
	}
	if state.Revision != revision {
		return Conflict
	}
	if id == "" {
		id = state.Previous
	}
	if id == "" || id == state.Active {
		return Conflict
	}
	if id != Default {
		b, e := s.Store.Theme(c, id)
		if e != nil {
			return e
		}
		if e = s.check(b); e != nil {
			return e
		}
	}
	return s.Store.SwitchTheme(c, id, revision)
}
