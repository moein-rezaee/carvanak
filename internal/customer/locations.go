package customer

// Geography is optional. Its local adapter can use the current transaction
// and its page cache. Remote implementations can ignore the repository.
type Geography interface {
	Rows(Repository, string, string, string) ([]Row, error)
	Project(Repository, string, Row) (Row, error)
	Change(Repository, string, string, string, Row, bool) (Row, error)
}

func geographic(k string) bool { return k == "City" || k == "Country" || k == "Province" }
func unavailable() error       { return Fault{503, "geography_unavailable", "Geography unavailable."} }
func directoryRows(repo Repository, q Request) ([]Row, error) {
	if geographic(q.Kind) {
		return repo.Geography().Rows(repo, q.Kind, q.Action, q.ID)
	}
	return repo.Find(table(q.Kind), "", q.ID)
}
func location(repo Repository, k, id string) (Row, error) {
	if repo.Geography() == nil {
		return nil, unavailable()
	}
	rows, e := repo.Geography().Rows(repo, k, "Get", id)
	if e != nil || len(rows) == 0 {
		return nil, e
	}
	return rows[0], nil
}
