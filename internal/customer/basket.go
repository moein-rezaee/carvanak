package customer

import (
	"context"
	"strings"
)

func (s Service) DisplayNames(ctx context.Context, phones []string) (map[string]string, error) {
	names := map[string]string{}
	if s.Store == nil || len(phones) == 0 {
		return names, nil
	}
	err := s.Store.CustomerTransaction(ctx, func(repo Repository) error {
		for _, phone := range phones {
			if _, ok := names[phone]; ok || phone == "" {
				continue
			}
			r, e := personalProfile(repo, phone, s.SeparateContacts)
			if e != nil {
				return e
			}
			if r != nil {
				names[phone] = strings.TrimSpace(r.Text("firstName") + " " + r.Text("lastName"))
			}
		}
		return nil
	})
	return names, err
}

// Only self-enrollment establishes a local login. No lookup through secondary
// contacts. Historical rows without provenance need explicit reconciliation.
func personalProfile(repo Repository, phone string, separate bool) (Row, error) {
	if !separate {
		return byPhone(repo, phone)
	}
	key := Phone(phone)
	if key == "" {
		return nil, nil
	}
	rows, err := repo.Find("Customer", "normalized", key)
	if err != nil {
		return nil, err
	}
	var profile Row
	for _, row := range rows {
		switch row.Text("profileOrigin") {
		case "directory", "guest":
			continue
		case "self":
			if profile == nil {
				profile = row
				continue
			}
		}
		return nil, bad("validation_error", "Profile requires explicit reconciliation.")
	}
	return profile, nil
}

// BasketProfile uses the same ownership boundary as Me.
func (s Service) BasketProfile(ctx context.Context, phone string) (id string, ids []string, err error) {
	if phone == "" {
		return
	}
	err = s.Store.CustomerTransaction(ctx, func(repo Repository) error {
		r, e := personalProfile(repo, phone, s.SeparateContacts)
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

func (s Service) TicketPhone(ctx context.Context, id string) (phone string, err error) {
	err = s.Store.CustomerTransaction(ctx, func(repo Repository) error {
		r, e := one(repo, "Customer", "id", id)
		if e == nil && r != nil {
			phone = r.Text("normalized")
		}
		return e
	})
	return
}
