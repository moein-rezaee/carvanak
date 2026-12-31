package customer

import (
	"context"

	"github.com/google/uuid"
	"strings"
)

// Anonymous contact data never identifies a previous buyer.
func (s Service) ResolveOrderCustomer(ctx context.Context, in map[string]string, _ []string) (string, error) {
	id := uuid.NewString()
	err := s.Store.CustomerTransaction(ctx, func(repo Repository) error {
		row := Row{"id": id, "customerType": 1, "normalized": Phone(in["phoneNumber"]), "profileOrigin": "guest"}
		var e error
		for _, k := range []string{"firstName", "lastName", "phoneNumber", "nationalId", "code", "email"} {
			row[k] = strings.TrimSpace(in[k])
		}
		if e = repo.Save("Customer", row); e != nil {
			return e
		}
		if strings.TrimSpace(in["address"]) != "" {
			return repo.Save("Address", Row{"id": uuid.NewString(), "customerId": id, "address": in["address"], "city": in["city"], "province": in["province"], "postalCode": in["postalCode"], "title": "main", "isMain": true})
		}
		return nil
	})
	return id, err
}
