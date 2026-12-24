package customer

import "context"

// BasketProfile resolves ownership using the same verified phone as Me.
func (s Service) BasketProfile(ctx context.Context, phone string) (id string, ids []string, err error) {
	if phone == "" {
		return
	}
	err = s.Store.CustomerTransaction(ctx, func(repo Repository) error {
		r, e := byPhone(repo, phone)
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
