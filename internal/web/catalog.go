package web

import (
	"carvanak/internal/catalog"

	"encoding/json"
	"github.com/google/uuid"
	"io"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"unicode/utf16"
)

func reply(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(v)
}
func problem(w http.ResponseWriter, fields map[string][]string) {
	status, title, section := 404, "Not Found", "15.5.5"
	if fields != nil {
		status, title, section = 400, "One or more validation errors occurred.", "15.5.1"
	}
	data := map[string]any{"title": title, "status": status, "type": "https://tools.ietf.org/html/rfc9110#section-" + section, "traceId": uuid.NewString()}
	if fields != nil {
		data["errors"] = fields
	}
	w.Header().Set("Content-Type", "application/problem+json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(data)
}
func bad(w http.ResponseWriter, code string) { reply(w, 400, map[string]string{"code": code}) }
func (p paging) offset(n int) int            { return min((p.number-1)*p.size, n) }

type paging struct{ number, size int }

func pageOf[T any](p paging, a []T) any {
	i := p.offset(len(a))
	return map[string]any{"items": a[i:min(len(a), i+p.size)], "pageNumber": p.number, "pageSize": p.size, "totalCount": len(a)}
}
func readPage(q url.Values) (paging, string) {
	p := paging{1, 20}
	if q.Has("pageNumber") {
		p.number, _ = strconv.Atoi(q.Get("pageNumber"))
	}
	if q.Has("pageSize") {
		p.size, _ = strconv.Atoi(q.Get("pageSize"))
	}
	if p.number < 1 || p.number > 2147483647 {
		return p, "InvalidPageNumber"
	}
	if p.size < 1 || p.size > 100 {
		return p, "InvalidPageSize"
	}
	return p, ""
}
func pick[T any](w http.ResponseWriter, p paging, a []T, id string, key func(T) string) {
	if id == "" {
		reply(w, 200, a)
		return
	}
	if strings.EqualFold(id, "paged") {
		reply(w, 200, pageOf(p, a))
		return
	}
	for _, v := range a {
		if strings.EqualFold(key(v), id) {
			reply(w, 200, v)
			return
		}
	}
	problem(w, nil)
}
func option(v string, keys ...string) string {
	if v == "" {
		return keys[0]
	}
	for i, k := range keys {
		if strings.EqualFold(k, v) || v == strconv.Itoa(i+1) {
			return k
		}
	}
	return ""
}
func length(v string) int { return len(utf16.Encode([]rune(v))) }
func filter(q url.Values) (catalog.Filter, string) {
	f := catalog.Filter{Title: q.Get("title"), Category: q.Get("category"), Code: q.Get("code")}
	sort := strings.ToLower(strings.TrimSpace(q.Get("sort")))
	switch sort {
	case "price.value":
		sort = "pricevalue"
	case "tax_rate":
		sort = "taxrate"
	case "duty", "duty_rate":
		sort = "dutyrate"
	}
	f.Sort = option(sort, "title", "code", "pricevalue", "weight", "volume", "taxrate", "dutyrate", "stock")
	if f.Sort == "" {
		return f, "InvalidSortField"
	}
	dir := option(q.Get("order"), "asc", "desc")
	if dir == "" {
		return f, "InvalidSortDirection"
	}
	f.Desc = dir == "desc"
	if q.Has("includeInactive") {
		v := strings.ToLower(strings.TrimSpace(q.Get("includeInactive")))
		if v != "true" && v != "false" {
			return f, "InvalidIncludeInactive"
		}
		f.IncludeInactive = v == "true"
	}
	if strings.TrimSpace(f.Title) != "" && length(f.Title) > 200 {
		return f, "InvalidTitle"
	}
	if strings.TrimSpace(f.Code) != "" && length(f.Code) > 100 {
		return f, "InvalidCode"
	}
	for _, k := range []string{"minPrice", "maxPrice"} {
		if q.Get(k) == "" {
			continue
		}
		var n catalog.Number
		if n.UnmarshalJSON([]byte(q.Get(k))) != nil || n.IsNegative() {
			if k == "minPrice" {
				return f, "InvalidMinPrice"
			}
			return f, "InvalidMaxPrice"
		}
		if k == "minPrice" {
			f.Min = &n
		} else {
			f.Max = &n
		}
	}
	if f.Min != nil && f.Max != nil && f.Min.Cmp(f.Max.Decimal) > 0 {
		return f, "InvalidRange"
	}
	for _, id := range q["saleTypeIds"] {
		v, e := uuid.Parse(id)
		if e != nil {
			return f, "InvalidIdentifier"
		}
		f.SaleTypes = append(f.SaleTypes, v.String())
	}
	return f, ""
}
func catalogHTTP(s catalog.Service, authenticate catalogAuthenticator) http.HandlerFunc {
	store := s.Store
	reports := s.Reports()
	return catalogRecovery(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-store")
		if catalogCORS(w, r) {
			return
		}
		parts := strings.Split(strings.Trim(strings.TrimPrefix(r.URL.Path, "/v1/api/"), "/"), "/")
		kind := strings.ToLower(parts[0])
		id := ""
		if len(parts) > 1 {
			id = parts[1]
		}
		op := strings.ToLower(id)
		read := r.Method == "GET" || r.Method == "HEAD"
		route, ok := routeFor(r.Method, r.URL.Path)
		if !ok {
			var allowed []string
			for _, method := range []string{"GET", "POST", "PUT", "DELETE"} {
				if _, found := routeFor(method, r.URL.Path); found {
					allowed = append(allowed, method)
				}
			}
			if len(allowed) > 0 {
				w.Header().Set("Allow", strings.Join(allowed, ","))
				w.WriteHeader(405)
				return
			}
			w.WriteHeader(404)
			return
		}
		if route.Permission != "" {
			user, ok := authenticate(r)
			if !ok {
				w.WriteHeader(401)
				return
			}
			if !user.allows(route) {
				w.WriteHeader(403)
				return
			}
		}
		if !read && r.Method != "DELETE" && !bindCatalog(w, r, kind, op) {
			return
		}
		segments := strings.Split(strings.Trim(route.Path, "/"), "/")[2:]
		for i, part := range segments {
			if strings.HasPrefix(part, "{") && strings.TrimSpace(parts[i]) == "" {
				fields := map[string][]string{}
				requireField(fields, strings.Trim(part, "{}"))
				problem(w, fields)
				return
			}
		}
		q := r.URL.Query()
		for _, key := range []string{"pageNumber", "pageSize", "sortBy", "sortDirection", "order", "sort", "code", "title", "category", "minPrice", "maxPrice", "barcode", "saleTypeIds", "saleTypeId", "itemId", "includeInactive", "applyCurrentFiscalYear", "trackId"} {
			for k, values := range q {
				if k != key && strings.EqualFold(k, key) {
					q[key] = append(q[key], values...)
					delete(q, k)
				}
			}
		}
		if kind == "product" && op == "withoutimageexcel" && read {
			if len(parts) == 2 {
				v, _ := reports.Get(q.Get("trackId"), true)
				if v.URL != nil {
					scheme := "http"
					if r.TLS != nil {
						scheme = "https"
					}
					link := (&url.URL{Scheme: scheme, Host: r.Host, Path: *v.URL}).String()
					v.URL = &link
				}
				reply(w, 200, reportStatus(v))
				return
			}
			if len(parts) == 4 && strings.EqualFold(parts[2], "download") {
				job, found := reports.Get(parts[3], false)
				status := 200
				switch {
				case !found:
					status = 404
				case job.Status == "pending":
					status = 409
					job.Message = "گزارش هنوز آماده نشده است. چند لحظه دیگر دوباره تلاش کنید."
				case job.Status == "failed":
					status = 422
				}
				if status != 200 {
					reply(w, status, map[string]string{"trackId": parts[3], "message": job.Message})
					return
				}
				w.Header().Set("Content-Type", "application/vnd.ms-excel")
				filename := "catalog-products-without-images-" + job.Completed.UTC().Format("20060102150405") + ".xls"
				w.Header().Set("Content-Disposition", "attachment; filename="+filename+"; filename*=UTF-8''"+filename)
				w.Write(job.Content)
				return
			}
			w.WriteHeader(404)
			return
		}
		if !read && ((r.Method == "POST" && id == "") || ((r.Method == "PUT" || r.Method == "DELETE") && id != "")) && len(parts) <= 2 {
			switch kind {
			case "stock", "unit", "currency", "saletype":
				var input *catalog.Master
				if r.Method != "DELETE" {
					input = &catalog.Master{}
					if !masterInput(w, r, kind, input) {
						return
					}
				}
				saved, err := catalog.ChangeMaster(r.Context(), store, kind, id, input)
				switch err {
				case catalog.Invalid:
					bad(w, "ValidationFailed")
				case catalog.Missing:
					problem(w, nil)
				case catalog.InUse:
					reply(w, 409, map[string]string{"code": "InUse"})
				case nil:
					if id == "" {
						w.Header().Set("Location", strings.TrimSuffix(r.URL.Path, "/")+"/"+saved)
						reply(w, 201, map[string]string{"id": saved})
					} else {
						w.WriteHeader(204)
					}
				default:
					unexpected(w, r)
				}
				return
			case "price", "item":
				writeListing(w, r, store, kind, id)
				return
			}
		}
		if kind == "catalog" && op == "checkoutvalidate" && r.Method == "POST" {
			lines, ok := checkoutBody(w, r)
			if !ok || !validateLines(w, r, "catalog", lines) {
				return
			}
			res, err := catalog.ValidateCheckout(r.Context(), store, store, lines)
			if err != nil {
				bad(w, err.Error())
				return
			}
			reply(w, 200, res)
			return
		}
		if read && !validateQuery(w, r, q, kind, op, parts) {
			return
		}
		if r.Method == "POST" && len(parts) == 2 {
			batch(w, r, store, kind+"/"+op)
			return
		}
		snap, e := store.Snapshot(r.Context())
		if e != nil {
			unexpected(w, r)
			return
		}
		if !read {
			w.WriteHeader(405)
			return
		}
		if len(parts) == 3 && kind == "products" && strings.EqualFold(parts[2], "verify") {
			v := catalog.ProductVerifyResponse{Sku: id}
			if p := snap.Product(id, true); p != nil {
				v.Sku = p.Code
				v.Active = p.IsActive
				v.Exists = true
				v.Title = &p.Title
				v.ProductId = &p.Id
				v.Stock = p.Stock
			}
			reply(w, 200, v)
			return
		}
		if len(parts) == 3 && kind == "product" && op == "bycode" {
			product(w, r, s.Media, snap.Product(parts[2], true))
			return
		}
		if len(parts) > 2 {
			w.WriteHeader(404)
			return
		}
		p, _ := readPage(q)
		switch kind {
		case "defaults":
			if id == "" {
				reply(w, 200, snap.Defaults())
				return
			}
		case "product":
			if id != "" {
				product(w, r, s.Media, snap.Product(id, false))
				return
			}
			f, code := filter(q)
			if code != "" {
				bad(w, code)
				return
			}
			a := snap.Products(f)
			i := p.offset(len(a))
			s.Media.Fill(r.Context(), a[i:min(len(a), i+p.size)], false)
			reply(w, 200, pageOf(p, a))
			return
		case "unit":
			pick(w, p, snap.Units, id, func(v catalog.UnitDTO) string { return v.Id })
			return
		case "currency":
			pick(w, p, snap.Currencies, id, func(v catalog.CurrencyDTO) string { return v.Id })
			return
		case "stock":
			pick(w, p, snap.Stocks, id, func(v catalog.StockDTO) string { return v.Id })
			return
		case "saletype":
			pick(w, p, snap.SaleTypes, id, func(v catalog.SaleTypeDTO) string { return v.Id })
			return
		case "item", "price":
			if id == "" {
				break
			}
			if op != "paged" {
				q = url.Values{}
			}
			dir := option(q.Get("sortDirection"), "asc", "desc")
			if kind == "item" {
				sort := option(q.Get("sortBy"), "title", "code", "barcode")
				all := op == "paged" && q.Get("includeInactive") == "true"
				if all {
					user, ok := authenticate(r)
					if !ok || user.Role != "SuperAdmin" {
						w.WriteHeader(403)
						return
					}
				}
				pick(w, p, snap.ListItems(q.Get("title"), q.Get("code"), q.Get("barcode"), sort, dir == "desc", all), id, func(v catalog.ItemDTO) string { return v.Id })
				return
			}
			pick(w, p, snap.FilterPrices(q.Get("itemId"), q.Get("saleTypeId"), dir == "desc"), id, func(v catalog.PriceDTO) string { return v.Id })
			return
		}
		w.WriteHeader(404)
	})
}
func product(w http.ResponseWriter, r *http.Request, m *catalog.MediaResolver, p *catalog.ProductDTO) {
	if p == nil {
		problem(w, nil)
		return
	}
	a := []catalog.ProductDTO{*p}
	m.Fill(r.Context(), a, true)
	reply(w, 200, a[0])
}
func body(w http.ResponseWriter, r *http.Request, out any) bool {
	d := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20))
	if d.Decode(out) != nil || d.Decode(new(any)) != io.EOF {
		bad(w, "InvalidBody")
		return false
	}
	return true
}
func batch(w http.ResponseWriter, r *http.Request, store catalog.Reader, path string) {
	if path == "item/validatebatch" {
		var ids []*string
		if !body(w, r, &ids) {
			return
		}
		if ids == nil {
			bad(w, "InvalidBody")
			return
		}
		s, err := store.Snapshot(r.Context())
		if err != nil {
			unexpected(w, r)
			return
		}
		out := []catalog.ItemValidationDTO{}
		for _, id := range ids {
			if id == nil {
				out = append(out, catalog.ItemValidationDTO{})
				continue
			}
			out = append(out, s.Validate(*id))
		}
		reply(w, 200, out)
		return
	}
	kind, _, _ := strings.Cut(path, "/")
	var input struct{ Items []catalog.RequestLine }
	if kind == "stock" {
		var a struct {
			Items []struct {
				ItemId   string
				UnitId   *string
				Quantity catalog.Number
			}
		}
		if !body(w, r, &a) {
			return
		}
		for _, line := range a.Items {
			input.Items = append(input.Items, catalog.RequestLine{ItemId: line.ItemId, UnitId: line.UnitId, Quantity: line.Quantity})
		}
	} else {
		var a struct {
			Items []struct {
				ItemId, SaleTypeId string
				UnitId             *string
			}
		}
		if !body(w, r, &a) {
			return
		}
		for _, line := range a.Items {
			input.Items = append(input.Items, catalog.RequestLine{ItemId: line.ItemId, UnitId: line.UnitId, SaleTypeId: line.SaleTypeId})
		}
	}
	if !validateLines(w, r, kind, input.Items) {
		return
	}
	s, err := store.Snapshot(r.Context())
	if err != nil {
		unexpected(w, r)
		return
	}
	out := []any{}
	for _, q := range input.Items {
		if kind == "stock" {
			out = append(out, s.Availability(q))
		} else {
			out = append(out, s.Resolve(q))
		}
	}
	reply(w, 200, out)
}

// Match DateTimeOffset serialization without changing the domain clock.
func reportStatus(job catalog.Report) any {
	const layout = "2006-01-02T15:04:05.9999999-07:00"
	var completed *string
	if job.Completed != nil {
		v := job.Completed.UTC().Format(layout)
		completed = &v
	}
	return struct {
		catalog.Report
		Requested string  `json:"requestedAtUtc"`
		Completed *string `json:"completedAtUtc"`
	}{job, job.Requested.UTC().Format(layout), completed}
}
