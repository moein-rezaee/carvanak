package plugins

import (
	"context"
	"encoding/json"
	"regexp"
	"slices"
)

// Only canonical UUIDv4 keys can follow the package namespace separator.
var recordID = regexp.MustCompile("^([0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$")

// Each guest gets a private JSON document. The host checks both revisions
// before committing, including when a package is disabled mid-request.
type DataStore interface {
	PluginDocument(context.Context, string) (json.RawMessage, int64, error)
	ReplacePluginDocument(context.Context, string, int64, int64, json.RawMessage) error
}

func (e *Engine) Invoke(ctx context.Context, owner bool, id, route, method string, body json.RawMessage) (json.RawMessage, error) {
	if !owner {
		return nil, ErrForbidden
	}
	return e.invoke(ctx, true, nil, id, route, method, body)
}
func (e *Engine) InvokeStaff(ctx context.Context, grants []string, id, route, method string, body json.RawMessage) (json.RawMessage, error) {
	return e.invoke(ctx, false, grants, id, route, method, body)
}
func (e *Engine) invoke(ctx context.Context, owner bool, grants []string, id, route, method string, body json.RawMessage) (json.RawMessage, error) {
	l, err := e.List(ctx, true)
	if err != nil {
		return nil, err
	}
	item := l.Installed[id]
	v, err := e.Release(ctx, item)
	if err != nil {
		return nil, err
	}
	if v == nil || !v.External || v.Manifest.ID != id {
		return nil, ErrUnknown
	}
	key := v.Permission(route, method)
	if key == "" {
		return nil, ErrUnknown
	}
	if !owner && (key == "owner" || !slices.Contains(grants, key)) {
		return nil, ErrForbidden
	}
	db, ok := e.store.(DataStore)
	if !ok {
		return nil, ErrConflict
	}
	mode := v.operations[route][method].RecordMode
	document := id
	var ref struct {
		ID string `json:"id"`
	}
	if mode != "" && mode != "query" {
		if json.Unmarshal(body, &ref) != nil || !recordID.MatchString(ref.ID) {
			return nil, ErrInvalid
		}
		document += ":" + ref.ID
	}
	var data json.RawMessage
	var revision int64
	if mode != "query" {
		data, revision, err = db.PluginDocument(ctx, document)
	}
	if revision == RemovedVersion {
		return nil, ErrUnknown
	}
	if err != nil {
		return nil, err
	}
	request := map[string]any{"path": route, "method": method, "state": data, "body": body}
	if mode != "" && mode != "query" {
		request["recordId"] = ref.ID
		request["owner"] = owner
	}
	input, err := json.Marshal(request)
	if err != nil {
		return nil, ErrInvalid
	}
	out, err := v.Run(ctx, input)
	if err != nil {
		return nil, err
	}
	var response struct {
		Result, State     json.RawMessage
		Query             *RecordQuery
		Links, Remove     bool
		Invalid           bool
		Conflict, Missing bool
	}
	if json.Unmarshal(out, &response) != nil || response.Invalid {
		return nil, ErrInvalid
	}
	if response.Conflict {
		return nil, ErrConflict
	}
	if response.Missing {
		return nil, ErrUnknown
	}
	if mode == "query" {
		port, ok := db.(RecordReader)
		if !ok || response.Query == nil || response.State != nil || !response.Query.valid() {
			return nil, ErrInvalid
		}
		return port.QueryRecords(ctx, id, *response.Query)
	}
	if mode == "links" || mode == "remove" {
		port, ok := db.(RecordGuard)
		if !ok || !owner || revision < 0 || response.State != nil {
			return nil, ErrForbidden
		}
		if mode == "links" && response.Links {
			return port.RecordLinks(ctx, id, ref.ID)
		}
		if mode != "remove" || !response.Remove || response.Result == nil {
			return nil, ErrInvalid
		}
		if err = port.RemoveRecord(ctx, id, ref.ID, l.Revision, revision); err != nil {
			return nil, err
		}
		return response.Result, nil
	}
	if response.Result == nil {
		return nil, ErrInvalid
	}
	if response.State != nil {
		if method == "get" || mode == "read" {
			return nil, ErrForbidden
		}
		// A release that does not understand protected state must not erase it on rollback.
		if mode == "write" && revision >= 0 {
			var prev, next map[string]json.RawMessage
			if json.Unmarshal(data, &prev) != nil || json.Unmarshal(response.State, &next) != nil {
				return nil, ErrInvalid
			}
			if prev["_private"] != nil && next["_private"] == nil {
				return nil, ErrConflict
			}
		}
		if err = db.ReplacePluginDocument(ctx, document, l.Revision, revision, response.State); err != nil {
			return nil, err
		}
	}
	return response.Result, nil
}
