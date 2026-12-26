package wishlist

import "context"

const Limit = 100

type Store interface {
	Favorites(context.Context, string) ([]string, error)
	Favorite(context.Context, string, string, bool) (bool, error)
}
