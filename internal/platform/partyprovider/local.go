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
	body, _ := json.Marshal(map[string]string{"id": id})
	raw, err := l.Engine.Invoke(ctx, true, "party", "/api/v1/extensions/party/read", "post", body)
	if errors.Is(err, plugins.ErrUnknown) {
		return "", partyref.Missing
	}
	var ref struct {
		ID, Kind string
		Version  int64
	}
	if err != nil || json.Unmarshal(raw, &ref) != nil || ref.ID != id || ref.Version < 1 || (ref.Kind != "person" && ref.Kind != "organization") {
		return "", partyref.Unavailable
	}
	return ref.Kind, nil
}
