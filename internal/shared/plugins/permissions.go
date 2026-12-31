package plugins

import (
	"encoding/json"
	"slices"
	"strings"
)

// The signed operation is the only source of delegable permissions.
// A legacy archive never opts in by merely documenting an x-permission.
type operation struct {
	RecordMode string `json:"x-record-mode,omitempty"`
	PanelEntry bool   `json:"x-panel-entry,omitempty"`
	ID         string `json:"operationId"`
	Permission string `json:"x-permission"`
}
type operations map[string]map[string]operation

func ValidGrant(id, key string) bool {
	action, ok := strings.CutPrefix(key, "plugin."+id+".")
	return ok && idPattern.MatchString(action) && len(action) <= 64
}

func operationIndex(p Package, raw []byte) (operations, error) {
	return indexOperations(p, raw, false)
}

// Only contracts pinned by the host can use legacy operation identifiers.
func indexOperations(p Package, raw []byte, bundled bool) (operations, error) {
	var doc struct{ Paths operations }
	if json.Unmarshal(raw, &doc) != nil || len(doc.Paths) == 0 {
		return nil, ErrInvalid
	}
	seen := map[string]bool{}
	delegated := false
	for _, methods := range doc.Paths {
		for method, op := range methods {
			switch op.RecordMode {
			case "":
			case "read", "write":
				if bundled || method == "get" {
					return nil, ErrInvalid
				}
			case "query":
				if bundled || method != "post" {
					return nil, ErrInvalid
				}
			case "links", "remove":
				if bundled || op.Permission != "owner" || op.RecordMode == "links" && method != "post" || op.RecordMode == "remove" && method != "delete" {
					return nil, ErrInvalid
				}
			default:
				return nil, ErrInvalid
			}
			if p.Access == "owner" {
				op.Permission = "owner"
				methods[method] = op
				continue
			}
			if bundled && p.Headless && op.ID != "" && !seen[op.ID] {
				seen[op.ID] = true
				if op.Permission == "public" || op.Permission == "authenticated" || op.Permission == p.ID+".self" {
					op.Permission = ""
					methods[method] = op
					continue
				}
				if !ValidGrant(p.ID, op.Permission) {
					return nil, ErrInvalid
				}
				delegated = true
				continue
			}
			if p.Access != "delegated" || (!symbol.MatchString(op.ID) && !(bundled && idPattern.MatchString(op.ID))) || seen[op.ID] {
				return nil, ErrInvalid
			}
			seen[op.ID] = true
			if op.Permission == "owner" {
				continue
			}
			if !ValidGrant(p.ID, op.Permission) {
				return nil, ErrInvalid
			}
			delegated = true
		}
	}
	if p.Access == "delegated" && !delegated {
		return nil, ErrInvalid
	}
	// An optional menu constraint can only narrow existing API grants.
	if p.Menu != nil && p.Menu.Permission != "" {
		if !ValidGrant(p.ID, p.Menu.Permission) {
			return nil, ErrInvalid
		}
		for _, methods := range doc.Paths {
			for _, op := range methods {
				if op.Permission == p.Menu.Permission {
					return doc.Paths, nil
				}
			}
		}
		return nil, ErrInvalid
	}
	return doc.Paths, nil
}

func ValidOperations(p Package, raw []byte) bool {
	_, err := operationIndex(p, raw)
	return err == nil && ValidExtensionSpec(p.ID, raw)
}

func (v *Release) Permission(path, method string) string {
	return v.operations[path][method].Permission
}
func (v *Release) Permissions() []string {
	var result []string
	for _, methods := range v.operations {
		for _, op := range methods {
			if op.Permission != "" && op.Permission != "owner" {
				result = append(result, op.Permission)
			}
		}
	}
	slices.Sort(result)
	return slices.Compact(result)
}

// Panel access can be narrower than the set of documented operations.
func (v *Release) PanelVisibleTo(grants []string) bool {
	if menu := v.Manifest.Menu; menu != nil && menu.Permission != "" && !slices.Contains(grants, menu.Permission) {
		return false
	}
	restricted := false
	for _, methods := range v.operations {
		for _, op := range methods {
			if op.PanelEntry {
				restricted = true
				if ValidGrant(v.Manifest.ID, op.Permission) && slices.Contains(grants, op.Permission) {
					return true
				}
			}
		}
	}
	return !restricted && v.VisibleTo(grants)
}
func (v *Release) VisibleTo(grants []string) bool {
	for _, key := range v.Permissions() {
		if slices.Contains(grants, key) {
			return true
		}
	}
	return false
}

// Never mutate the shared document cached for other sessions.
func (v *Release) StaffSpec(grants []string) ([]byte, error) {
	if !v.VisibleTo(grants) {
		return nil, ErrForbidden
	}
	var doc map[string]json.RawMessage
	var paths map[string]map[string]json.RawMessage
	if json.Unmarshal(v.files[Spec], &doc) != nil || json.Unmarshal(doc["paths"], &paths) != nil {
		return nil, ErrInvalid
	}
	for path, methods := range paths {
		for method := range methods {
			key := v.Permission(path, method)
			if key == "" || key == "owner" || !slices.Contains(grants, key) {
				delete(methods, method)
			}
		}
		if len(methods) == 0 {
			delete(paths, path)
		}
	}
	doc["paths"], _ = json.Marshal(paths)
	return json.Marshal(doc)
}
