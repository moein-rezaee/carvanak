package web

// Presentation only. Preserve operation IDs for generated clients.
var userReferenceLabels = map[string]struct{ group, name string }{
	"list-members":          {"Members", "ListUsers"},
	"panel-member-details":  {"Members", "GetUser"},
	"create-panel-member":   {"Members", "CreateUser"},
	"profile-panel-member":  {"Members", "EditProfile"},
	"approve-panel-member":  {"AccountStatus", "ApproveUser"},
	"suspend-panel-member":  {"AccountStatus", "SuspendUser"},
	"activate-panel-member": {"AccountStatus", "ActivateUser"},
	"assignable-roles":      {"Access", "ListRoles"},
	"role-panel-member":     {"Access", "ChangeRole"},
	"password-panel-member": {"Access", "ResetPassword"},
}

var roleReferenceLabels = map[string]struct{ group, name string }{
	"list-roles":   {"Roles", "ListRoles"},
	"create-roles": {"Roles", "CreateRole"},
	"update-roles": {"Roles", "UpdateRole"},
	"delete-roles": {"Roles", "DeleteRole"},
}
