package users

import "strings"

// Mutation carries no credentials, portrait bytes or authenticated principal.
type Mutation struct {
	Operation, Status, NextStatus, Name, FirstName, LastName, Phone, Email string
	Owner, RemoveOnly                                                      bool
}
type Command struct{ Port, Name, FirstName, LastName, Phone, Email string }

func Plan(m Mutation) Command {
	trim := strings.TrimSpace
	switch m.Operation {
	case "create":
		if trim(m.FirstName) == "" || trim(m.LastName) == "" || trim(m.Email) == "" || trim(m.Phone) == "" {
			return Command{}
		}
		return Command{Port: "register", FirstName: trim(m.FirstName), LastName: trim(m.LastName), Phone: trim(m.Phone), Email: trim(m.Email)}
	case "profile":
		if m.RemoveOnly {
			return Command{Port: "portrait.remove"}
		}
		if trim(m.Name) == "" {
			return Command{}
		}
		port := "member.profile"
		if m.Owner {
			port = "owner.profile"
		}
		return Command{Port: port, Name: trim(m.Name), Phone: trim(m.Phone)}
	case "approve", "activate", "suspend", "role", "password":
		if m.Owner || m.Operation == "approve" && m.Status != "pending" || m.Operation == "activate" && m.Status != "disabled" || m.Operation == "suspend" && m.Status != "active" || (m.Operation == "password" || m.Operation == "role") && m.Status == "pending" {
			return Command{}
		}
		return Command{Port: "member." + m.Operation}
	}
	return Command{}
}
