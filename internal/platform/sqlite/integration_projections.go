package sqlite

import "maps"

// Module-owned read contracts. Only these expressions can feed an external resource.
// Source names and SQL never come from the HTTP request.
type projection struct{ table, id, body string }

var projections = func() map[string]projection {
	all := map[string]projection{}
	for _, module := range []map[string]projection{catalogExports, customerExports, orderExports, invoiceExports, paymentExports} {
		maps.Copy(all, module)
	}
	return all
}()
