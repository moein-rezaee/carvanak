package web

import (
	"encoding/json"
	"strings"
)

// Group only the operations left after authorization. Keep the signed contract intact.
func customerReference(doc map[string]json.RawMessage) error {
	var paths map[string]map[string]map[string]json.RawMessage
	if err := json.Unmarshal(doc["paths"], &paths); err != nil {
		return err
	}
	groups := []struct{ resource, name string }{
		{"Customer", "Customers"}, {"RealCustomer", "Individuals"}, {"LegalCustomer", "Companies"},
		{"CustomerCategory", "Categories"}, {"Phone", "Phones"}, {"Address", "Addresses"},
		{"Country", "Countries"}, {"Province", "Provinces"}, {"City", "Cities"}, {"Me", "MyProfile"},
	}
	tags := []map[string]string{}
	for _, g := range groups {
		used := false
		for path, methods := range paths {
			resource, _, _ := strings.Cut(strings.TrimPrefix(path, "/v1/api/"), "/")
			if resource != g.resource {
				continue
			}
			for _, op := range methods {
				used = true
				op["tags"], _ = json.Marshal([]string{g.name})
			}
		}
		if used {
			tags = append(tags, map[string]string{"name": g.name})
		}
	}
	doc["tags"], _ = json.Marshal(tags)
	doc["paths"], _ = json.Marshal(paths)
	return nil
}
