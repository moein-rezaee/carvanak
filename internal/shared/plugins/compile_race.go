//go:build race

package plugins

import (
	"testing"
	"time"
)

// Race instrumentation makes compilation of the Go WASI sample take ~19s.
// Keep the normal deadline for servers, including binaries built with -race.
func compileBudget() time.Duration {
	if testing.Testing() {
		return 60 * time.Second
	}
	return 10 * time.Second
}
