package partyref

import (
	"context"
	"errors"
	"testing"
)

type fakeDirectory struct {
	profile Profile
	err     error
}

func (d fakeDirectory) Available(context.Context) bool                   { return true }
func (d fakeDirectory) Profile(context.Context, string) (Profile, error) { return d.profile, d.err }
func (d fakeDirectory) Kind(context.Context, string) (string, error)     { return d.profile.Kind, d.err }

func TestShopAndModuleSelection(t *testing.T) {
	ctx := t.Context()
	local := fakeDirectory{Profile{ID: "record", Kind: "person", Name: "local", Version: 0}, nil}
	for _, shop := range []string{"a", "b"} {
		shared := fakeDirectory{Profile{ID: "shared", Kind: "person", Name: shop, Version: 1}, nil}
		providers := Providers{Default: shared, Overrides: map[string]Directory{shop: nil}}
		for _, module := range []string{"a", "b"} {
			r := Resolver{providers.For(module), []string{"person"}}
			got, err := r.Resolve(ctx, local, "record", "shared")
			if err != nil || got.Degraded != (module == shop) || got.Source != r.Provider(ctx) || module != shop && got.Name != shop || module == shop && got.Name != "local" {
				t.Fatal(shop, module, got, err)
			}
			got, err = r.Resolve(ctx, local, "record", "")
			if err != nil || got.Source != Local || got.Degraded {
				t.Fatal(got, err)
			}
		}
	}
	r := Resolver{fakeDirectory{Profile{}, Unavailable}, []string{"person"}}
	got, err := r.Resolve(ctx, local, "record", "shared")
	if err != nil || !got.Degraded || got.Source != Local {
		t.Fatal(got, err)
	}
	r.Directory = fakeDirectory{Profile{ID: "wrong", Kind: "person", Name: "other", Version: 1}, nil}
	if _, err = r.Resolve(ctx, local, "record", "shared"); !errors.Is(err, Conflict) {
		t.Fatal(err)
	}
}
