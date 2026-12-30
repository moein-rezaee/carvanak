package plugins

import (
	"bytes"
	"encoding/json"
	"regexp"
	"slices"
)

// Collection plans contain logical names only. The storage adapter owns SQL.
type CollectionPlan struct {
	Routes      json.RawMessage     `json:"routes"`
	Collections map[string][]string `json:"collections"`
}

var identifier = regexp.MustCompile("^[a-z][a-zA-Z0-9]{0,40}$")

func ParseCollections(raw []byte) (CollectionPlan, error) {
	var plan CollectionPlan
	dec := json.NewDecoder(bytes.NewReader(raw))
	dec.DisallowUnknownFields()
	if !json.Valid(raw) || dec.Decode(&plan) != nil || len(plan.Collections) == 0 || len(plan.Collections) > 32 {
		return plan, ErrInvalid
	}
	var routes []json.RawMessage
	if json.Unmarshal(plan.Routes, &routes) != nil || len(routes) == 0 {
		return plan, ErrInvalid
	}
	for table, fields := range plan.Collections {
		if !identifier.MatchString(table) || len(fields) > 12 {
			return plan, ErrInvalid
		}
		for i, field := range fields {
			if !identifier.MatchString(field) || slices.Contains(fields[:i], field) {
				return plan, ErrInvalid
			}
		}
	}
	return plan, nil
}
func compatiblePlan(old, next *Release) bool {
	a, b := old.Asset(Plan), next.Asset(Plan)
	if bytes.Equal(a, b) {
		return true
	}
	if old.External || next.External || !next.Manifest.Headless {
		return false
	}
	after, err := ParseCollections(b)
	if err != nil {
		return false
	}
	var empty map[string]any
	if json.Unmarshal(a, &empty) == nil && len(empty) == 0 {
		return true
	}
	before, err := ParseCollections(a)
	if err != nil {
		return false
	}
	for table, fields := range before.Collections {
		other, ok := after.Collections[table]
		if !ok {
			return false
		}
		for _, f := range fields {
			if !slices.Contains(other, f) {
				return false
			}
		}
	}
	return true
}
