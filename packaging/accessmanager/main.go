package main

import (
	"carvanak/internal/accessmanager"
	"context"
	"encoding/json"
	"os"
)

type source struct {
	RolesList              []accessmanager.Role
	Assignments, Available []string
	Mutation               accessmanager.Mutation
	Method                 string
}

func (s source) Roles(context.Context) ([]accessmanager.Role, []string, error) {
	return s.RolesList, s.Assignments, nil
}
func main() {
	var in source
	if json.NewDecoder(os.Stdin).Decode(&in) != nil {
		return
	}
	if in.Method == "plan" {
		json.NewEncoder(os.Stdout).Encode(accessmanager.Plan(in.Mutation))
		return
	}
	if in.Method == "probe" {
		os.Stdout.WriteString(`{"ok":true}`)
		return
	}
	result, err := accessmanager.List(context.Background(), in, in.Available)
	if err == nil {
		json.NewEncoder(os.Stdout).Encode(result)
	}
}
