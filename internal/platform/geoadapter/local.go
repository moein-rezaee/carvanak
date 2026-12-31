// Package geoadapter connects the legacy API to a transaction-local directory.
package geoadapter

import (
	"carvanak/internal/customer"
	"carvanak/internal/shared/geography"
	"errors"
)

type bridge struct{ customer.Repository }

func (b bridge) Referenced(id string) (bool, error) {
	rows, e := b.Find("Address", "cityId", id)
	return len(rows) > 0, e
}

type Local struct{}

func service(r customer.Repository) geography.Service[customer.Row] {
	return geography.Service[customer.Row]{Store: bridge{r}}
}
func translate[T any](v T, e error) (T, error) {
	var f geography.Fault
	if errors.As(e, &f) {
		code := "validation_error"
		if errors.Is(e, geography.ErrInUse) {
			code = "location_in_use"
		}
		if f.Status == 404 {
			code = "not_found"
		}
		return v, customer.Fault{Status: f.Status, Code: code, Detail: f.Detail}
	}
	return v, e
}
func (Local) Rows(r customer.Repository, k, a, id string) ([]customer.Row, error) {
	return translate(service(r).Rows(k, a, id))
}
func (Local) Project(r customer.Repository, k string, x customer.Row) (customer.Row, error) {
	return translate(service(r).Project(k, x))
}
func (Local) Change(r customer.Repository, k, a, id string, x customer.Row, legacy bool) (customer.Row, error) {
	s := service(r)
	s.LegacyParents = legacy
	return translate(s.Change(k, a, id, x))
}
