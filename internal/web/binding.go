package web

import (
	"bytes"
	"carvanak/internal/catalog"
	"encoding/json"
	"fmt"
	"github.com/google/uuid"
	"io"
	"mime"
	"net/http"
	"strings"
)

func unexpected(w http.ResponseWriter, r *http.Request) {
	serviceProblem(w, r, 500, "server_error", "Unexpected server error.", "An unexpected error occurred. Please try again later.")
}
func requireField(fields map[string][]string, name string) {
	fields[name] = []string{"The " + name + " field is required."}
}
func bindingFailure(w http.ResponseWriter, param, key, message string) {
	fields := map[string][]string{key: {message}}
	requireField(fields, param)
	problem(w, fields)
}
func position(prefix []byte) string {
	return fmt.Sprintf("LineNumber: %d | BytePositionInLine: %d.", bytes.Count(prefix, []byte("\n")), len(prefix)-1-bytes.LastIndexByte(prefix, '\n'))
}

// Keep the compatibility endpoint's model binding separate from the native editor.
func bindCatalog(w http.ResponseWriter, r *http.Request, kind, op string) bool {
	media, _, err := mime.ParseMediaType(r.Header.Get("Content-Type"))
	if err != nil || media != "application/json" && media != "text/json" && !(strings.HasPrefix(media, "application/") && strings.HasSuffix(media, "+json")) {
		w.Header().Set("Content-Type", "application/problem+json")
		w.WriteHeader(415)
		json.NewEncoder(w).Encode(map[string]any{"type": "https://tools.ietf.org/html/rfc9110#section-15.5.16", "status": 415, "title": "Unsupported Media Type", "traceId": uuid.NewString()})
		return false
	}
	raw, err := io.ReadAll(http.MaxBytesReader(w, r.Body, 1<<20))
	if err != nil {
		w.WriteHeader(413)
		return false
	}
	param := "request"
	if kind == "item" && op == "validatebatch" {
		param = "itemIds"
	}
	trimmed := bytes.TrimSpace(raw)
	if len(trimmed) == 0 || string(trimmed) == "null" {
		bindingFailure(w, param, "", "A non-empty request body is required.")
		return false
	}
	if param == "itemIds" && trimmed[0] != '[' {
		bindingFailure(w, param, "$", "The JSON value could not be converted to System.String[]. Path: $ | "+position(raw[:bytes.IndexByte(raw, trimmed[0])+1]))
		return false
	}
	if !json.Valid(raw) {
		msg := "The input was not valid."
		var check json.RawMessage
		if err := json.Unmarshal(raw, &check); err != nil && err.Error() == "unexpected end of JSON input" && (trimmed[0] == '{' || trimmed[0] == '[') {
			msg = "Expected depth to be zero at the end of the JSON payload. There is an open JSON object or array that should be closed. Path: $ | " + position(raw)
		}
		bindingFailure(w, param, "$", msg)
		return false
	}
	if !checkTypes(w, r, kind, op, param, raw) {
		return false
	}
	r.Body = io.NopCloser(bytes.NewReader(raw))
	return true
}

