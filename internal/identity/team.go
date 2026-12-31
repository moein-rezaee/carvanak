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
type MemberStatus string

const (
	MemberPending  MemberStatus = "pending"
	MemberActive   MemberStatus = "active"
	MemberDisabled MemberStatus = "disabled"
)

// Status is derived on read. Only registration may open a pending request.
type Member struct {
	Status MemberStatus `json:"status,omitempty"`
	ID     string       `json:"id"`
	Email  string       `json:"email"`
	Role   string       `json:"roleId"`
	Active bool         `json:"active"`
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
	FirstName string  `json:"firstName,omitempty"`
	LastName  string  `json:"lastName,omitempty"`
	JobTitle  *string `json:"jobTitle,omitempty"`
	Email     string  `json:"email,omitempty"`
	Role      string  `json:"role,omitempty"`
	Portrait  *[]byte `json:"portrait,omitempty"`
	Name      string  `json:"name"`
	Phone     string  `json:"phone"`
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
	UpdateMembership(context.Context, Member) error
}
type CredentialWriter interface {
	ReplaceStaffCredential(context.Context, string, Owner) error
}

// MemberChanges also supports the existing atomic create/edit form.
type MemberChanges interface {
	MemberStore
	SaveMemberWithCredential(context.Context, Member, Owner) error
}
type Registration interface {
	CreateColleague(context.Context, Member, Owner, StaffCard) error
}
type RoleStore interface {
	// A nil result without an error means the role does not exist.
	RoleByID(context.Context, string) (*Role, error)
	SaveRole(context.Context, Role, bool, *Role) error
}
type StaffCredentialReader interface {
	StaffCredential(context.Context, string) (string, Owner, error)
}
type StaffSessionIssuer interface {
	StartStaff(context.Context, string, []byte, [32]byte, int64) error
}
type StaffCredentials interface {
	StaffCredentialReader
	StaffSessionIssuer
}

// StaffAccess reads expiry, active membership and current grants in one snapshot.
// A nil scope slice indicates no staff session. An empty slice is authenticated.
type StaffSessions interface {
	StaffAccess(context.Context, [32]byte) (string, []string, error)
}
type AccessLog interface {
	RecordAccess(context.Context, Event) error
}

// Team groups the ports only at HTTP composition time.
type Team interface {
	TeamDirectory(context.Context) (Directory, error)
	ProfileStore
	NoticeStore
	MemberChanges
	Registration
	RoleStore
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
func ManageMember(ctx context.Context, t MemberChanges, m Member, password string) error {
	if password == "" {
		return ChangeMembership(ctx, t, m)
	}
	return writeMember(ctx, t.SaveMemberWithCredential, m, password)
}

func ChangeMembership(ctx context.Context, t MemberStore, m Member) error {
	if uuid.Validate(m.ID) != nil || !normalizeMember(&m) {
		return Invalid
	}
	return t.UpdateMembership(ctx, m)
}

func ChangeStaffPassword(ctx context.Context, t CredentialWriter, id, password string) error {
	if uuid.Validate(id) != nil {
		return Invalid
	}
	o, err := staffPassword(password)
	if err != nil {
		return err
	}
	return t.ReplaceStaffCredential(ctx, id, o)
}

const UnassignedRole = "9ca502ee-2867-4e16-bd8a-9b126342908c"

// CreateAccount starts a user with no delegated module permissions.
func CreateAccount(ctx context.Context, store Registration, first, last, phone, email, password, confirmation string) error {
	return registerMember(ctx, store, first, last, phone, email, password, confirmation, UnassignedRole, nil)
}

type NewPanelMember struct {
	FirstName, LastName, Phone, Email, Password, Confirmation, NextRole string
	JobTitle                                                            *string `json:",omitempty"`
}

func AddPanelMember(ctx context.Context, store Registration, in NewPanelMember) error {
	if !validID(in.NextRole) || in.NextRole == UnassignedRole {
		return Invalid
	}
	return registerMember(ctx, store, in.FirstName, in.LastName, in.Phone, in.Email, in.Password, in.Confirmation, in.NextRole, in.JobTitle)
}
func registerMember(ctx context.Context, store Registration, first, last, phone, email, password, confirmation, role string, title *string) error {
	if !ValidJobTitle(title) {
		return Invalid
	}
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
		strings.IndexFunc(name, unicode.IsControl) >= 0 || len(name) > 150 || utf8.RuneCountInString(name) > 90 || password != confirmation || utf8.RuneCountInString(password) < 12 {
		return Invalid
	}
	return writeMember(ctx, func(c context.Context, m Member, o Owner) error {
		return store.CreateColleague(c, m, o, StaffCard{Name: name, Phone: phone, FirstName: first, LastName: last, JobTitle: title})
	}, Member{Email: email, Active: role != UnassignedRole, Role: role}, password)
}

func normalizeMember(m *Member) bool {
	m.Email = strings.ToLower(strings.TrimSpace(m.Email))
	a, e := mail.ParseAddress(m.Email)
	return e == nil && a.Address == m.Email && len(m.Email) <= 254 && uuid.Validate(m.Role) == nil
}

func staffPassword(password string) (Owner, error) {
	if len(password) < 12 || len(password) > 256 {
		return Owner{}, Invalid
	}
	var o Owner
	o.Salt = make([]byte, 16)
	if _, err := rand.Read(o.Salt); err != nil {
		return Owner{}, err
	}
	o.Hash = derive(password, o.Salt)
	return o, nil
}

func writeMember(ctx context.Context, save func(context.Context, Member, Owner) error, m Member, password string) error {
	if !normalizeMember(&m) {
		return Invalid
	}
	if m.ID == "" {
		m.ID = uuid.NewString()
	} else if uuid.Validate(m.ID) != nil {
		return Invalid
	}
	o, err := staffPassword(password)
	if err != nil {
		return err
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
