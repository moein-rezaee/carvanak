package plugins

import "testing"

func TestCollectionNamesAndFields(t *testing.T) {
	for i, raw := range []string{
		`{"routes":[{}],"collections":{"products":["name"]}}`,
		`{"routes":[{}],"collections":{"x; DROP TABLE users":[]}}`,
		`{"routes":[{}],"collections":{"products":["a')"]}}`,
		`{"routes":[{}],"collections":{"products":["name","name"]}}`,
		`{"routes":[{}],"collections":{"products":[]},"sql":"SELECT 1"}`,
		`{"collections":{"products":[]}}`,
	} {
		_, err := ParseCollections([]byte(raw))
		if (err == nil) != (i == 0) {
			t.Errorf("unexpected result for %s: %v", raw, err)
		}
	}
}
