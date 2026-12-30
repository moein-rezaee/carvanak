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
	var q struct {
		Mutation users.Mutation
		users.Query
		Method string
	}
	if json.NewDecoder(os.Stdin).Decode(&q) != nil {
		os.Exit(1)
	}
	if q.Method == "plan" {
		json.NewEncoder(os.Stdout).Encode(users.Plan(q.Mutation))
		return
	}
	if q.Method == "probe" {
		os.Stdout.WriteString(`{"ok":true}`)
		return
	}
	if _, err := users.List(context.Background(), directory{}, q.Query); err != nil {
		os.Stdout.WriteString("null")
	}
}
