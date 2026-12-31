// Package geostore implements the directory port over one shop transaction.
// Historical physical names keep old readers and backups usable.
package geostore

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"strings"
)

const (
	Country  = "customer_countries"
	Province = "customer_provinces"
	City     = "customer_cities"
)

func Table(kind string) string {
	switch kind {
	case "Country":
		return Country
	case "Province":
		return Province
	case "City":
		return City
	}
	return ""
}

type Store[R ~map[string]any] struct {
	Context context.Context
	Tx      *sql.Tx
	InUse   func(string) (bool, error)
}

func (s Store[R]) Referenced(id string) (bool, error) {
	if s.InUse == nil {
		return false, errors.New("missing geography reference policy")
	}
	return s.InUse(id)
}
func (s Store[R]) Find(kind, key, value string) ([]R, error) {
	table := Table(kind)
	if table == "" {
		return nil, errors.New("invalid directory")
	}
	q := "SELECT data FROM " + table
	var args []any
	switch key {
	case "":
	case "id":
		q += " WHERE id=?"
		args = []any{value}
	case "provinceId", "countryId":
		q += " WHERE json_extract(data,'$." + key + "')=?"
		args = []any{value}
	default:
		return nil, errors.New("invalid geography key")
	}
	rows, e := s.Tx.QueryContext(s.Context, q+" ORDER BY rowid", args...)
	if e != nil {
		return nil, e
	}
	defer rows.Close()
	var out []R
	for rows.Next() {
		var raw string
		if e = rows.Scan(&raw); e != nil {
			return nil, e
		}
		var r R
		dec := json.NewDecoder(strings.NewReader(raw))
		dec.UseNumber()
		if e = dec.Decode(&r); e != nil {
			return nil, e
		}
		out = append(out, r)
	}
	return out, rows.Err()
}
func (s Store[R]) Save(kind string, r R) error {
	table := Table(kind)
	if table == "" {
		return errors.New("invalid directory")
	}
	raw, e := json.Marshal(r)
	if e != nil {
		return e
	}
	_, e = s.Tx.ExecContext(s.Context, "INSERT INTO "+table+"(id,data) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data", r["id"], string(raw))
	return e
}
func (s Store[R]) Delete(kind, id string) error {
	table := Table(kind)
	if table == "" {
		return errors.New("invalid directory")
	}
	_, e := s.Tx.ExecContext(s.Context, "DELETE FROM "+table+" WHERE id=?", id)
	return e
}
