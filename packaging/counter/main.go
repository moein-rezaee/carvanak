// A guest with no host imports. State is supplied by the isolated store.
package main

import (
	"encoding/json"
	"os"
)

func main() {
	var in struct {
		Method string
		State  struct {
			Count int `json:"count"`
		}
	}
	if json.NewDecoder(os.Stdin).Decode(&in) != nil {
		return
	}
	send := json.NewEncoder(os.Stdout)
	switch in.Method {
	case "probe":
		send.Encode(map[string]bool{"ok": true})
	case "get":
		send.Encode(map[string]any{"result": in.State})
	case "post":
		in.State.Count++
		send.Encode(map[string]any{"result": in.State, "state": in.State})
	}
}
