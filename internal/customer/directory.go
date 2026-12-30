package customer

import (
	"sort"
	"strings"
)

var SearchFields = [...]string{"firstName", "lastName", "companyName", "email", "phoneNumber", "code", "economicCode", "nationalId"}

func list(repo Repository, q Request) (any, error) {
	if reader, ok := repo.(PageReader); ok && q.Action == "Paged" {
		return pageResult(repo, reader, q)
	}
	rows, e := directoryRows(repo, q)
	if e != nil {
		return nil, e
	}
	filtered := rows[:0]
outer:
	for _, r := range rows {
		if t := types[q.Kind]; t != "" && r.Text("customerType") != t {
			continue
		}
		for k, v := range q.Filters {
			v = strings.ToUpper(strings.TrimSpace(v))
			if v == "" {
				continue
			}
			match := func(s string) bool {
				s = strings.ToUpper(strings.TrimSpace(s))
				if q.Exact && (k == "phone" || k == "nationalId" || k == "firstName" || k == "lastName") {
					return s == v
				}
				return strings.Contains(s, v)
			}
			if k == "search" {
				found := match(strings.TrimSpace(r.Text("firstName") + " " + r.Text("lastName")))
				for _, field := range SearchFields {
					found = found || match(r.Text(field))
				}
				if found {
					continue
				}
			}
			if k == "phone" || k == "search" {
				if match(r.Text("phoneNumber")) {
					continue
				}
				phones, e := repo.Find("Phone", "customerId", r.Text("id"))
				if e != nil {
					return nil, e
				}
				found := false
				for _, p := range phones {
					if match(p.Text("number")) {
						found = true
						break
					}
				}
				if !found {
					continue outer
				}
			} else if !match(r.Text(k)) {
				continue outer
			}
		}
		filtered = append(filtered, r)
	}
	if q.Sort != "" {
		key := func(i int) string { return strings.ToUpper(strings.TrimSpace(filtered[i].Text(q.Sort))) }
		sort.SliceStable(filtered, func(i, j int) bool {
			if q.Desc {
				return key(i) > key(j)
			}
			return key(i) < key(j)
		})
	}
	if q.Action != "Paged" {
		return project(repo, q.Kind, filtered)
	}
	start := min(len(filtered), (q.Page-1)*q.Size)
	items, e := projectPage(repo, q, filtered[start:min(len(filtered), start+q.Size)])
	return Row{"items": items, "totalCount": len(filtered), "pageNumber": q.Page, "pageSize": q.Size}, e
}
