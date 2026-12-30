package customer

import (
	"github.com/google/uuid"
)

func saveChild(repo Repository, q Request, old Row) (Row, error) {
	in := q.Input
	k := q.Kind
	r := in.pick(fields[k])
	id := q.ID
	if old == nil {
		id = uuid.NewString()
	}
	r["id"] = id
	switch k {
	case "Address":
		r["cityId"] = in["cityId"]
		r.trim("title address postalCode description")
	case "Phone":
		if r["customerId"] == nil {
			r["customerId"] = old["customerId"]
		}
		if r["isPrimary"] == nil {
			r["isPrimary"] = false
		}
		r.trim("description")
		r["normalized"] = Phone(r.Text("number"))
	case "CustomerCategory":
		r.trim("title")
		if r["code"] == nil {
			r["code"] = 0
		}
	case "City", "Province":
		locationParents(r, in, old)
	}
	return Row{"id": id}, repo.Save(k, r)
}
