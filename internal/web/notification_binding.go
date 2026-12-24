package web

import (
	"bytes"
	n "carvanak/internal/notification"
	"encoding/json"
	"fmt"
	"github.com/google/uuid"
	"net/http"
	"regexp"
	"strings"
	"time"
	"unicode/utf16"
)

func notificationFields(w http.ResponseWriter, r *http.Request, raw []byte, v any) bool {
	var fields map[string]json.RawMessage
	if json.Unmarshal(raw, &fields) != nil {
		return true
	}
	errs := map[string][]string{}
	param := "request"
	if _, ok := v.(*n.Message); ok {
		param = "command"
	}
	dec := json.NewDecoder(bytes.NewReader(raw))
	if tok, _ := dec.Token(); tok == json.Delim('{') {
		for dec.More() {
			key, _ := dec.Token()
			name := key.(string)
			var x json.RawMessage
			if dec.Decode(&x) != nil {
				return false
			}
			typ := ""
			k := strings.ToLower(name)
			switch v.(type) {
			case *pushInput:
				if k == "broadcast" {
					typ = "System.Boolean"
				}
				if k == "userid" {
					typ = nullableType + "System.Guid]"
				}
			case *subscriptionInput:
				if k == "userid" {
					typ = nullableType + "System.Guid]"
				}
				if k == "expirationtime" {
					typ = nullableType + "System.DateTime]"
				}
			case *n.Options:
				if k == "orders" || k == "discounts" || k == "stock" || k == "news" {
					typ = "System.Boolean"
				}
			case *n.Message:
				if k == "pushuserid" {
					typ = nullableType + "System.Guid]"
				}
				if k == "parameters" && string(x) == "null" {
					unexpected(w, r)
					return false
				}
			}
			if typ == "" || string(x) == "null" && strings.HasPrefix(typ, nullableType) {
				continue
			}
			valid := false
			switch typ {
			case "System.Boolean":
				valid = string(x) == "true" || string(x) == "false"
			case nullableType + "System.Guid]":
				valid = len(x) == 38 && json.Unmarshal(x, new(uuid.UUID)) == nil
			case nullableType + "System.DateTime]":
				valid = json.Unmarshal(x, new(time.Time)) == nil
			}
			if !valid {
				path := "$." + name
				errs[path] = []string{"The JSON value could not be converted to " + typ + ". Path: " + path + " | " + position(raw[:dec.InputOffset()])}
				requireField(errs, param)
				customerBinding(w, r, errs)
				return false
			}
		}
	}
	check := func(f map[string]json.RawMessage, path, typ string, keys ...string) {
		var missing []string
		for _, key := range keys {
			var value json.RawMessage
			for k, x := range f {
				if strings.EqualFold(k, key) {
					value = x
					break
				}
			}
			if value == nil {
				missing = append(missing, "'"+key+"'")
			} else if string(value) == "null" {
				name := strings.ToUpper(key[:1]) + key[1:]
				field := name
				if path == "$.keys" {
					field = "Keys." + name
				}
				errs[field] = []string{"The " + name + " field is required."}
			}
		}
		if len(missing) > 0 {
			clear(errs)
			ns := "NotificationService.Api.Controllers."
			if typ == "NotificationAction" {
				ns = "NotificationService.Domain.Entities."
			}
			errs[path] = []string{"JSON deserialization for type '" + ns + typ + "' was missing required properties including: " + strings.Join(missing, ", ") + "."}
			requireField(errs, "request")
		}
	}
	switch v.(type) {
	case *pushInput:
		check(fields, "$", "SendPushRequest", "title", "body")
		for k, x := range fields {
			if strings.EqualFold(k, "actions") {
				var items []map[string]json.RawMessage
				if json.Unmarshal(x, &items) == nil {
					for i, item := range items {
						check(item, fmt.Sprintf("$.%s[%d]", k, i), "NotificationAction", "action", "title")
						if len(errs) > 0 {
							break
						}
					}
				}
			}
		}
	case *subscriptionInput:
		check(fields, "$", "SubscribeRequest", "endpoint", "keys")
		for k, x := range fields {
			if strings.EqualFold(k, "keys") {
				var keys map[string]json.RawMessage
				if json.Unmarshal(x, &keys) == nil && keys != nil {
					check(keys, "$.keys", "SubscriptionKeys", "p256dh", "auth")
				}
			}
		}
	case *struct{ Endpoint string }:
		check(fields, "$", "UnsubscribeRequest", "endpoint")
	case *n.Message:
		for _, name := range []string{"PhoneNumber", "TemplateKey"} {
			exists := false
			for k, x := range fields {
				if strings.EqualFold(k, name) && string(x) != "null" {
					exists = true
				}
			}
			if !exists {
				requireField(errs, name)
			}
		}
	}
	if len(errs) == 0 {
		return true
	}
	if m, ok := v.(*n.Message); ok && json.Unmarshal(raw, m) == nil {
		smsErrors(*m, errs)
	}
	customerBinding(w, r, errs)
	return false
}

var iranMobile = regexp.MustCompile(`^09[\p{Nd}]{9}$`)

func validSMS(w http.ResponseWriter, r *http.Request, m n.Message) bool {
	errs := map[string][]string{}
	smsErrors(m, errs)
	if len(errs) == 0 {
		return true
	}
	customerBinding(w, r, errs)
	return false
}
func smsErrors(m n.Message, errs map[string][]string) {
	check := func(key, label, value string, max int) {
		if strings.TrimSpace(value) == "" {
			errs[key] = append(errs[key], "'"+label+"' must not be empty.")
		}
		if size := len(utf16.Encode([]rune(value))); max > 0 && size > max {
			errs[key] = append(errs[key], fmt.Sprintf("The length of '%s' must be %d characters or fewer. You entered %d characters.", label, max, size))
		}
	}
	hasMissingPhone := len(errs["PhoneNumber"]) > 0
	check("PhoneNumber", "Phone Number", m.PhoneNumber, 0)
	if !hasMissingPhone && !iranMobile.MatchString(m.PhoneNumber) {
		errs["PhoneNumber"] = append(errs["PhoneNumber"], "Phone number must follow the Iranian mobile format (09xxxxxxxxx).")
	}
	check("TemplateKey", "Template Key", m.TemplateKey, 64)
	if len(m.Parameters) == 0 {
		errs["Parameters"] = []string{"At least one template parameter is required."}
	}
	for i, v := range m.Parameters {
		check(fmt.Sprintf("Parameters[%d]", i), "Parameters", v, 200)
	}
}
