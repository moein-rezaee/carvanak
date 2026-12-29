package identity

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"github.com/google/uuid"
	"net/mail"
	"strings"
	"time"
	"unicode"
	"unicode/utf8"
)

type Role struct {
	ID     string   `json:"id"`
	Name   string   `json:"name"`
	Scopes []string `json:"scopes"`
}
type Member struct {
	ID     string `json:"id"`
	Email  string `json:"email"`
	Role   string `json:"roleId"`
	Active bool   `json:"active"`
}
type Event struct {
	Actor     string `json:"actor"`
	Operation string `json:"operation"`
	Status    int    `json:"status"`
	At        int64  `json:"at"`
}
type Directory struct {
	Events []Event `json:"events"`

	Roles   []Role   `json:"roles"`
	Members []Member `json:"members"`
}
type StaffCard struct {
	Email    string  `json:"email,omitempty"`
	Role     string  `json:"role,omitempty"`
	Portrait *[]byte `json:"portrait,omitempty"`
	Name     string  `json:"name"`
	Phone    string  `json:"phone"`
}
type NoticeStore interface {
	NoticeReads(context.Context, string) ([]string, error)
	ReadNotices(context.Context, string, []string) error
}
type ProfileStore interface {
	StaffCard(context.Context, string) (StaffCard, error)
	SaveStaffCard(context.Context, string, StaffCard) error
}
type MemberStore interface {
	SaveMember(context.Context, Member, Owner) error
}
type Registration interface {
	CreateColleague(context.Context, Member, Owner, string, string) error
}
type RoleStore interface {
	TeamDirectory(context.Context) (Directory, error)
	SaveRole(context.Context, Role, bool) error
}
type StaffCredentials interface {
	StaffCredential(context.Context, string) (string, Owner, error)
	StartStaff(context.Context, string, []byte, [32]byte, int64) error
}
type StaffSessions interface {
	StaffAccess(context.Context, [32]byte) (string, []string, error)
}
type AccessLog interface {
	RecordAccess(context.Context, Event) error
}

// Team groups the ports only at HTTP composition time.
type Team interface {
	ProfileStore
	NoticeStore
	MemberStore
	Registration
	RoleStore
	StaffCredentials
	StaffSessions
	AccessLog
}

func StaffLogin(ctx context.Context, t StaffCredentials, email, pass string) (string, error) {
	id, o, e := t.StaffCredential(ctx, strings.ToLower(strings.TrimSpace(email)))
	if e != nil || len(pass) > 256 || subtle.ConstantTimeCompare(derive(pass, o.Salt), o.Hash) != 1 {
		return "", Invalid
	}
	token := rand.Text()
	return token, t.StartStaff(ctx, id, o.Hash, sha256.Sum256([]byte(token)), time.Now().Add(12*time.Hour).Unix())
}
func ManageMember(ctx context.Context, t MemberStore, m Member, password string) error {
	return writeMember(ctx, t.SaveMember, m, password)
}

const UnassignedRole = "9ca502ee-2867-4e16-bd8a-9b126342908c"

// CreateAccount starts a user with no delegated module permissions.
func CreateAccount(ctx context.Context, store Registration, first, last, phone, email, password, confirmation string) error {
	first, last = strings.TrimSpace(first), strings.TrimSpace(last)
	name := first + " " + last
	phone = strings.Map(func(r rune) rune {
		switch {
		case r >= '۰' && r <= '۹':
			return r - '۰' + '0'
		case r >= '٠' && r <= '٩':
			return r - '٠' + '0'
		}
		return r
	}, strings.TrimSpace(phone))
	if len(phone) != 11 || !strings.HasPrefix(phone, "09") || strings.Trim(phone, "0123456789") != "" {
		return Invalid
	}
	if strings.IndexFunc(first, unicode.IsLetter) < 0 || strings.IndexFunc(last, unicode.IsLetter) < 0 ||
		strings.IndexFunc(name, unicode.IsControl) >= 0 || len(name) > 150 || password != confirmation || utf8.RuneCountInString(password) < 12 {
		return Invalid
	}
	return writeMember(ctx, func(c context.Context, m Member, o Owner) error {
		return store.CreateColleague(c, m, o, name, phone)
	}, Member{Email: email, Active: false, Role: UnassignedRole}, password)
}

func writeMember(ctx context.Context, save func(context.Context, Member, Owner) error, m Member, password string) error {
	m.Email = strings.ToLower(strings.TrimSpace(m.Email))
	a, e := mail.ParseAddress(m.Email)
	if e != nil || a.Address != m.Email || len(m.Email) > 254 || uuid.Validate(m.Role) != nil {
		return Invalid
	}
	if m.ID == "" {
		if password == "" {
			return Invalid
		}
		m.ID = uuid.NewString()
	} else if uuid.Validate(m.ID) != nil {
		return Invalid
	}
	var o Owner
	if password != "" {
		if len(password) < 12 || len(password) > 256 {
			return Invalid
		}
		o.Salt = make([]byte, 16)
		rand.Read(o.Salt)
		o.Hash = derive(password, o.Salt)
	}
	return save(ctx, m, o)
}

// Candidate exposes only the identity needed to delegate work.
type Candidate struct {
	ID    string `json:"id"`
	Name  string `json:"name"`
	Label string `json:"label"`
}
type Candidates interface {
	EligibleStaff(context.Context, string, string) ([]Candidate, error)
}
