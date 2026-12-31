package bridge

import (
	"carvanak/internal/identity"
	"carvanak/internal/shared/plugins"
	"context"
	"encoding/json"
)

type linkStore interface {
	identity.LinkStore
	plugins.Store
}
type partyReader struct{ engine *plugins.Engine }

// Bind the optional provider to the same store as IAM. It is not a login adapter.
func ShopperLinks(store linkStore, engine *plugins.Engine) identity.PartyLinks {
	l := identity.PartyLinks{Store: store}
	if engine.UsesStore(store) {
		l.Directory = partyReader{engine}
	}
	return l
}
func (p partyReader) VerifyPerson(ctx context.Context, id string) (int64, error) {
	state, err := p.engine.List(ctx, true)
	if err != nil || !state.Installed["party"].Active {
		return 0, identity.ErrPartyUnavailable
	}
	body, _ := json.Marshal(map[string]string{"id": id})
	data, err := p.engine.Invoke(ctx, true, "party", "/api/v1/extensions/party/read", "post", body)
	if err != nil {
		return 0, err
	}
	var ref struct {
		ID, Kind string
		Version  int64
	}
	if json.Unmarshal(data, &ref) != nil || ref.ID != id || ref.Kind != "person" || ref.Version < 1 {
		return 0, identity.Invalid
	}
	return state.Revision, nil
}
