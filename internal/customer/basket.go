package customer

import (
	"context"
	"github.com/google/uuid"
	"strings"
)

func (s Service) DisplayNames(ctx context.Context, subjects []string) (map[string]string, error) {
	names := map[string]string{}
	if s.Store == nil || len(subjects) == 0 {
		return names, nil
	}
	err := s.Store.CustomerTransaction(ctx, func(repo Repository) error {
		for _, subject := range subjects {
			if _, ok := names[subject]; ok || subject == "" {
				continue
			}
			r, e := personalProfile(repo, subject)
			if e != nil {
				return e
			}
			if r != nil {
				names[subject] = strings.TrimSpace(r.Text("firstName") + " " + r.Text("lastName"))
			}
		}
		return nil
	})
	return names, err
}

// A personal record is accessible only through a verified shop-local IAM subject.
func personalProfile(repo Repository, subject string) (Row, error) {
	id, err := uuid.Parse(subject)
	if err != nil || id.Version() != 4 || id.Variant() != uuid.RFC4122 || id.String() != subject {
		return nil, nil
	}
	rows, err := repo.Find("Customer", "subjectId", subject)
	if err != nil || len(rows) == 0 {
		return nil, err
	}
	if len(rows) != 1 || rows[0].Text("profileOrigin") != "self" {
		return nil, bad("validation_error", "Profile requires explicit reconciliation.")
	}
	return rows[0], nil
}

// BasketProfile uses the same ownership boundary as Me.
func (s Service) BasketProfile(ctx context.Context, subject string) (id string, ids []string, err error) {
	if subject == "" {
		return
	}
	err = s.Store.CustomerTransaction(ctx, func(repo Repository) error {
		r, e := personalProfile(repo, subject)
		if e != nil || r == nil {
			return e
		}
		id = r.Text("id")
		rows, e := repo.Find("Address", "customerId", id)
		if e != nil {
			return e
		}
		for _, a := range rows {
			ids = append(ids, a.Text("id"))
		}
		return nil
	})
	return
}

func (s Service) CustomerExists(ctx context.Context, id string) (bool, error) {
	found := false
	err := s.Store.CustomerTransaction(ctx, func(r Repository) error { rows, e := r.Find("Customer", "id", id); found = len(rows) > 0; return e })
	return found, err
}

func (s Service) TicketSubject(ctx context.Context, id string) (subject string, err error) {
	err = s.Store.CustomerTransaction(ctx, func(repo Repository) error {
		r, e := one(repo, "Customer", "id", id)
		if e == nil && r != nil {
			subject = r.Text("subjectId")
		}
		return e
	})
	return
}
