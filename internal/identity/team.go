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
type Team interface {
	NoticeReads(context.Context, string) ([]string, error)
	ReadNotices(context.Context, string, []string) error
	StaffCard(context.Context, string) (StaffCard, error)
	SaveStaffCard(context.Context, string, StaffCard) error
	TeamDirectory(context.Context) (Directory, error)
	SaveRole(context.Context, Role, bool) error
	SaveMember(context.Context, Member, Owner) error
	StaffCredential(context.Context, string) (string, Owner, error)
	StartStaff(context.Context, string, []byte, [32]byte, int64) error
	StaffAccess(context.Context, [32]byte) (string, []string, error)
	RecordAccess(context.Context, Event) error
}

func StaffLogin(ctx context.Context, t Team, email, pass string) (string, error) {
	id, o, e := t.StaffCredential(ctx, strings.ToLower(strings.TrimSpace(email)))
	if e != nil || len(pass) > 256 || subtle.ConstantTimeCompare(derive(pass, o.Salt), o.Hash) != 1 {
		return "", Invalid
	}
	token := rand.Text()
	return token, t.StartStaff(ctx, id, o.Hash, sha256.Sum256([]byte(token)), time.Now().Add(12*time.Hour).Unix())
}
func ManageMember(ctx context.Context, t Team, m Member, password string) error {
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
	return t.SaveMember(ctx, m, o)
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
