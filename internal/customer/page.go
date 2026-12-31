package customer

// PageReader returns the requested rows and their related records in one
// transaction. DTO construction stays in the domain, including under WASI.
type PageReader interface {
	ReadPage(Request) (PageData, error)
}
type PageData struct {
	Rows    []Row
	Total   int
	Related map[string][]Row
}
type pageLookup struct {
	Repository
	index map[[3]string][]Row
}

func (p pageLookup) Find(kind, key, value string) ([]Row, error) {
	return p.index[[3]string{kind, key, value}], nil
}
func pageResult(repo Repository, reader PageReader, q Request) (any, error) {
	page, err := reader.ReadPage(q)
	if err != nil {
		return nil, err
	}
	p := pageLookup{repo, map[[3]string][]Row{}}
	for kind, rows := range page.Related {
		key := "id"
		if kind == "Phone" || kind == "Address" {
			key = "customerId"
		}
		for _, row := range rows {
			k := [3]string{kind, key, row.Text(key)}
			p.index[k] = append(p.index[k], row)
		}
	}
	items, err := projectPage(p, q, page.Rows)
	return Row{"items": items, "totalCount": page.Total, "pageNumber": q.Page, "pageSize": q.Size}, err
}

func projectPage(repo Repository, q Request, rows []Row) ([]Row, error) {
	items, err := project(repo, q.Kind, rows)
	if err == nil && q.IncludePhone && q.Kind == "Customer" {
		for i, r := range rows {
			// Retain the original number only as a fallback for older records.
			phone := r.Text("phoneNumber")
			phones, _ := items[i]["phones"].([]Row)
			for _, entry := range phones {
				if entry["isPrimary"] == true && entry.Text("number") != "" {
					phone = entry.Text("number")
					break
				}
			}
			if phone != "" {
				items[i]["phoneNumber"] = phone
			}
		}
	}
	return items, err
}
