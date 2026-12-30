package web

import (
	"carvanak/internal/catalog"
	"encoding/json"
	"fmt"
	"github.com/google/uuid"
	"github.com/shopspring/decimal"
	"net/http"
	"net/url"
	"strconv"
	"strings"
)

// The Kit middleware serializes the base ProblemDetails type. Validation
// errors appear in detail in rule order, unlike MVC binding errors.
func serviceProblem(w http.ResponseWriter, r *http.Request, status int, code, title, detail string) {
	writeProblem(w, r, status, code, title, detail, "")
}
func writeProblem(w http.ResponseWriter, r *http.Request, status int, code, title, detail, messageFa string) {
	w.Header().Set("Content-Type", "application/problem+json")
	w.WriteHeader(status)
	problem := map[string]any{"type": "https://httpstatuses.io/" + strconv.Itoa(status), "status": status, "title": title, "detail": detail, "instance": r.URL.Path, "errorCode": code, "traceId": uuid.NewString()}
	if messageFa != "" {
		problem["messageFa"] = messageFa
	}
	json.NewEncoder(w).Encode(problem)
}

type violations []string

func (v *violations) add(key, msg string) { *v = append(*v, key+": "+msg) }
func (v violations) reject(w http.ResponseWriter, r *http.Request) bool {
	if len(v) == 0 {
		return false
	}
	serviceProblem(w, r, 400, "validation_error", "Validation failed.", strings.Join(v, " | "))
	return true
}
func (v *violations) required(field, label, value string) {
	if strings.TrimSpace(value) == "" {
		v.add(field, "'"+label+"' must not be empty.")
	}
}
func (v *violations) limit(field, value string, n int) {
	if size := length(value); size > n {
		v.add(field, fmt.Sprintf("The length of '%s' must be %d characters or fewer. You entered %d characters.", field, n, size))
	}
}
func (v *violations) negative(field, label string, negative bool) {
	if negative {
		v.add(field, "'"+label+"' must be greater than or equal to '0'.")
	}
}
func (v *violations) enum(field string, x int) {
	v.add(field, fmt.Sprintf("'%s' has a range of values which does not include '%d'.", field, x))
}
func validateQuery(w http.ResponseWriter, r *http.Request, q url.Values, kind, op string, parts []string) bool {
	fields := map[string][]string{}
	invalid := func(k, raw string) { fields[k] = []string{"The value '" + raw + "' is not valid."} }
	enumError := func(k string) {
		raw := q.Get(k)
		if _, err := strconv.ParseInt(strings.TrimSpace(raw), 10, 32); err == nil {
			fields[k] = []string{"The value '" + raw + "' is invalid."}
		} else {
			invalid(k, raw)
		}
	}
	boolean := func(k string) {
		if q.Has(k) {
			x := strings.TrimSpace(q.Get(k))
			if !strings.EqualFold(x, "true") && !strings.EqualFold(x, "false") {
				invalid(k, q.Get(k))
			}
		}
	}
	var v violations
	if kind == "product" || kind == "products" {
		boolean("applyCurrentFiscalYear")
	}
	if kind == "product" && op == "bycode" && len(parts) == 3 {
		v.required("Code", "Code", parts[2])
		v.limit("Code", parts[2], 128)
	}
	paged := kind == "product" && op == "" || op == "paged" && kind != "product" && kind != "products"
	if paged {
		for _, k := range []string{"pageNumber", "pageSize"} {
			if !q.Has(k) {
				continue
			}
			raw := q.Get(k)
			x, e := strconv.ParseInt(strings.TrimSpace(raw), 10, 32)
			if e != nil {
				invalid(k, raw)
				continue
			}
			q.Set(k, strconv.FormatInt(x, 10))
			if k == "pageNumber" && x < 1 {
				v.add("PageNumber", "Page number must be greater than 0.")
			}
			if k == "pageSize" && (x < 1 || x > 100) {
				v.add("PageSize", "Page size must be between 1 and 100.")
			}
		}
		if kind == "product" || kind == "item" || kind == "price" {
			dir := "sortDirection"
			if kind == "product" {
				dir = "order"
			}
			if option(q.Get(dir), "asc", "desc") == "" {
				enumError(dir)
			}
			if kind == "item" && option(q.Get("sortBy"), "title", "code", "barcode") == "" || kind == "price" && option(q.Get("sortBy"), "fee") == "" {
				enumError("sortBy")
			}
		}
		if kind == "product" || kind == "item" {
			for _, k := range []string{"title", "code", "barcode"} {
				if kind == "product" && k == "barcode" {
					continue
				}
				limit := 100
				if k == "title" {
					limit = 200
				}
				if strings.TrimSpace(q.Get(k)) != "" && length(q.Get(k)) > limit {
					v.add(strings.ToUpper(k[:1])+k[1:], fmt.Sprintf("%s cannot exceed %d characters.", k, limit))
				}
			}
		}
		if kind == "product" {
			boolean("includeInactive")
			if _, code := filter(q); code == "InvalidSortField" {
				raw := q.Get("sort")
				if _, err := strconv.Atoi(strings.TrimSpace(raw)); err == nil {
					fields["sort"] = []string{"The value '" + raw + "' is invalid."}
				} else {
					fields["sort"] = []string{"The input was not valid."}
				}
			}
			var lower *catalog.Number
			for _, k := range []string{"minPrice", "maxPrice"} {
				raw := strings.TrimSpace(q.Get(k))
				q.Set(k, raw)
				if raw == "" {
					continue
				}
				n, ok := queryDecimal(raw)
				if !ok {
					invalid(k, raw)
					continue
				}
				q.Set(k, n.String())
				if n.IsNegative() {
					v.add(strings.ToUpper(k[:1])+k[1:], k+" must be greater than or equal to 0.")
				}
				if k == "minPrice" {
					lower = &n
				} else if lower != nil && lower.Cmp(n.Decimal) > 0 {
					v.add("General", "minPrice must be less than or equal to maxPrice.")
				}
			}
			for _, raw := range q["saleTypeIds"] {
				if uuid.Validate(raw) != nil {
					invalid("saleTypeIds", raw)
				}
			}
		}
		if kind == "price" {
			for _, k := range []string{"saleTypeId", "itemId"} {
				x := strings.TrimSpace(q.Get(k))
				q.Set(k, x)
				if x != "" && uuid.Validate(x) != nil {
					v.add(strings.ToUpper(k[:1])+k[1:], k+" must be a valid GUID.")
				}
			}
		}
	}
	if len(fields) != 0 {
		problem(w, fields)
		return false
	}
	return !v.reject(w, r)
}

