package bridge

import (
	"carvanak/internal/identity"
	"carvanak/internal/platform/partyprovider"
	"carvanak/internal/shared/partyref"
	"carvanak/internal/shared/plugins"
	"context"
	"errors"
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
	kind, err := (partyprovider.Local{Engine: p.engine}).Kind(ctx, id)
	if errors.Is(err, partyref.Missing) {
		return 0, plugins.ErrUnknown
	}
	if err != nil {
		return 0, identity.ErrPartyUnavailable
	}
	if kind != "person" {
		return 0, identity.Invalid
	}
	return state.Revision, nil
}
