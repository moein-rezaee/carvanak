package plugins

import (
	"context"
	"encoding/json"
	"slices"
)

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
	data, revision, err := db.PluginDocument(ctx, id)
	if err != nil {
		return nil, err
	}
	input, err := json.Marshal(map[string]any{"path": route, "method": method, "state": data, "body": body})
	if err != nil {
		return nil, ErrInvalid
	}
	out, err := v.Run(ctx, input)
	if err != nil {
		return nil, err
	}
	var response struct {
		Result, State json.RawMessage
		Invalid       bool
	}
	if json.Unmarshal(out, &response) != nil || response.Invalid || response.Result == nil {
		return nil, ErrInvalid
	}
	if response.State != nil {
		if method == "get" {
			return nil, ErrForbidden
		}
		if err = db.ReplacePluginDocument(ctx, id, l.Revision, revision, response.State); err != nil {
			return nil, err
		}
	}
	return response.Result, nil
}
