// Package partyprovider adapts the signed local directory to the optional Party port.
package partyprovider

import (
	"carvanak/internal/shared/partyref"
	"carvanak/internal/shared/plugins"
	"context"
	"encoding/json"
	"errors"
)

type Local struct{ Engine *plugins.Engine }

func (l Local) Available(ctx context.Context) bool {
	state, err := l.Engine.List(ctx, true)
	return err == nil && state.Installed["party"].Active
}
func (l Local) Kind(ctx context.Context, id string) (string, error) {
	p, err := l.Profile(ctx, id)
	return p.Kind, err
}
func (l Local) Profile(ctx context.Context, id string) (partyref.Profile, error) {
	body, _ := json.Marshal(map[string]string{"id": id})
	raw, err := l.Engine.Invoke(ctx, true, "party", "/api/v1/extensions/party/read", "post", body)
	if errors.Is(err, plugins.ErrUnknown) {
		return partyref.Profile{}, partyref.Missing
	}
	var ref partyref.Profile
	if err != nil || json.Unmarshal(raw, &ref) != nil || ref.ID != id || ref.Version < 1 || (ref.Kind != "person" && ref.Kind != "organization") {
		return partyref.Profile{}, partyref.Unavailable
	}
	var ext struct {
		Profile partyref.Basics `json:"profile"`
	}
	if json.Unmarshal(raw, &ext) != nil {
		return partyref.Profile{}, partyref.Unavailable
	}
	ref.Basics = ext.Profile
	return ref, nil
}

// BoundTo prevents wiring another shop's local directory into this request.
func (l Local) BoundTo(store plugins.Store) bool {
	return l.Engine != nil && l.Engine.UsesStore(store)
}
