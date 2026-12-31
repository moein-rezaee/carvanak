package sqlite

import (
	"carvanak/internal/shared/partyref"
	"database/sql"
	"slices"
	"strings"
)

// Bind each owner adapter to the transaction used for the link operation.
type sourceRecords interface {
	partyref.Records
	installOutbox() error
	profileQuery() string
}
type bindRecords func(*sql.Tx) sourceRecords

var referenceOwners = map[string]bindRecords{
	"users":    func(tx *sql.Tx) sourceRecords { return memberRecords{tx} },
	"customer": func(tx *sql.Tx) sourceRecords { return customerRecords{tx} },
}

func ReferenceConsumers() []string {
	ids := []string{}
	for id, bind := range referenceOwners {
		if bind != nil {
			ids = append(ids, id)
		}
	}
	slices.Sort(ids)
	return ids
}
func (d DB) ReferenceStore(module string) (partyref.Store, bool) {
	bind := referenceOwners[module]
	if bind == nil {
		return nil, false
	}
	return partyLinkStore{d, module, bind}, true
}
func recordParams(ids []string) (string, []any) {
	args := make([]any, len(ids))
	for i, id := range ids {
		args[i] = id
	}
	return strings.TrimSuffix(strings.Repeat("?,", len(ids)), ","), args
}
func recordKinds(rows *sql.Rows, err error) (map[string]string, error) {
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	kinds := map[string]string{}
	for rows.Next() {
		var id, kind string
		if err = rows.Scan(&id, &kind); err != nil {
			return nil, err
		}
		if kind != "" {
			kinds[id] = kind
		}
	}
	return kinds, rows.Err()
}

func recordProfile(row *sql.Row) (partyref.Profile, error) {
	var p partyref.Profile
	err := row.Scan(&p.ID, &p.Kind, &p.Name)
	if err == sql.ErrNoRows {
		return p, partyref.Missing
	}
	return p, err
}
