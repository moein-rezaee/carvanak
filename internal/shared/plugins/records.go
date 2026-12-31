package plugins

import (
	"context"
	"encoding/json"
	"regexp"
	"unicode/utf8"
)

// RemovedVersion reserves the UUID even after a release rollback.
const RemovedVersion int64 = -2

type RecordQuery struct {
	Projection                                      []string
	SearchField, Search, FilterField, Filter, Order string
	Desc                                            bool
	Page, Size                                      int
}
type RecordReader interface {
	QueryRecords(context.Context, string, RecordQuery) (json.RawMessage, error)
}
type RecordGuard interface {
	RecordLinks(context.Context, string, string) (json.RawMessage, error)
	RemoveRecord(context.Context, string, string, int64, int64) error
}

var fieldName = regexp.MustCompile("^[a-zA-Z][a-zA-Z0-9_]{0,63}$")

func (q RecordQuery) valid() bool {
	if len(q.Projection) > 64 {
		return false
	}
	for _, k := range q.Projection {
		if !fieldName.MatchString(k) {
			return false
		}
	}
	return q.Page >= 1 && q.Page <= 1000000 && q.Size >= 1 && q.Size <= 50 && utf8.RuneCountInString(q.Search) <= 160 && len(q.Filter) <= 128 && fieldName.MatchString(q.SearchField) && fieldName.MatchString(q.FilterField) && fieldName.MatchString(q.Order)
}
