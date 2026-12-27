// Package media owns managed files. Storage keys never come from request paths.
package media

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"io"
	"path"
	"strings"
	"time"
	"unicode"
	"unicode/utf8"

	"github.com/google/uuid"
)

var (
	Invalid  = errors.New("invalid media")
	Missing  = errors.New("missing media")
	Conflict = errors.New("media in use or stale")
	Full     = errors.New("media quota exceeded")
	Large    = errors.New("media too large")
	Busy     = errors.New("media worker busy")
)

const MaxUpload int64 = 64 << 20
const MaxImage int64 = 12 << 20

type File struct {
	ID         string `json:"id"`
	Name       string `json:"name"`
	Folder     string `json:"folder"`
	Alt        string `json:"alt"`
	MIME       string `json:"mime"`
	Public     bool   `json:"public"`
	Size       int64  `json:"size"`
	Thumbnail  int64  `json:"thumbnail"`
	Width      int    `json:"width"`
	Height     int    `json:"height"`
	Revision   int64  `json:"revision"`
	Created    int64  `json:"created"`
	References int    `json:"references"`
	Digest     string `json:"-"`
	Ticket     string `json:"-"`
	Author     string `json:"-"`
}
type Edit struct {
	Name     string `json:"name"`
	Folder   string `json:"folder"`
	Alt      string `json:"alt"`
	Public   bool   `json:"public"`
	Revision int64  `json:"revision"`
}
type Query struct {
	Folder, Search string
	Unused, Images bool
	Offset         int
}
type Page struct {
	Files   []File   `json:"files"`
	Folders []string `json:"folders"`
	Used    int64    `json:"used"`
	Quota   int64    `json:"quota"`
	Total   int      `json:"total"`
}
type Repository interface {
	OrganizeMedia(context.Context, Organization) error
	StageMedia(context.Context, string) error
	PendingMedia(context.Context) ([]string, error)
	ForgetMedia(context.Context, string) error
	PublishMedia(context.Context, File, int64) (File, error)
	MediaFile(context.Context, string) (File, error)
	MediaPage(context.Context, Query) (Page, error)
	EditMedia(context.Context, string, Edit) error
	RetireMedia(context.Context, string, int64) error
}
type Reader interface {
	io.ReadSeeker
	io.Closer
}
type Storage interface {
	Put(context.Context, string, io.Reader) (int64, error)
	Open(context.Context, string) (Reader, error)
	Remove(context.Context, string) error
}
type Image struct {
	Main, Thumb   io.Reader
	Width, Height int
}
type Processor interface {
	Process(context.Context, io.ReadSeeker) (Image, error)
}
type Service struct {
	repo      Repository
	storage   Storage
	processor Processor
	quota     int64
	slots     chan struct{}
}

func New(repo Repository, storage Storage, images Processor, quota int64) *Service {
	return &Service{repo, storage, images, quota, make(chan struct{}, 1)}
}
func clean(s string, n int) bool {
	return utf8.ValidString(s) && utf8.RuneCountInString(s) <= n && strings.IndexFunc(s, unicode.IsControl) < 0
}
func folder(s string) bool {
	return s == "" || clean(s, 180) && !strings.Contains(s, "\\") && !strings.HasPrefix(s, "/") && path.Clean(s) == s && s != "." && s != ".." && !strings.HasPrefix(s, "../")
}
func (v *Edit) validate() error {
	v.Name = strings.TrimSpace(v.Name)
	v.Alt = strings.TrimSpace(v.Alt)
	v.Folder = strings.TrimSpace(v.Folder)
	if v.Name == "" || v.Name == "." || v.Name == ".." || !clean(v.Name, 180) || strings.ContainsAny(v.Name, "/\\") || !folder(v.Folder) || !clean(v.Alt, 300) {
		return Invalid
	}
	return nil
}
func (s *Service) List(ctx context.Context, q Query) (Page, error) {
	if q.Offset < 0 || !folder(q.Folder) || !clean(q.Search, 120) {
		return Page{}, Invalid
	}
	p, e := s.repo.MediaPage(ctx, q)
	p.Quota = s.quota
	return p, e
}
func (s *Service) Edit(ctx context.Context, id string, v Edit) error {
	if v.validate() != nil || v.Revision < 1 {
		return Invalid
	}
	return s.repo.EditMedia(ctx, id, v)
}
func (s *Service) clean(ctx context.Context, id string) error {
	for _, suffix := range []string{"-source", "-thumb", ""} {
		if e := s.storage.Remove(ctx, id+suffix); e != nil {
			return e
		}
	}
	return s.repo.ForgetMedia(ctx, id)
}

