package web

import (
	"carvanak/internal/shared/partyref"
	"carvanak/internal/shared/plugins"
	"context"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"

	"net/http"
	"slices"
	"time"
)

type createConfig struct {
	revision  int64
	providers partyref.Providers
}
type createConfigKey struct{}

// PrepareCreation binds the original authorized request to a retry-safe local transaction.
func PrepareCreation(w http.ResponseWriter, r *http.Request, store any, module, kind, name string, payload any, seed partyref.Seed) (context.Context, bool) {
	ctx := r.Context()
	request := r.Header.Get("Idempotency-Key")
	choice := r.Header.Get("X-Carvanak-Party")
	if choice == "" {
		return ctx, true
	}
	fail := func(code int) (context.Context, bool) { pluginProblem(w, r, code); return ctx, false }
	cfg, ok := ctx.Value(createConfigKey{}).(createConfig)
	release := PluginRelease(ctx, module)
	db, supported := store.(partyref.Receipts)
	if !ok || !supported || release == nil || release.ReferencePolicy == nil {
		return fail(503)
	}
	if !partyUUID(request) || !slices.Contains(release.ReferencePolicy.Kinds, kind) || choice != "auto" && !partyUUID(choice) {
		return fail(400)
	}
	cookie, err := r.Cookie("carvanak")
	if err != nil || staffAuthorized(r) || r.Header.Get("X-Carvanak") != "1" || http.NewCrossOriginProtection().Check(r) != nil {
		return fail(403)
	}
	validator, ok := store.(interface {
		Valid(context.Context, [32]byte, int64) bool
	})
	if !ok || !validator.Valid(ctx, sha256.Sum256([]byte(cookie.Value)), time.Now().Unix()) {
		return fail(403)
	}
	mac := hmac.New(sha256.New, []byte(cookie.Value))
	if json.NewEncoder(mac).Encode([]any{module, kind, choice, request, payload}) != nil {
		return fail(400)
	}
	plan := partyref.Write{Seed: seed, Module: module, Kind: kind, Owner: sha256.Sum256([]byte(cookie.Value)), Revision: cfg.revision, Request: request, Fingerprint: hex.EncodeToString(mac.Sum(nil))}
	id, err := db.CreationReceipt(ctx, plan)
	if errors.Is(err, partyref.Conflict) {
		return fail(409)
	}
	if err != nil {
		return fail(503)
	}
	if id != "" {
		w.Header().Set("Idempotency-Replayed", "true")
		w.Header().Set("X-Record-ID", id)
		w.WriteHeader(204)
		return ctx, false
	}
	port := cfg.providers.For(module)
	if port == nil {
		if choice != "auto" {
			return fail(503)
		}
		return partyref.WithWrite(ctx, plan), true
	}
	creator, ok := port.(interface {
		partyref.Creator
		BoundTo(plugins.Store) bool
	})
	dbStore, compatible := store.(plugins.Store)
	if !ok || !compatible || !creator.BoundTo(dbStore) {
		return fail(503)
	}
	plan, err = creator.Prepare(ctx, plan, choice, name)
	switch {
	case errors.Is(err, partyref.Missing):
		return fail(404)
	case errors.Is(err, partyref.Conflict):
		return fail(409)
	case errors.Is(err, partyref.InvalidCreation):
		return fail(400)
	case err != nil:
		return fail(503)
	}
	return partyref.WithWrite(ctx, plan), true
}
