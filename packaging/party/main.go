// Party has no application imports. The host supplies one shop-scoped record.
package main

import (
	"bytes"
	"encoding/json"
	"io"
	"os"
	"strings"
	"unicode"
	"unicode/utf8"
)

type receipt struct {
	ID      string `json:"id"`
	Version uint64 `json:"version"`
}
type party struct {
	receipt
	Kind string `json:"kind"`
	Name string `json:"officialName"`
}
type request struct {
	Path, Method, RecordID string
	State                  *party
	Body                   json.RawMessage
}
type response struct {
	Query    any    `json:"query,omitempty"`
	Links    bool   `json:"links,omitempty"`
	Remove   bool   `json:"remove,omitempty"`
	Result   any    `json:"result,omitempty"`
	State    *party `json:"state,omitempty"`
	Invalid  bool   `json:"invalid,omitempty"`
	Conflict bool   `json:"conflict,omitempty"`
	Missing  bool   `json:"missing,omitempty"`
}

func decode(raw []byte, target any) bool {
	d := json.NewDecoder(bytes.NewReader(raw))
	d.DisallowUnknownFields()
	return d.Decode(target) == nil && d.Decode(new(any)) == io.EOF
}
func name(s string) string {
	s = strings.TrimSpace(s)
	if utf8.RuneCountInString(s) > 160 || strings.IndexFunc(s, func(r rune) bool {
		return unicode.IsControl(r) || r == utf8.RuneError || unicode.Is(unicode.Cf, r) && r != '\u200c'
	}) >= 0 || strings.IndexFunc(s, func(r rune) bool { return unicode.IsLetter(r) || unicode.IsDigit(r) }) < 0 {
		return ""
	}
	return s
}

func execute(q request) response {
	invalid := response{Invalid: true}
	if q.Method == "post" && q.Path == "/api/v1/extensions/party/list" {
		var b struct {
			Search, Kind, Sort, Direction string
			Page, Size                    int
		}
		b.Page = 1
		b.Size = 20
		b.Sort = "officialName"
		b.Direction = "asc"
		var fields map[string]json.RawMessage
		if !decode(q.Body, &fields) || fields == nil {
			return invalid
		}
		for k, v := range fields {
			switch k {
			case "page", "size", "sort", "direction", "kind", "search":
			default:
				return invalid
			}
			if string(v) == "null" {
				return invalid
			}
		}
		if !decode(q.Body, &b) || b.Page < 1 || b.Page > 1000000 || b.Size < 1 || b.Size > 50 || utf8.RuneCountInString(b.Search) > 160 || b.Kind != "" && b.Kind != "person" && b.Kind != "organization" || b.Sort != "officialName" && b.Sort != "id" || b.Direction != "asc" && b.Direction != "desc" {
			return invalid
		}
		return response{Query: map[string]any{"searchField": "officialName", "search": strings.TrimSpace(b.Search), "filterField": "kind", "filter": b.Kind, "order": b.Sort, "desc": b.Direction == "desc", "page": b.Page, "size": b.Size}}
	}
	old := q.State
	if q.RecordID == "" || old != nil && (old.ID != q.RecordID || old.Version == 0 || old.Kind != "person" && old.Kind != "organization") {
		return invalid
	}
	var next party
	switch q.Method + " " + q.Path {
	case "delete /api/v1/extensions/party/delete":
		var b struct {
			ID              string
			ExpectedVersion uint64
		}
		if !decode(q.Body, &b) || b.ID != q.RecordID || b.ExpectedVersion == 0 {
			return invalid
		}
		if old == nil {
			return response{Missing: true}
		}
		if b.ExpectedVersion != old.Version {
			return response{Conflict: true}
		}
		return response{Remove: true, Result: map[string]any{"id": b.ID, "deleted": true}}
	case "post /api/v1/extensions/party/links", "post /api/v1/extensions/party/read":
		var b struct{ ID string }
		if !decode(q.Body, &b) || b.ID != q.RecordID {
			return invalid
		}
		if old == nil {
			return response{Missing: true}
		}
		if q.Path == "/api/v1/extensions/party/links" {
			return response{Links: true}
		}
		return response{Result: *old}
	case "post /api/v1/extensions/party/create":
		var b struct{ ID, Kind, OfficialName string }
		if !decode(q.Body, &b) || b.ID != q.RecordID || b.Kind != "person" && b.Kind != "organization" {
			return invalid
		}
		next = party{receipt{b.ID, 1}, b.Kind, name(b.OfficialName)}
		if next.Name == "" {
			return invalid
		}
		if old != nil {
			if next == *old {
				return response{Result: old.receipt}
			}
			return response{Conflict: true}
		}
	case "put /api/v1/extensions/party/update":
		var b struct {
			ID, OfficialName string
			ExpectedVersion  uint64
		}
		if !decode(q.Body, &b) || b.ID != q.RecordID || b.ExpectedVersion == 0 || name(b.OfficialName) == "" {
			return invalid
		}
		if old == nil {
			return response{Missing: true}
		}
		next = *old
		next.Name = name(b.OfficialName)
		if b.ExpectedVersion != old.Version {
			if old.Version-1 == b.ExpectedVersion && old.Name == next.Name {
				return response{Result: old.receipt}
			}
			return response{Conflict: true}
		}
		if next.Name == old.Name {
			return response{Result: old.receipt}
		}
		next.Version++
	default:
		return invalid
	}
	return response{Result: next.receipt, State: &next}
}

func main() {
	var q request
	if json.NewDecoder(os.Stdin).Decode(&q) != nil {
		return
	}
	send := json.NewEncoder(os.Stdout)
	if q.Method == "probe" {
		send.Encode(map[string]bool{"ok": true})
		return
	}
	send.Encode(execute(q))
}
