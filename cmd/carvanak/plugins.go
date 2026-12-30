package main

import (
	"carvanak/internal/shared/plugins"
	"context"
	"encoding/json"
	"os"
	"strings"
)

// Local operator adapter. Access to the data directory is required. Never
// expose this adapter as an HTTP handler or accept a path from the browser.
func pluginCLI(ctx context.Context, e *plugins.Engine, command string) error {
	l, err := e.List(ctx, true)
	if err != nil {
		return err
	}
	if command != "list" {
		action, id, ok := strings.Cut(command, ":")
		if !ok {
			return plugins.ErrInvalid
		}
		version := ""
		for _, p := range l.Packages {
			if p.ID == id {
				version = p.Version
			}
		}
		l, err = e.Change(ctx, true, plugins.Command{ID: id, Action: action, Version: version, Revision: l.Revision})
		if err != nil {
			return err
		}
	}
	return json.NewEncoder(os.Stdout).Encode(l)
}
