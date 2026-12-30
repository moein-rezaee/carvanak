package main

import (
	"carvanak/internal/shared/plugins"
	"carvanak/internal/web"
	"context"
	"encoding/json"
)

func planMutation[M, C any](ctx context.Context, id string, m M, local func(M) C) (C, error) {
	var cmd C
	v := web.PluginRelease(ctx, id)
	if v == nil {
		if web.ManagedRequest(ctx) {
			return cmd, plugins.ErrForbidden
		}
		return local(m), nil
	}
	if v.Manifest.ID != id {
		return cmd, plugins.ErrForbidden
	}
	raw, err := json.Marshal(map[string]any{"method": "plan", "mutation": m})
	if err != nil {
		return cmd, err
	}
	out, err := v.Run(ctx, raw)
	if err != nil {
		return cmd, err
	}
	err = json.Unmarshal(out, &cmd)
	return cmd, err
}
