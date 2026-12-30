//go:build !race

package plugins

import "time"

func compileBudget() time.Duration { return 10 * time.Second }
