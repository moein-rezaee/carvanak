package notify

import (
	"bytes"
	"carvanak/internal/notification"
	"context"
	"encoding/json"
	"io"
	"net/http"
	"strconv"
	"strings"
)

type Farapayamak struct {
	Username, Password string
	Client             *http.Client
}

func (s Farapayamak) Send(ctx context.Context, phone, id string, params []string) notification.SMSResult {
	bodyID, e := strconv.ParseInt(strings.TrimSpace(id), 10, 32)
	if e != nil {
		return notification.Fail("", "TemplateId must be a numeric bodyId for Farapayamak template send")
	}
	payload, _ := json.Marshal(map[string]any{"username": s.Username, "password": s.Password, "text": strings.Join(params, ";"), "to": phone, "bodyId": bodyID})
	req, e := http.NewRequestWithContext(ctx, "POST", "https://rest.payamak-panel.com/api/SendSMS/BaseServiceNumber", bytes.NewReader(payload))
	failure := notification.Fail("", "Farapayamak template error")
	if e != nil {
		return failure
	}
	req.Header.Set("Content-Type", "application/json")
	r, e := s.Client.Do(req)
	if e != nil {
		return failure
	}
	defer r.Body.Close()
	raw, e := io.ReadAll(io.LimitReader(r.Body, 65537))
	if e != nil || len(raw) > 65536 {
		return failure
	}
	return parseSMS(strings.TrimSpace(string(raw)))
}
func digits(s string) bool { return s != "" && strings.Trim(s, "0123456789") == "" }
func parseSMS(raw string) notification.SMSResult {
	if raw == "" {
		return notification.Fail("", "Farapayamak empty response")
	}
	ok := func(id string) notification.SMSResult { return notification.SMSResult{Success: true, MessageID: &id} }
	fail := func(code, desc string) notification.SMSResult {
		if msg := messages[code]; msg != "" {
			desc = msg
		}
		if desc == "" {
			desc = "Farapayamak returned status " + code
		}
		return notification.Fail(code, desc)
	}
	tokens := func(v string) []string {
		return strings.FieldsFunc(v, func(r rune) bool { return strings.ContainsRune(",#; \r\n", r) })
	}
	var j struct {
		RetStatus           int
		Value, StrRetStatus string
	}
	if strings.HasPrefix(raw, "{") && json.Unmarshal([]byte(raw), &j) == nil {
		v := strings.TrimSpace(j.Value)
		if j.RetStatus == 1 && v != "" {
			if len(v) < 5 && messages[v] != "" {
				return fail(v, "")
			}
			for _, t := range tokens(v) {
				if digits(t) {
					return ok(t)
				}
			}
			return ok(v)
		}
		if _, e := strconv.ParseInt(v, 10, 64); e != nil {
			v = strconv.Itoa(j.RetStatus)
		}
		return fail(v, strings.TrimSpace(j.StrRetStatus))
	}
	t := tokens(raw)
	if len(t) == 0 {
		return notification.Fail("", "Farapayamak invalid response")
	}
	if len(t) == 1 && len(t[0]) >= 5 && digits(t[0]) {
		return ok(t[0])
	}
	if t[0] == "1" && len(t) > 1 && digits(t[1]) {
		return ok(t[1])
	}
	if _, e := strconv.ParseInt(t[0], 10, 64); e != nil {
		return notification.Fail("", "Farapayamak unexpected response")
	}
	return fail(t[0], "")
}

var messages = map[string]string{
	"110": "Farapayamak requires API key instead of password",
	"109": "Farapayamak requires IP allowlist configuration",
	"108": "Farapayamak blocked this IP due to failed API attempts",
	"19":  "Farapayamak daily API quota exceeded",
	"18":  "Invalid mobile number",
	"12":  "Account documents are incomplete",
	"11":  "Message not sent",
	"10":  "Message contains blocked content or link in template variables",
	"9":   "Scheduled send time has passed",
	"8":   "Invalid send format or scheduled time window",
	"7":   "Sender number not found or message contains filtered words",
	"6":   "Farapayamak internal/server update error",
	"5":   "Template variables do not match the approved template",
	"4":   "Template code is invalid or not approved",
	"3":   "Sender line is not defined",
	"2":   "Insufficient credit or invalid recipient count/bodyId format",
	"1":   "Access to this API is disabled",
	"0":   "Invalid Farapayamak username or password",
	"-1":  "Access to this API is disabled",
	"-9":  "Sender line is not defined",
}

// Kavenegar implements the template-only contract of Market Notifications.
// Its provider requires plain text, which SendSmsCommand never supplies.
type Kavenegar struct{ APIKey, Sender string }

func (k Kavenegar) Send(_ context.Context, phone, _ string, _ []string) notification.SMSResult {
	switch {
	case strings.TrimSpace(k.APIKey) == "":
		return notification.Fail("", "Kavenegar ApiKey is not configured")
	case strings.TrimSpace(k.Sender) == "":
		return notification.Fail("", "Kavenegar Sender is not configured")
	case strings.TrimSpace(phone) == "":
		return notification.Fail("", "Mobile is required")
	default:
		return notification.Fail("", "Message is required")
	}
}
