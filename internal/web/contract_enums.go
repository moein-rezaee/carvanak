package web

import (
	"bytes"
	"carvanak/internal/ticketing"
	"encoding/json"
	"net/http"
	"strconv"
)

// SQLite and the local API use descriptive names. The JWT API serializes
// enums as numbers. Preserve all other values, including decimal precision.
func contractEnums(w http.ResponseWriter, r *http.Request, v any, license bool) {
	raw, err := json.Marshal(v)
	if err != nil {
		unexpected(w, r)
		return
	}
	dec := json.NewDecoder(bytes.NewReader(raw))
	dec.UseNumber()
	var doc any
	if dec.Decode(&doc) != nil {
		unexpected(w, r)
		return
	}
	var walk func(any)
	walk = func(node any) {
		switch obj := node.(type) {
		case []any:
			for _, item := range obj {
				walk(item)
			}
		case map[string]any:
			for k, value := range obj {
				s, ok := value.(string)
				if !ok {
					walk(value)
					continue
				}
				if license {
					if k == "status" {
						switch s {
						case "Active":
							obj[k] = 1
						case "Suspended", "Retired":
							obj[k] = 2
						case "Revoked":
							obj[k] = 3
						}
					}
				} else if k == "author" {
					if s == "Customer" {
						obj[k] = 1
					} else if s == "Support" {
						obj[k] = 2
					}
				} else if k == "category" || k == "priority" || k == "status" {
					for i := 1; i <= 5; i++ {
						if s != "" && ticketing.Enum(k, strconv.Itoa(i)) == s {
							obj[k] = i
							break
						}
					}
				}
			}
		}
	}
	walk(doc)
	reply(w, 200, doc)
}