// MVC reports offsets in UTF-8 bytes after the offending token, including
// the enclosing DTO name for positional record constructor arguments.
func conversionError(w http.ResponseWriter, param, path, typ string, raw []byte, end int64) {
	bindingFailure(w, param, path, "The JSON value could not be converted to "+typ+". Path: "+path+" | "+position(raw[:end]))
}
func checkTypes(w http.ResponseWriter, r *http.Request, kind, op, param string, raw []byte) bool {
	d := json.NewDecoder(bytes.NewReader(raw))
	d.UseNumber()
	first, _ := d.Token()
	if param == "itemIds" {
		for i := 0; d.More(); i++ {
			var value *string
			if d.Decode(&value) != nil {
				conversionError(w, param, fmt.Sprintf("$[%d]", i), "System.String", raw, d.InputOffset())
				return false
			}
		}
		return true
	}
	if first != json.Delim('{') {
		bindingFailure(w, param, "$", "The input was not valid.")
		return false
	}
	batch := kind == "catalog" || kind == "stock" && op == "checkavailabilitybatch" || kind == "price" && op == "resolvebatch"
	master := map[string]string{"currency": "Currency", "stock": "Stock", "unit": "Unit", "saletype": "SaleType"}[kind]
	fields := map[string][]string{}
	var readObject func(string, bool) bool
	readObject = func(prefix string, line bool) bool {
		for d.More() {
			token, err := d.Token()
			if err != nil {
				return false
			}
			key, ok := token.(string)
			if !ok {
				return false
			}
			path := prefix + "." + key
			k := strings.ToLower(key)
			if batch && !line && k == "items" {
				start, _ := d.Token()
				if start == nil {
					requireField(fields, "Items")
					continue
				}
				if start != json.Delim('[') {
					bindingFailure(w, param, path, "The input was not valid.")
					return false
				}
				for i := 0; d.More(); i++ {
					t, _ := d.Token()
					if t == nil {
						unexpected(w, r)
						return false
					}
					if t != json.Delim('{') {
						bindingFailure(w, param, path, "The input was not valid.")
						return false
					}
					if !readObject(fmt.Sprintf("%s[%d]", path, i), true) {
						return false
					}
					d.Token()
				}
				d.Token()
				continue
			}
			var b json.RawMessage
			if d.Decode(&b) != nil {
				return false
			}
			if string(b) == "null" && !line {
				for _, field := range []string{"Title", "Code", "SaleTypeId", "ItemId", "UnitId", "CurrencyId"} {
					if strings.EqualFold(field, key) && (kind == "item" && (field == "Code" || field == "Title") || kind == "price" && strings.HasSuffix(field, "Id")) {
						requireField(fields, field)
					}
				}
			}
			typ := ""
			switch {
			case line && kind == "catalog" && k == "itemid":
				typ = "System.Guid"
			case line && kind == "catalog" && k == "requestedqty":
				typ = "System.Int32"
			case line && kind == "stock" && k == "quantity":
				typ = "System.Decimal"
			case line && (k == "itemid" || k == "unitid" || k == "saletypeid" && kind != "stock"):
				typ = "System.String"
			case batch:
				continue
			case master != "":
				if k == "title" {
					typ = "System.String"
				}
				if kind == "stock" && k == "code" || kind == "currency" && k == "precisioncount" || kind == "saletype" && k == "market" {
					typ = "System.Int32"
				}
				if kind == "stock" && k == "isactive" || kind == "currency" && k == "ismain" || kind == "saletype" && k == "isavailable" {
					typ = "System.Boolean"
				}
			case kind == "item":
				switch k {
				case "type":
					typ = "CatalogService.Domain.Entities.ItemType"
				case "code", "title", "barcode", "primaryunitid", "secondaryunitid", "salegroupid", "codinggroupid", "purchasegroupid":
					typ = "System.String"
				case "isactive", "issellable", "isunitratioconstant", "istaxexempt", "brokersellable":
					typ = "System.Boolean"
				case "weight", "volume", "unitsratio", "consumerfee", "taxrate", "dutyrate":
					if string(b) != "null" {
						typ = "System.Decimal"
					}
				}
			case kind == "price":
				switch k {
				case "itemid", "saletypeid", "currencyid", "unitid", "tracingid", "customercategoryid":
					typ = "System.String"
				case "fee", "additionrate":
					typ = "System.Decimal"
				case "uppermargin", "lowermargin":
					if string(b) != "null" {
						typ = "System.Decimal"
					}
				case "canchangeinvoicefee", "canchangeinvoicediscount":
					typ = "System.Boolean"
				}
			}
			if typ == "" {
				continue
			}
			valid := string(b) != "null"
			switch typ {
			case "System.Guid":
				var id string
				valid = json.Unmarshal(b, &id) == nil && len(id) == 36 && uuid.Validate(id) == nil
			case "System.String":
				valid = json.Unmarshal(b, new(string)) == nil
			case "System.Boolean":
				valid = valid && json.Unmarshal(b, new(bool)) == nil
			case "System.Decimal":
				valid = json.Unmarshal(b, new(catalog.Number)) == nil
			default:
				valid = valid && json.Unmarshal(b, new(int32)) == nil
			}
			if !valid {
				if master != "" && !batch {
					action := "Create"
					if r.Method == "PUT" {
						action = "Update"
					}
					plural := master + "s"
					if kind == "currency" {
						plural = "Currencies"
					}
					typ = "CatalogService.Api.Contracts." + plural + "." + action + master + "Request"
				}
				conversionError(w, param, path, typ, raw, d.InputOffset())
				return false
			}
		}
		return true
	}
	if !readObject("$", false) {
		return false
	}
	if len(fields) > 0 {
		problem(w, fields)
		return false
	}
	return true
}
