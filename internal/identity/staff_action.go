package identity

import (
	"bytes"
	"context"
	"image/jpeg"
	"strings"
	"unicode"
	"unicode/utf8"

	"github.com/google/uuid"
)

func ValidJobTitle(title *string) bool {
	if title == nil {
		return true
	}
	return strings.TrimSpace(*title) == *title && utf8.RuneCountInString(*title) <= 100 && strings.IndexFunc(*title, func(r rune) bool {
		return unicode.IsControl(r) || r == utf8.RuneError || unicode.Is(unicode.Cf, r) && r != 0x200c
	}) < 0
}

type StaffAction struct {
	JobTitle                       *string `json:"jobTitle,omitempty"`
	Actor                          string  `json:"-"` // Authenticated principal, never a request field.
	Portrait                       *[]byte
	ID, Action, Status, NextStatus string
	RoleID, NextRole               string
	Name, Phone                    string
	Password, Confirmation         string
}
type StaffActionStore interface {
	ApplyStaffAction(context.Context, StaffAction, Owner) error
}

func ActOnStaff(ctx context.Context, s StaffActionStore, a StaffAction) error {
	if !validID(a.ID) || !validID(a.RoleID) || (a.Status != "active" && a.Status != "disabled" && a.Status != "pending") {
		return Invalid
	}
	var secret Owner
	switch a.Action {
	case "profile":
		if a.NextStatus != "" && !(a.Status == "active" && a.NextStatus == "disabled" || a.Status == "disabled" && a.NextStatus == "active" && a.RoleID != UnassignedRole) {
			return Invalid
		}
		if !ValidatePanelCard(&a) {
			return Invalid
		}
	case "password":
		if utf8.RuneCountInString(a.Password) < 12 || a.Password != a.Confirmation || a.Status == "pending" {
			return Invalid
		}
		var err error
		secret, err = staffPassword(a.Password)
		if err != nil {
			return err
		}
	case "suspend":
		if a.Status != "active" {
			return Invalid
		}
	case "approve", "activate", "role":
		if (a.Action == "approve" && a.Status != "pending") || (a.Action == "activate" && a.Status != "disabled") || (a.Action == "role" && a.Status == "pending") || !validID(a.NextRole) || (a.Action == "role" && a.NextRole == a.RoleID) || a.NextRole == UnassignedRole {
			return Invalid
		}
	default:
		return Invalid
	}
	a.Password = ""
	a.Confirmation = ""
	return s.ApplyStaffAction(ctx, a, secret)
}

func validID(s string) bool {
	u, e := uuid.Parse(s)
	return e == nil && u.String() == s && u != uuid.Nil
}
func ValidatePanelCard(a *StaffAction) bool {
	a.Name = strings.TrimSpace(a.Name)
	a.Phone = strings.Map(func(r rune) rune {
		if r >= '۰' && r <= '۹' {
			return r - '۰' + '0'
		}
		if r >= '٠' && r <= '٩' {
			return r - '٠' + '0'
		}
		return r
	}, strings.TrimSpace(a.Phone))
	if strings.IndexFunc(a.Name, unicode.IsLetter) < 0 || strings.IndexFunc(a.Name, unicode.IsControl) >= 0 || utf8.RuneCountInString(a.Name) > 90 {
		return false
	}
	if a.Phone != "" && (len(a.Phone) != 11 || !strings.HasPrefix(a.Phone, "09") || strings.Trim(a.Phone, "0123456789") != "") {
		return false
	}
	if a.Portrait != nil && len(*a.Portrait) > 0 {
		raw := *a.Portrait
		if len(raw) > 128*1024 {
			return false
		}
		cfg, e := jpeg.DecodeConfig(bytes.NewReader(raw))
		if e != nil || cfg.Width != cfg.Height || cfg.Width > 320 {
			return false
		}
		img, e := jpeg.Decode(bytes.NewReader(raw))
		if e != nil {
			return false
		}
		var b bytes.Buffer
		if jpeg.Encode(&b, img, &jpeg.Options{Quality: 86}) != nil || b.Len() > 128*1024 {
			return false
		}
		*a.Portrait = b.Bytes()
	}
	return true
}
