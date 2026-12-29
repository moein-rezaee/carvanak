package main

import (
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/web"
	"fmt"
	"net/http"
)

// Compiled adapters supply code only. Routes, grants and ordering live in manifests.
var moduleHandlers = map[string]func(sqlite.DB) http.Handler{}
var moduleMigrations = map[string]sqlite.ModuleMigration{}

func compiledPlan() ([]string, []sqlite.ModuleMigration, error) {
	keys, ids := web.RegistrationKeys()
	for _, key := range keys {
		if moduleHandlers[key] == nil {
			return nil, nil, fmt.Errorf("missing compiled handler %s", key)
		}
	}
	var plan []sqlite.ModuleMigration
	for _, id := range ids {
		step := moduleMigrations[id]
		if step.Apply == nil || step.ID != id {
			return nil, nil, fmt.Errorf("missing compiled migration %s", id)
		}
		plan = append(plan, step)
	}
	return keys, plan, nil
}