func masterInput(w http.ResponseWriter, r *http.Request, kind string, a *catalog.Master) bool {
	var input struct {
		*catalog.Master
		Title *string
	}
	input.Master = a
	if !body(w, r, &input) {
		return false
	}
	if input.Title == nil {
		problem(w, map[string][]string{"Title": {"The Title field is required."}})
		return false
	}
	a.Title = *input.Title
	var v violations
	if kind == "stock" {
		v.negative("Code", "Code", a.Code < 0)
	}
	v.required("Title", "Title", a.Title)
	v.limit("Title", a.Title, 200)
	if kind == "currency" {
		v.negative("PrecisionCount", "Precision Count", a.PrecisionCount < 0)
	}
	if kind == "saletype" && (a.Market < 1 || a.Market > 2) {
		v.enum("Market", int(a.Market))
	}
	return !v.reject(w, r)
}

func writeListing(w http.ResponseWriter, r *http.Request, store catalog.ListingWriter, kind, id string) {
	var item *catalog.ItemWrite
	var price *catalog.PriceWrite
	var v violations
	if id != "" {
		v.required("Id", "Id", id)
	}
	if r.Method != "DELETE" {
		if kind == "item" {
			a := catalog.ItemWrite{ItemDTO: catalog.ItemDTO{Type: 1}}
			item = &a
			if !body(w, r, &a) {
				return
			}
			v.required("Title", "Title", a.Title)
			v.limit("Title", a.Title, 256)
			v.required("Code", "Code", a.Code)
			v.limit("Code", a.Code, 128)
			if a.Barcode != nil {
				v.limit("Barcode", *a.Barcode, 128)
			}
			if a.Type < 1 || a.Type > 3 {
				v.enum("Type", a.Type)
			}
			if a.UnitsRatio != nil && !a.UnitsRatio.IsPositive() {
				v.add("UnitsRatio", "'Units Ratio' must be greater than '0'.")
			}
			v.negative("Weight", "Weight", a.Weight != nil && a.Weight.IsNegative())
			v.negative("Volume", "Volume", a.Volume != nil && a.Volume.IsNegative())
			v.negative("ConsumerFee", "Consumer Fee", a.ConsumerFee != nil && a.ConsumerFee.IsNegative())
			for _, x := range []struct {
				name, label string
				n           *catalog.Number
			}{{"TaxRate", "Tax Rate", a.TaxRate}, {"DutyRate", "Duty Rate", a.DutyRate}} {
				if x.n != nil && (x.n.IsNegative() || x.n.GreaterThan(catalog.Num(100).Decimal)) {
					v.add(x.name, fmt.Sprintf("'%s' must be between 0 and 100. You entered %s.", x.label, x.n.String()))
				}
			}
		} else {
			var a catalog.PriceWrite
			price = &a
			if !body(w, r, &a) {
				return
			}
			v.required("SaleTypeId", "Sale Type Id", a.SaleTypeId)
			v.required("ItemId", "Item Id", a.ItemId)
			v.required("CurrencyId", "Currency Id", a.CurrencyId)
			v.required("UnitId", "Unit Id", a.UnitId)
			v.negative("Fee", "Fee", a.Fee.IsNegative())
			v.negative("AdditionRate", "Addition Rate", a.AdditionRate.IsNegative())
			v.negative("UpperMargin", "Upper Margin", a.UpperMargin != nil && a.UpperMargin.IsNegative())
			v.negative("LowerMargin", "Lower Margin", a.LowerMargin != nil && a.LowerMargin.IsNegative())
		}
	}
	if v.reject(w, r) {
		return
	}
	var saved string
	var err error
	if kind == "item" {
		saved, err = store.WriteItem(r.Context(), id, item)
	} else {
		saved, err = store.WritePrice(r.Context(), id, price)
	}
	switch err {
	case nil:
		if id == "" {
			w.Header().Set("Location", strings.TrimSuffix(r.URL.Path, "/")+"/"+saved)
			reply(w, 201, map[string]string{"id": saved})
		} else {
			w.WriteHeader(204)
		}
	case catalog.Invalid:
		bad(w, "ValidationFailed")
	case catalog.Missing:
		problem(w, nil)
	case catalog.InUse:
		reply(w, 409, map[string]string{"code": "InUse"})
	default:
		unexpected(w, r)
	}
}

