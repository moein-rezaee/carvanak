package customer

import (
	"context"
	"errors"
	"github.com/google/uuid"
	"strings"
)

// ResolveOrderCustomer runs the ordered lookup and insertion under one lock.
func (s Service) ResolveOrderCustomer(ctx context.Context, in map[string]string, fields []string) (string, error) {
	var id string
	if s.SeparateContacts {
		fields = nil
	} else if len(fields) == 0 {
		fields = []string{"Email", "Phone"}
	}
	err := s.Store.CustomerTransaction(ctx, func(repo Repository) error {
		var rows []Row
		var e error
		if len(fields) > 0 {
			rows, e = repo.Find("Customer", "", "")
		}
		if e != nil {
			return e
		}
		for _, f := range fields {
			if f == "Phone" {
				if strings.TrimSpace(in["phoneNumber"]) == "" {
					continue
				}
				r, e := byPhone(repo, in["phoneNumber"])
				if e != nil {
					return e
				}
				if r != nil {
					id = r.Text("id")
					return nil
				}
				continue
			}
			key := map[string]string{"NationalId": "nationalId", "CustomerCode": "code", "Email": "email", "Name": "firstName"}[f]
			if key == "" || strings.TrimSpace(in[key]) == "" {
				continue
			}
			for _, r := range rows {
				if !strings.EqualFold(strings.TrimSpace(in[key]), r.Text(key)) || f == "Name" && !strings.EqualFold(in["lastName"], r.Text("lastName")) {
					continue
				}
				if id != "" {
					return errors.New("ambiguous customer lookup")
				}
				id = r.Text("id")
			}
			if id != "" {
				return nil
			}
		}
		id = uuid.NewString()
		row := Row{"id": id, "customerType": 1, "normalized": Phone(in["phoneNumber"])}
		if s.SeparateContacts {
			row["profileOrigin"] = "guest"
		}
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
