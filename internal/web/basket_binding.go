package web

import (
	"bytes"
	"carvanak/internal/basket"
	"encoding/json"
	"fmt"
	"github.com/google/uuid"
	"io"
	"mime"
	"net/http"
	"strconv"
	"strings"
)

const basketDTO = "BasketService.Api.Contracts.Me.MeBasket"

var basketRequests = map[string]string{"add": "Item", "update": "ItemUpdate", "merge": "Merge", "checkout": "Checkout", "applycoupon": "Coupon", "quotecoupon": "Coupon", "setaddress": "Address", "setdeliverymethod": "DeliveryMethod", "setpaymentmethod": "PaymentMethod"}

// Bind only the fields of the selected MVC request. Preserve wire names and
// UTF-8 token offsets for System.Text.Json conversion errors.
func bindBasket(w http.ResponseWriter, r *http.Request, q *basket.Command) bool {
	media, params, e := mime.ParseMediaType(r.Header.Get("Content-Type"))
	if e != nil || media != "application/json" && media != "text/json" && !(strings.HasPrefix(media, "application/") && strings.HasSuffix(media, "+json")) || params["charset"] != "" && !strings.EqualFold(params["charset"], "utf-8") {
		w.Header().Set("Content-Type", "application/problem+json")
		w.WriteHeader(415)
		json.NewEncoder(w).Encode(map[string]any{"type": "https://tools.ietf.org/html/rfc9110#section-15.5.16", "status": 415, "title": "Unsupported Media Type", "traceId": uuid.NewString()})
		return false
	}
	raw, e := io.ReadAll(http.MaxBytesReader(w, r.Body, 1<<20))
	if e != nil {
		w.WriteHeader(413)
		return false
	}
	fields := map[string][]string{}
	fail := func(key, msg string) bool {
		fields[key] = []string{msg}
		requireField(fields, "request")
		customerBinding(w, r, fields)
		return false
	}
	b := bytes.TrimSpace(raw)
	if len(b) == 0 || string(b) == "null" {
		return fail("", "A non-empty request body is required.")
	}
	if !json.Valid(raw) {
		msg := "The input was not valid."
		if b[0] == '{' || b[0] == '[' {
			var v json.RawMessage
			if err := json.Unmarshal(raw, &v); err != nil && err.Error() == "unexpected end of JSON input" {
				msg = "Expected depth to be zero at the end of the JSON payload. There is an open JSON object or array that should be closed. Path: $ | " + position(raw)
			}
		}
		return fail("$", msg)
	}
	d := json.NewDecoder(bytes.NewReader(raw))
	d.UseNumber()
	conversion := func(path, typ string) bool {
		return fail(path, "The JSON value could not be converted to "+typ+". Path: "+path+" | "+position(raw[:d.InputOffset()]))
	}
	dto := basketDTO + basketRequests[q.Operation] + "Request"
	if token, _ := d.Token(); token != json.Delim('{') {
		return conversion("$", dto)
	}
	seen := map[string]bool{}
	var read func(*basket.Input, string) bool
	read = func(line *basket.Input, prefix string) bool {
		for d.More() {
			key, _ := d.Token()
			name := key.(string)
			k := strings.ToLower(name)
			path := prefix + "." + name
			op := q.Operation
			if prefix != "$" {
				op = "add"
			} else {
				seen[k] = true
			}
			if op == "merge" && k == "guestbasketitems" {
				t, _ := d.Token()
				if t == nil {
					q.GuestBasketItems = nil
					continue
				}
				if t != json.Delim('[') {
					return conversion(path, "System.Collections.Generic.IReadOnlyCollection\x601["+basketDTO+"MergeItemRequest]")
				}
				q.GuestBasketItems = []basket.Input{}
				for d.More() {
					p := fmt.Sprintf("%s[%d]", path, len(q.GuestBasketItems))
					if t, _ := d.Token(); t != json.Delim('{') {
						return conversion(p, basketDTO+"MergeItemRequest")
					}
					var item basket.Input
					if !read(&item, p) {
						return false
					}
					q.GuestBasketItems = append(q.GuestBasketItems, item)
				}
				d.Token()
				continue
			}
			var target any
			typ := ""
			switch op + "/" + k {
			case "add/itemid":
				target = &line.ItemID
				typ = "System.Guid"
			case "add/saletypeid":
				target = &line.Sale
				typ = "System.Nullable\x601[System.Guid]"
			case "add/unitid":
				target = &line.Unit
				typ = "System.Nullable\x601[System.Guid]"
			case "add/quantity", "update/quantity":
				target = &line.Quantity
				typ = "System.Decimal"
			case "setaddress/addressid":
				target = &q.AddressID
				typ = "System.Guid"
			case "setdeliverymethod/deliverymethod":
				target = &q.DeliveryMethod
				typ = "BasketService.Domain.Enums.DeliveryMethodType"
			case "setpaymentmethod/paymentmethod":
				target = &q.PaymentMethod
				typ = "BasketService.Domain.Entities.PaymentMethod"
			case "checkout/deliverymethod":
				target = &q.DeliveryMethod
				typ = "System.Int32"
			case "checkout/paymentmethod":
				target = &q.PaymentMethod
				typ = "System.Int32"
			case "checkout/referralcode":
				target = &q.ReferralCode
				typ = "System.String"
			case "checkout/returnurl":
				target = &q.ReturnURL
				typ = "System.String"
			case "checkout/callbackurl":
				target = &q.CallbackURL
				typ = "System.String"
			case "applycoupon/couponcode", "quotecoupon/couponcode":
				target = &q.CouponCode
				typ = "System.String"
			}
			var value json.RawMessage
			d.Decode(&value)
			if target == nil {
				continue
			}
			null := string(value) == "null"
			if typ == "System.String" && null {
				requireField(fields, map[string]string{"returnurl": "ReturnUrl", "callbackurl": "CallbackUrl", "couponcode": "CouponCode", "referralcode": "ReferralCode"}[k])
				continue
			}
			valid := true
			switch x := target.(type) {
			case *int:
				text := string(value)
				if typ == "System.Int32" {
					text = strings.Trim(text, "\"")
				}
				n, err := strconv.ParseInt(text, 10, 32)
				valid = err == nil
				*x = int(n)
			case *uuid.UUID, **uuid.UUID:
				valid = (null && typ != "System.Guid" || len(value) == 38) && json.Unmarshal(value, target) == nil
			default:
				valid = json.Unmarshal(value, target) == nil
			}
			if !valid {
				if prefix != "$" {
					typ = basketDTO + "MergeItemRequest"
				}
				return conversion(path, typ)
			}
		}
		d.Token()
		return true
	}
	if !read(&q.Input, "$") {
		return false
	}
	if q.Operation == "merge" && q.GuestBasketItems == nil {
		requireField(fields, "GuestBasketItems")
	}
	if q.Operation == "checkout" {
		var missing []string
		for _, k := range []string{"returnUrl", "callbackUrl"} {
			if !seen[strings.ToLower(k)] {
				missing = append(missing, "'"+k+"'")
			}
		}
		if len(missing) > 0 {
			clear(fields)
			return fail("$", "JSON deserialization for type '"+dto+"' was missing required properties including: "+strings.Join(missing, ", ")+".")
		}
	}
	if len(fields) > 0 {
		customerBinding(w, r, fields)
		return false
	}
	return true
}
