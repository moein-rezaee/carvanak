package customer

// A missing province yields an empty city list under the legacy contract.
// A missing country returns a not-found fault.
func directoryRows(repo Repository, q Request) ([]Row, error) {
	key := map[string]string{"ByCountry": "countryId", "ByProvince": "provinceId"}[q.Action]
	if key != "" {
		parent := "Country"
		if key == "provinceId" {
			parent = "Province"
		}
		x, e := one(repo, parent, "id", q.ID)
		if e != nil {
			return nil, e
		}
		if x == nil {
			if parent == "Country" {
				return nil, missing(parent, q.ID)
			}
			return []Row{}, nil
		}
	}
	return repo.Find(table(q.Kind), key, q.ID)
}

// Location ancestry is assigned on creation and cannot be changed by edits.
func locationParents(r, in, old Row) {
	for _, key := range []string{"provinceId", "countryId"} {
		if old != nil {
			r[key] = old[key]
		} else {
			r[key] = in[key]
		}
	}
}