// Recover is called once before accepting requests. Uncommitted files are never served.
func (s *Service) Recover(ctx context.Context) error {
	ids, e := s.repo.PendingMedia(ctx)
	if e != nil {
		return e
	}
	for _, id := range ids {
		if e = s.clean(ctx, id); e != nil {
			return e
		}
	}
	return nil
}
func (s *Service) Delete(ctx context.Context, id string, rev int64) error {
	if rev < 1 {
		return Invalid
	}
	if e := s.repo.RetireMedia(ctx, id, rev); e != nil {
		return e
	}
	return s.clean(context.WithoutCancel(ctx), id)
}
func (s *Service) Open(ctx context.Context, id string, thumb, owner bool, ticket string) (File, Reader, error) {
	f, e := s.repo.MediaFile(ctx, id)
	if e != nil {
		return f, nil, e
	}
	if ticket != f.Ticket || !owner && !f.Public && ticket == "" || thumb && f.Thumbnail == 0 {
		return File{}, nil, Missing
	}
	if thumb {
		id += "-thumb"
	}
	r, e := s.storage.Open(ctx, id)
	return f, r, e
}

type Upload struct {
	Edit
	MIME, Ticket, Author string
}

func (s *Service) Upload(ctx context.Context, v Upload, src io.Reader) (File, error) {
	if v.validate() != nil || v.Ticket != "" && (v.Public || v.Author == "") {
		return File{}, Invalid
	}
	select {
	case s.slots <- struct{}{}:
		defer func() { <-s.slots }()
	default:
		return File{}, Busy
	}
	f := File{ID: "m_" + uuid.NewString(), Name: v.Name, Alt: v.Alt, Folder: v.Folder, Public: v.Public, MIME: v.MIME, Ticket: v.Ticket, Author: v.Author, Created: time.Now().Unix(), Revision: 1}
	image := strings.HasPrefix(v.MIME, "image/")
	limit := MaxUpload
	key := f.ID
	if image {
		limit = MaxImage
		key += "-source"
	}
	if e := s.repo.StageMedia(ctx, f.ID); e != nil {
		return File{}, e
	}
	committed := false
	defer func() {
		if !committed {
			_ = s.clean(context.WithoutCancel(ctx), f.ID)
		}
	}()
	hash := sha256.New()
	size, e := s.storage.Put(ctx, key, io.TeeReader(io.LimitReader(src, limit+1), hash))
	if e != nil {
		return File{}, e
	}
	if size == 0 {
		return File{}, Invalid
	}
	if size > limit {
		return File{}, Large
	}
	f.Size = size
	f.Digest = hex.EncodeToString(hash.Sum(nil))
	if image {
		r, err := s.storage.Open(ctx, key)
		if err != nil {
			return File{}, err
		}
		img, err := s.processor.Process(ctx, r)
		r.Close()
		if err != nil {
			return File{}, err
		}
		f.Width = img.Width
		f.Height = img.Height
		f.MIME = "image/webp"
		if f.Size, e = s.storage.Put(ctx, f.ID, img.Main); e != nil {
			return File{}, e
		}
		if f.Thumbnail, e = s.storage.Put(ctx, f.ID+"-thumb", img.Thumb); e != nil {
			return File{}, e
		}
		if e = s.storage.Remove(ctx, key); e != nil {
			return File{}, e
		}
	}
	result, e := s.repo.PublishMedia(ctx, f, s.quota)
	committed = e == nil && result.ID == f.ID
	return result, e
}
func (s *Service) Info(ctx context.Context, id string) (File, error) {
	f, e := s.repo.MediaFile(ctx, id)
	if f.Ticket != "" {
		return File{}, Missing
	}
	return f, e
}

type Organization struct {
	Action      string `json:"action"`
	Source      string `json:"source"`
	Destination string `json:"destination"`
	Files       []struct {
		ID       string `json:"id"`
		Revision int64  `json:"revision"`
	} `json:"files"`
}

func (s *Service) Organize(ctx context.Context, v Organization) error {
	a, b := v.Source, v.Destination
	if !folder(a) || !folder(b) || strings.TrimSpace(a) != a || strings.TrimSpace(b) != b {
		return Invalid
	}
	switch v.Action {
	case "move":
		if len(v.Files) < 1 || len(v.Files) > 30 || a != "" {
			return Invalid
		}
	case "create":
		if a != "" || b == "" {
			return Invalid
		}
	case "rename":
		if a == "" || b == "" || strings.HasPrefix(b+"/", a+"/") {
			return Invalid
		}
	case "remove":
		if a == "" || b != "" {
			return Invalid
		}
	default:
		return Invalid
	}
	if v.Action != "move" && len(v.Files) > 0 {
		return Invalid
	}
	return s.repo.OrganizeMedia(ctx, v)
}
