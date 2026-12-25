package catalog

import (
	"context"
	"time"
)

// Prefer an authoritative read. An adapter may provide a bounded fallback;
// the SQLite adapter only retries a fresh transaction, never stale inventory.
func ValidateCheckout(ctx context.Context, live, backup Reader, lines []RequestLine) (CheckoutResult, error) {
	if _, err := (Snapshot{}).Checkout(lines); err != nil {
		return CheckoutResult{}, err
	}
	deadline, cancel := context.WithTimeout(ctx, 2*time.Second)
	snap, err := live.Snapshot(deadline)
	cancel()
	if err != nil && ctx.Err() == nil && backup != nil {
		snap, err = backup.Snapshot(ctx)
	}
	if err != nil || ctx.Err() != nil {
		return CheckoutResult{Items: []ResultLine{}, Errors: []string{"Live catalog checkout validation is unavailable."}}, nil
	}
	return snap.Checkout(lines)
}

// ReadItems allows adapters to avoid loading unrelated variants during checkout.
func ReadItems(ctx context.Context, r Reader, ids []string) (Snapshot, error) {
	if scoped, ok := r.(interface {
		SnapshotItems(context.Context, []string) (Snapshot, error)
	}); ok {
		return scoped.SnapshotItems(ctx, ids)
	}
	return r.Snapshot(ctx)
}
