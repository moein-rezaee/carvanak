package web

import (
	"bytes"
	"carvanak/internal/invoice"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
	"time"
)

// Walk in wire order so conversion failures identify the original field and
// byte offset even in the middle of a batch.
func invoiceTypes(w http.ResponseWriter, r *http.Request, raw []byte, _ any) bool {
	const prefix = "InvoiceService.Api.Contracts."
	name := map[string]string{
		"/v1/api/invoice":                  "Invoices.CreateInvoiceRequest",
		"/v1/api/invoice/batch":            "Invoices.CreateInvoicesBatchRequest",
		"/v1/api/invoice/basedonorder":     "Invoices.CreateInvoiceBasedOnOrderRequest",
		"/v1/api/invoice/basedonquotation": "Invoices.CreateInvoiceBasedOnQuotationRequest",
		"/v1/api/receipt":                  "Receipts.CreateStandaloneReceiptRequest",
		"/v1/api/receipt/basedoninvoice":   "Receipts.CreateReceiptBasedOnInvoiceRequest",
	}[strings.ToLower(strings.TrimSuffix(r.URL.Path, "/"))]
	d := json.NewDecoder(bytes.NewReader(raw))
	d.UseNumber()
	invalid := func(path, typ string) bool {
		f := map[string][]string{path: {"The JSON value could not be converted to " + typ + ". Path: " + path + " | " + position(raw[:d.InputOffset()])}}
		requireField(f, "request")
		customerBinding(w, r, f)
		return false
	}
	fields := map[string][]string{}
	var walk func(string, string, string) bool
	walk = func(dto, path, field string) bool {
		if t, _ := d.Token(); t != json.Delim('{') {
			if t == nil && field != "" {
				unexpected(w, r)
				return false
			}
			return invalid(path, prefix+dto)
		}
		for d.More() {
			key, _ := d.Token()
			k := key.(string)
			lower := strings.ToLower(k)
			p := path + "." + k
			child, label := "", ""
			switch {
			case dto == "Invoices.CreateInvoicesBatchRequest" && lower == "invoices":
				child = "Invoices.CreateInvoiceRequest"
				label = "Invoices"
			case dto == "Invoices.CreateInvoiceRequest" && lower == "items":
				child = "Invoices.CreateInvoiceItemRequest"
				label = "Items"
			case strings.HasPrefix(dto, "Receipts.Create") && lower == "drafts" && dto != "Receipts.CreateReceiptDraftRequest":
				child = "Receipts.CreateReceiptDraftRequest"
				label = "Drafts"
			}
			if child != "" {
				t, _ := d.Token()
				if t == nil {
					fields[field+label] = []string{"The " + label + " field is required."}
					continue
				}
				if t != json.Delim('[') {
					return invalid(p, "System.Collections.Generic.List\x601["+prefix+child+"]")
				}
				for i := 0; d.More(); i++ {
					if !walk(child, fmt.Sprintf("%s[%d]", p, i), fmt.Sprintf("%s%s[%d].", field, label, i)) {
						return false
					}
				}
				d.Token()
				continue
			}
			var v json.RawMessage
			if d.Decode(&v) != nil {
				return invalid(p, prefix+dto)
			}
			null := string(v) == "null"
			if null {
				required := map[string]string{"orderid": "OrderId", "quotationid": "QuotationId", "itemid": "ItemId", "currencyid": "CurrencyId", "saletypeid": "SaleTypeId", "customerid": "CustomerId", "invoiceid": "InvoiceId", "number": "Number", "bankaccountid": "BankAccountId", "phonenumber": "PhoneNumber"}
				if label := required[lower]; label != "" && !(dto == "Receipts.CreateStandaloneReceiptRequest" && (lower == "customerid" || lower == "currencyid")) {
					fields[field+label] = []string{"The " + label + " field is required."}
				}
			}
			switch lower {
			case "date":
				if strings.HasPrefix(dto, "Receipts.") {
					var date string
					if json.Unmarshal(v, &date) != nil {
						return invalid(p, "System.DateTime")
					}
					ok := false
					for _, layout := range []string{time.RFC3339Nano, "2006-01-02T15:04:05", "2006-01-02"} {
						if _, err := time.Parse(layout, date); err == nil {
							ok = true
							break
						}
					}
					if !ok {
						return invalid(p, "System.DateTime")
					}
				}
			case "price", "discount", "netprice", "quantity", "fee", "tax", "duty", "addition", "secondaryquantity", "amount":
				typ := "System.Double"
				if lower == "amount" {
					typ = "System.Decimal"
				}
				if lower == "tax" || lower == "duty" || lower == "addition" || lower == "secondaryquantity" {
					if null {
						continue
					}
					typ = nullableType + typ + "]"
				}
				if json.Unmarshal(v, new(invoice.Amount)) != nil {
					return invalid(p, typ)
				}
			case "orderid", "quotationid", "itemid", "customerid", "currencyid", "saletypeid", "stockid", "tracingid", "addressid", "invoiceid", "bankaccountid", "number", "phonenumber":
				if json.Unmarshal(v, new(string)) != nil {
					return invalid(p, "System.String")
				}
			}
		}
		d.Token()
		return true
	}
	if !walk(name, "$", "") {
		return false
	}
	if len(fields) != 0 {
		customerBinding(w, r, fields)
		return false
	}
	return true
}
