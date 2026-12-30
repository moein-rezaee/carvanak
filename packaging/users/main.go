// Users guest. Only the validated directory request crosses the IAM port.
package main

import (
	"carvanak/internal/users"
	"context"
	"encoding/json"
	"os"
)

type directory struct{}

func (directory) ListMembers(_ context.Context, q users.Query) (users.Page, error) {
	return users.Page{}, json.NewEncoder(os.Stdout).Encode(q)
}
func main() {
	var q users.Query
	if json.NewDecoder(os.Stdin).Decode(&q) != nil {
		os.Exit(1)
	}
	if _, err := users.List(context.Background(), directory{}, q); err != nil {
		os.Stdout.WriteString("null")
	}
}
