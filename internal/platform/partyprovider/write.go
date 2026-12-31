package partyprovider

import (
	"carvanak/internal/shared/partyref"
	"context"
	"encoding/json"
	"errors"
	"github.com/google/uuid"
)

func (l Local) Prepare(ctx context.Context, plan partyref.Write, choice, name string) (partyref.Write, error) {
	state, err := l.Engine.List(ctx, true)
	if err != nil || state.Revision != plan.Revision {
		return plan, partyref.Unavailable
	}
	entry := state.Installed["party"]
	if !entry.Active && choice == "auto" {
		return plan, nil
	}
	if !entry.Active {
		return plan, partyref.Unavailable
	}
	directory, err := l.Engine.Release(ctx, entry)
	if err != nil || directory == nil {
		return plan, partyref.Unavailable
	}
	if choice != "auto" {
		actual, err := l.Kind(ctx, choice)
		if errors.Is(err, partyref.Missing) {
			return plan, partyref.Missing
		}
		if err != nil {
			return plan, partyref.Unavailable
		}
		if actual != plan.Kind {
			return plan, partyref.Conflict
		}
		plan.Party = choice
		return plan, nil
	}
	plan.Party = uuid.NewString()
	path := "/api/v1/extensions/party/create"
	if directory.Permission(path, "post") == "" {
		return plan, partyref.Unavailable
	}
	body := map[string]any{"id": plan.Party, "kind": plan.Kind, "officialName": name}
	if plan.Seed != (partyref.Seed{}) {
		body["profile"] = plan.Seed
	}
	input, _ := json.Marshal(map[string]any{"owner": true, "method": "post", "path": path, "recordId": plan.Party, "state": nil, "body": body})
	raw, err := directory.Run(ctx, input)
	var response struct {
		State   json.RawMessage
		Invalid bool
	}
	if err != nil || json.Unmarshal(raw, &response) != nil {
		return plan, partyref.Unavailable
	}
	if response.Invalid {
		return plan, partyref.InvalidCreation
	}
	var profile partyref.Profile
	if json.Unmarshal(response.State, &profile) != nil || profile.ID != plan.Party || profile.Kind != plan.Kind || profile.Version != 1 || profile.Name == "" {
		return plan, partyref.Unavailable
	}
	plan.Document = response.State
	return plan, nil
}
