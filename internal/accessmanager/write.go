package accessmanager

import "strings"

type Mutation struct {
	Operation, Name   string
	Scopes, Available []string
}
type Command struct {
	Port, Name string
	Scopes     []string
}

func Plan(m Mutation) Command {
	if m.Operation == "delete" {
		return Command{Port: "role.delete"}
	}
	if m.Operation != "create" && m.Operation != "update" || strings.TrimSpace(m.Name) == "" {
		return Command{}
	}
	valid := map[string]bool{}
	for _, k := range m.Available {
		valid[k] = true
	}
	for _, k := range m.Scopes {
		if !valid[k] {
			return Command{}
		}
		delete(valid, k)
	}
	return Command{Port: "role." + m.Operation, Name: strings.TrimSpace(m.Name), Scopes: m.Scopes}
}
