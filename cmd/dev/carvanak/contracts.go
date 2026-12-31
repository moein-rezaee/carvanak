package main

import (
	"carvanak/internal/shared/plugins"
	"context"
	_ "embed"
	"encoding/json"
	"fmt"
)

// Policy is reviewed with the CLI, never supplied by a package being installed.
//
//go:embed contracts.json
var policyJSON []byte

type contractPolicy struct {
	RequiredInputs map[string][]string
	Upgrades       map[string]string
	Operations     map[string]string
}

func checkProviders(ctx context.Context, e *plugins.Engine, state plugins.Listing, target plugins.Package, spec []byte, rules map[string]contractPolicy) error {
	// Read capabilities from the signed consumer. An absent provider permits local fallback.
	capabilities := map[string]json.RawMessage{}
	if target.Capabilities != nil {
		b, err := json.Marshal(target.Capabilities)
		if err != nil {
			return err
		}
		if err = json.Unmarshal(b, &capabilities); err != nil {
			return err
		}
	}
	for id := range capabilities {
		entry := state.Installed[id]
		if !entry.Active {
			continue
		}
		provider, err := e.Release(ctx, entry)
		if err != nil {
			return err
		}
		if provider == nil {
			return plugins.ErrConflict
		}
		if err = checkOperations(id, provider.Asset(plugins.Spec), rules[id]); err != nil {
			return err
		}
	}
	if rule, ok := rules[target.ID]; ok && len(rule.Operations) > 0 {
		return checkOperations(target.ID, spec, rule)
	}
	return nil
}

func checkOperations(id string, spec []byte, rule contractPolicy) error {
	var doc struct {
		Paths map[string]map[string]json.RawMessage
	}
	if len(rule.Operations) == 0 || json.Unmarshal(spec, &doc) != nil {
		return fmt.Errorf("%w: invalid capability contract for %s", plugins.ErrConflict, id)
	}
	for path, method := range rule.Operations {
		if len(doc.Paths[path][method]) == 0 {
			return fmt.Errorf("%w: %s lacks %s %s, upgrade provider first", plugins.ErrConflict, id, method, path)
		}
	}
	for path, names := range rule.RequiredInputs {
		var op struct {
			RequestBody struct {
				Content map[string]struct {
					Schema struct{ Properties map[string]json.RawMessage }
				}
			}
		}
		if json.Unmarshal(doc.Paths[path][rule.Operations[path]], &op) != nil {
			return fmt.Errorf("%w: missing input on %s", plugins.ErrConflict, path)
		}
		for _, name := range names {
			if len(op.RequestBody.Content["application/json"].Schema.Properties[name]) == 0 {
				return fmt.Errorf("%w: %s lacks %s input on %s, upgrade provider first", plugins.ErrConflict, id, name, path)
			}
		}
	}
	return nil
}