func validateLines(w http.ResponseWriter, r *http.Request, kind string, items []catalog.RequestLine) bool {
	var v violations
	if len(items) == 0 {
		msg := "Items must not be empty."
		if kind == "catalog" {
			msg = "Items list cannot be empty."
		}
		v.add("Items", msg)
	}
	for i, x := range items {
		p := fmt.Sprintf("Items[%d].", i)
		if kind == "catalog" {
			if x.ItemId == "" || x.ItemId == uuid.Nil.String() {
				v.add(p+"ItemId", "Item ID is required.")
			}
			if x.RequestedQty <= 0 {
				v.add(p+"RequestedQty", "Requested quantity must be greater than 0.")
			}
			continue
		}
		if kind == "price" {
			v.required(p+"SaleTypeId", "Sale Type Id", x.SaleTypeId)
		}
		v.required(p+"ItemId", "Item Id", x.ItemId)
		if kind == "stock" && !x.Quantity.IsPositive() {
			v.add(p+"Quantity", "'Quantity' must be greater than '0'.")
		}
	}
	return !v.reject(w, r)
}

// Checkout binds ItemId as a Guid before MediatR validation. Stock and
// price requests use string IDs and must not go through this conversion.
func checkoutBody(w http.ResponseWriter, r *http.Request) ([]catalog.RequestLine, bool) {
	var input struct {
		Items []struct {
			ItemId       string
			RequestedQty int32
			UnitId       *string
			SaleTypeId   string
		}
	}
	if !body(w, r, &input) {
		return nil, false
	}
	lines := make([]catalog.RequestLine, len(input.Items))
	for i, x := range input.Items {
		lines[i] = catalog.RequestLine{ItemId: strings.ToLower(x.ItemId), RequestedQty: x.RequestedQty, SaleTypeId: x.SaleTypeId, UnitId: x.UnitId}
	}
	return lines, true
}

