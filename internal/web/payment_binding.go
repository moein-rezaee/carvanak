package web

import (
	"bytes"
	"encoding/json"
	"net/http"
	"slices"
	"strconv"
	"strings"

	"carvanak/internal/payment"
	"github.com/google/uuid"
)

func (a PaymentAPI) cors(w http.ResponseWriter, r *http.Request) bool {
	origin := r.Header.Get("Origin")
	if origin == "" {
		return false
	}
	if slices.Contains(a.Origins, origin) {
		if len(a.Origins) > 1 {
			w.Header().Add("Vary", "Origin")
		}
		return allowOrigin(w, r, origin)
	}
	if r.Method == "OPTIONS" && r.Header.Get("Access-Control-Request-Method") != "" {
		w.WriteHeader(204)
		return true
	}
	return false
}
func paymentUnauthorized(w http.ResponseWriter) {
	w.Header().Set("Content-Type", "application/problem+json")
	w.WriteHeader(401)
	json.NewEncoder(w).Encode(map[string]any{"type": "https://tools.ietf.org/html/rfc9110#section-15.5.2", "status": 401, "title": "Unauthorized", "traceId": uuid.NewString()})
}

type nullableBankInt int64

func (n *nullableBankInt) UnmarshalJSON(b []byte) error {
	if string(b) == "null" {
		*n = 0
		return nil
	}
	v, e := strconv.ParseInt(strings.Trim(string(b), "\""), 10, 64)
	*n = nullableBankInt(v)
	return e
}
func paymentTypes(w http.ResponseWriter, r *http.Request, raw []byte, _ any) bool {
	schema := map[string]string{}
	add := func(keys, typ string) {
		for _, key := range strings.Fields(keys) {
			schema[key] = typ
		}
	}
	dto := "StartPaymentRequest"
	switch strings.ToLower(strings.TrimSuffix(r.URL.Path, "/")) {
	case "/callback/irantarakonesh":
		dto = "IranTarakoneshCallbackRequest"
		add("mobile refnum key paymentid description", "System.String")
		add("amount wage merchantpayout", nullableType+"System.Int64]")
		add("status", nullableType+"System.Int32]")
	case "/v1/api/payment/verify":
		dto = "VerifyPaymentRequest"
		add("paymentid", "System.Guid")
		add("referencenumber refnum resnum", "System.String")
	case "/v1/api/payment/refund":
		dto = "RefundPaymentRequest"
		add("paymentid", "System.Guid")
	default:
		add("callbackurl returnurl", "System.String")
		add("amount", "System.Decimal")
		add("provider", "PaymentService.Domain.Entities.PaymentProvider")
		if strings.HasSuffix(strings.ToLower(strings.TrimSuffix(r.URL.Path, "/")), "/wallettopups") {
			dto = "StartWalletTopUpRequest"
			add("confirmed", "System.Boolean")
			add("topupintentid", nullableType+"System.Guid]")
		} else {
			add("orderid invoiceid", "System.String")
		}
	}
	d := json.NewDecoder(bytes.NewReader(raw))
	d.UseNumber()
	invalid := func(path, typ string) bool {
		fields := map[string][]string{path: {"The JSON value could not be converted to " + typ + ". Path: " + path + " | " + position(raw[:d.InputOffset()])}}
		requireField(fields, "request")
		customerBinding(w, r, fields)
		return false
	}
	if tok, _ := d.Token(); tok != json.Delim('{') {
		return invalid("$", "PaymentService.Api.Contracts.Payments."+dto)
	}
	fields := map[string][]string{}
	for d.More() {
		key, _ := d.Token()
		name := key.(string)
		k := strings.ToLower(name)
		typ := schema[k]
		var v json.RawMessage
		if d.Decode(&v) != nil {
			return invalid("$", "PaymentService.Api.Contracts.Payments."+dto)
		}
		if typ == "" {
			continue
		}
		null := string(v) == "null"
		if null && strings.HasPrefix(typ, nullableType) {
			continue
		}
		valid := !null
		switch typ {
		case "System.String":
			if null && k == "callbackurl" {
				requireField(fields, "CallbackUrl")
			}
			if null && k == "referencenumber" {
				requireField(fields, "ReferenceNumber")
			}
			valid = json.Unmarshal(v, new(string)) == nil
		case "System.Guid", nullableType + "System.Guid]":
			valid = len(v) == 38 && json.Unmarshal(v, new(uuid.UUID)) == nil
		case "System.Decimal":
			valid = json.Unmarshal(v, new(payment.Amount)) == nil
		case "System.Boolean":
			valid = valid && json.Unmarshal(v, new(bool)) == nil
		case nullableType + "System.Int32]", nullableType + "System.Int64]":
			bits := 64
			if k == "status" {
				bits = 32
			}
			_, err := strconv.ParseInt(strings.Trim(string(v), "\""), 10, bits)
			valid = err == nil
		default:
			valid = valid && json.Unmarshal(v, new(int32)) == nil
		}
		if !valid {
			return invalid("$."+name, typ)
		}
	}
	if len(fields) > 0 {
		customerBinding(w, r, fields)
		return false
	}
	return true
}
