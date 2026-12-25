package quantity

import (
	"encoding/json"
	"strings"
	"testing"
)

func TestNumberWireContract(t *testing.T) {
	for input, want := range map[string]string{"0": "0", "-1.25": "-1.25", "9007199254740993.01": "9007199254740993.01", `"12.50"`: "12.5", strings.Repeat("9", 40): strings.Repeat("9", 40)} {
		var n Number
		if err := json.Unmarshal([]byte(input), &n); err != nil {
			t.Fatal(input, err)
		}
		out, err := json.Marshal(n)
		if err != nil || string(out) != want {
			t.Fatalf("%s: got %s (%v), want %s", input, out, err, want)
		}
	}
	for _, raw := range []string{"null", "1e3", "1E-3", strings.Repeat("9", 41), `"bad"`} {
		var n Number
		if json.Unmarshal([]byte(raw), &n) == nil {
			t.Errorf("accepted %s", raw)
		}
	}
}