// The legacy API permits cross-origin reads without credentials. Native
// cookie-authenticated writes retain the outer cross-origin protection.
func catalogCORS(w http.ResponseWriter, r *http.Request) bool {
	if r.Header.Get("Origin") == "" {
		return false
	}
	return allowOrigin(w, r, "*")
}
func allowOrigin(w http.ResponseWriter, r *http.Request, origin string) bool {
	w.Header().Set("Access-Control-Allow-Origin", origin)
	method := r.Header.Get("Access-Control-Request-Method")
	if r.Method != "OPTIONS" || method == "" {
		return false
	}
	w.Header().Set("Access-Control-Allow-Methods", method)
	if raw := r.Header.Get("Access-Control-Request-Headers"); raw != "" {
		keys := strings.Split(raw, ",")
		for i := range keys {
			keys[i] = strings.TrimSpace(keys[i])
		}
		w.Header().Set("Access-Control-Allow-Headers", strings.Join(keys, ","))
	}
	w.WriteHeader(http.StatusNoContent)
	return true
}

type catalogResponse struct {
	http.ResponseWriter
	sent bool
}

func (c *catalogResponse) WriteHeader(code int) { c.sent = true; c.ResponseWriter.WriteHeader(code) }
func (c *catalogResponse) Write(b []byte) (int, error) {
	c.sent = true
	return c.ResponseWriter.Write(b)
}
func catalogRecovery(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		out := &catalogResponse{ResponseWriter: w}
		defer func() {
			if cause := recover(); cause != nil {
				if out.sent || cause == http.ErrAbortHandler {
					panic(http.ErrAbortHandler)
				}
				unexpected(w, r)
			}
		}()
		next(out, r)
	}
}

var decimalMax = decimal.RequireFromString("79228162514264337593543950335")

// Bound the exponent before expanding a query value. System.Decimal has a
// 96-bit coefficient and a maximum scale of 28.
func queryDecimal(raw string) (catalog.Number, bool) {
	if len(raw) > 128 {
		return catalog.Number{}, false
	}
	x, err := decimal.NewFromString(raw)
	if err != nil {
		return catalog.Number{}, false
	}
	if x.IsZero() || x.Exponent() < -160 {
		return catalog.Num(0), true
	}
	if x.Exponent() > 28 || x.Abs().GreaterThan(decimalMax) {
		return catalog.Number{}, false
	}
	for scale := min(int32(28), max(int32(0), -x.Exponent())); scale >= 0; scale-- {
		n := x.RoundBank(scale)
		if n.Shift(scale).Abs().LessThanOrEqual(decimalMax) {
			return catalog.Number{Decimal: n}, true
		}
	}
	return catalog.Number{}, false
}

func legacyBinding(w http.ResponseWriter, r *http.Request, fields map[string][]string) {
	bindingProblem(w, r, fields, "")
}
func bindingProblem(w http.ResponseWriter, r *http.Request, fields map[string][]string, text string) {
	w.Header().Set("Content-Type", "application/problem+json")

	w.WriteHeader(400)
	data := map[string]any{"type": "https://httpstatuses.io/400", "title": "Validation failed.", "status": 400, "detail": "Refer to the errors collection for additional details.", "instance": r.URL.Path, "errors": fields, "errorCode": "validation_error", "traceId": uuid.NewString()}
	if text != "" {
		data["messageFa"] = text
	}
	json.NewEncoder(w).Encode(data)
}
