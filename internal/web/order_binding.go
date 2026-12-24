package web

import (
	"bytes"
	"carvanak/internal/order"
	"encoding/json"
	"fmt"
	"github.com/google/uuid"
	"net/http"
	"strings"
)

const orderContract = "OrderService.Api.Contracts.Orders."
const orderEnum = "OrderService.Domain.Entities."
const nullableType = "System.Nullable\x601["
const collectionType = "System.Collections.Generic.IReadOnlyCollection\x601["

func orderTypes(w http.ResponseWriter, r *http.Request, raw []byte, out any) bool {
	d := json.NewDecoder(bytes.NewReader(raw))
	d.UseNumber()
	fields := map[string][]string{}
	convert := func(path, typ string) bool {
		clear(fields)
		fields[path] = []string{"The JSON value could not be converted to " + typ + ". Path: " + path + " | " + position(raw[:d.InputOffset()])}
		requireField(fields, "request")
		customerBinding(w, r, fields)
		return false
	}
	types := map[string]string{}
	add := func(keys, typ string) {
		for _, k := range strings.Fields(keys) {
			types[k] = typ
		}
	}
	dto := "UpdateStatusRequest"
	switch out.(type) {
	case *order.Request:
		dto = "CreateOrderRequest"
		if strings.EqualFold(strings.TrimSuffix(r.URL.Path, "/"), "/v1/api/Me/Orders") {
			dto = "CreateMyOrderRequest"
		} else {
			add("customerid customerphone customeremail customerfirstname customerlastname customernationalid customercode notes description billingaddress billingcity billingstate billingpostcode", "System.String")
			types["customerlookupfields"] = "System.Collections.Generic.IReadOnlyList\x601[System.String]"
		}
		types["items"] = collectionType + orderContract + "CreateOrderItemRequest]"
		types["basketid"] = nullableType + "System.Guid]"
		types["totalamount"] = "System.Decimal"
		add("stockid currencyid saletypeid", "System.String")
	case *order.Patch:
		dto = "UpdateOrderRequest"
		types["status"] = nullableType + orderEnum + "OrderStatus]"
		types["totalamount"] = nullableType + "System.Decimal]"
	case *order.TopUp:
		dto = "CreateWalletTopUpOrderRequest"
		types["topupintentid"] = "System.Guid"
		types["amount"] = "System.Decimal"
		add("userid phonenumber", "System.String")
	case *struct{ IDs []uuid.UUID }:
		dto = "OrderStatusBatchRequest"
		types["ids"] = collectionType + "System.Guid]"
	default:
		types["status"] = orderEnum + "OrderStatus"
	}
	if dto == "CreateOrderRequest" || dto == "CreateMyOrderRequest" || dto == "UpdateOrderRequest" {
		types["addressid"] = "System.String"
		types["paymentmethod"] = nullableType + orderEnum + "PaymentMethod]"
		types["deliverymethod"] = nullableType + orderEnum + "DeliveryMethod]"
	}
	if t, _ := d.Token(); t != json.Delim('{') {
		return convert("$", orderContract+dto)
	}
	line := map[string]string{}
	for _, k := range strings.Fields("itemid productcode stockid tracingid saletypeid unitid") {
		line[k] = "System.String"
	}
	for _, k := range strings.Fields("quantity fee price discount netprice") {
		line[k] = "System.Double"
	}
	for _, k := range strings.Fields("secondaryquantity tax duty addition") {
		line[k] = nullableType + "System.Double]"
	}
	var object func(map[string]string, string, int) bool
	object = func(schema map[string]string, prefix string, index int) bool {
		for d.More() {
			key, _ := d.Token()
			name := key.(string)
			k := strings.ToLower(name)
			path := prefix + "." + name
			typ := schema[k]
			if strings.HasPrefix(typ, "System.Collections.Generic.") {
				t, _ := d.Token()
				if t == nil {
					if k == "items" {
						requireField(fields, "Items")
					} else if k == "ids" {
						requireField(fields, "Ids")
					}
					continue
				}
				if t != json.Delim('[') {
					return convert(path, typ)
				}
				for i := 0; d.More(); i++ {
					p := fmt.Sprintf("%s[%d]", path, i)
					if k == "items" {
						if t, _ := d.Token(); t != json.Delim('{') {
							return convert(p, orderContract+"CreateOrderItemRequest")
						}
						if !object(line, p, i) {
							return false
						}
					} else {
						var val json.RawMessage
						d.Decode(&val)
						if k == "ids" && (len(val) != 38 || json.Unmarshal(val, new(uuid.UUID)) != nil) {
							return convert(p, "System.Guid")
						}
						if k == "customerlookupfields" && json.Unmarshal(val, new(string)) != nil {
							return convert(p, "System.String")
						}
					}
				}
				d.Token()
				continue
			}
			var v json.RawMessage
			d.Decode(&v)
			if typ == "" {
				continue
			}
			null := string(v) == "null"
			if null && strings.HasPrefix(typ, nullableType) {
				continue
			}
			inner := typ
			if strings.HasPrefix(typ, nullableType) {
				inner = strings.TrimSuffix(strings.TrimPrefix(typ, nullableType), "]")
			}
			valid := !null
			switch inner {
			case "System.Guid":
				valid = len(v) == 38 && json.Unmarshal(v, new(uuid.UUID)) == nil
			case "System.String":
				if null && k == "itemid" {
					fields[fmt.Sprintf("Items[%d].ItemId", index)] = []string{"The ItemId field is required."}
				}
				if null && k == "userid" {
					requireField(fields, "UserId")
				}
				valid = json.Unmarshal(v, new(string)) == nil
			case "System.Double", "System.Decimal":
				valid = json.Unmarshal(v, new(order.Amount)) == nil
			default:
				valid = valid && json.Unmarshal(v, new(int32)) == nil
			}
			if !valid {
				return convert(path, typ)
			}
		}
		d.Token()
		return true
	}
	if !object(types, "$", -1) {
		return false
	}
	if len(fields) != 0 {
		customerBinding(w, r, fields)
		return false
	}
	return true
}
