package main

import (
	"encoding/json"
	"testing"
)

func TestOwnership(t *testing.T) {
	const id = "12345678-1234-4234-8234-0123456789ab"
	create := request{Method: "post", Path: "/api/v1/extensions/party/create", RecordID: id, Body: json.RawMessage(`{"id":"` + id + `","kind":"organization","officialName":"  کاروانک  "}`)}
	p := execute(create).State
	if p == nil || p.Name != "کاروانک" || p.Kind != "organization" {
		t.Fatal(p)
	}
	create.State = p
	if retry := execute(create); retry.State != nil || retry.Result != p.receipt {
		t.Fatal(retry)
	}
	for _, extra := range []string{`"kind":"other","officialName":"x"`, `"kind":"person","officialName":"  "`, `"kind":"person","officialName":"x","tenant":"other"`, `"kind":"person","officialName":"x","phone":"1"`} {
		create.Body = json.RawMessage(`{"id":"` + id + `",` + extra + `}`)
		if !execute(create).Invalid {
			t.Fatal(extra)
		}
	}
	edit := request{Method: "put", Path: "/api/v1/extensions/party/update", RecordID: id, State: p, Body: json.RawMessage(`{"id":"` + id + `","expectedVersion":1,"officialName":"جدید"}`)}
	edit.State = execute(edit).State
	if edit.State == nil || edit.State.Version != 2 || execute(edit).State != nil || execute(edit).Result != edit.State.receipt {
		t.Fatal(edit)
	}
	edit.Body = json.RawMessage(`{"id":"` + id + `","expectedVersion":1,"officialName":"قدیمی"}`)
	if !execute(edit).Conflict {
		t.Fatal("stale update")
	}
	edit.State = nil
	if !execute(edit).Missing {
		t.Fatal("missing record")
	}
	edit.RecordID = "other"
	if !execute(edit).Invalid {
		t.Fatal("wrong record")
	}
}

func TestPrivateProfile(t *testing.T) {
	const id = "12345678-1234-4234-8234-0123456789ab"
	const num = `{"id":"` + id + `","number":"+989111111111"}`
	const addr = `{"id":"` + id + `","address":"Example","postalCode":"1234567890"}`
	const contact = `{"firstName":"Sara","birthDate":"2000-02-29","contactEmail":"s@example.org","phones":[` + num + `],"addresses":[` + addr + `],"primaryPhoneId":"` + id + `","primaryAddressId":"` + id + `"}`
	req := request{Owner: true, Method: "post", Path: "/api/v1/extensions/party/create", RecordID: id}
	create := func(kind, profile string) response {
		req.Body = json.RawMessage(`{"id":"` + id + `","kind":"` + kind + `","officialName":"Example","profile":` + profile + `}`)
		return execute(req)
	}
	for _, raw := range []string{`{"organizationId":"12345678901"}`, `{"postalCode":"123"}`, `{"contactEmail":"not-an-email"}`, `{"nationalId":"1"}`, `{"birthDate":"2025-02-29"}`, `{"phones":[` + num + `]}`, `{"addresses":[` + addr + `]}`, `{"phones":[` + num + `,` + num + `],"primaryPhoneId":"` + id + `"}`, `{"addresses":[],"primaryAddressId":"` + id + `"}`, `{"role":"owner"}`} {
		if !create("person", raw).Invalid {
			t.Fatal(raw)
		}
	}
	if !create("organization", contact).Invalid {
		t.Fatal("mixed types")
	}
	req.Owner = false
	if !create("person", contact).Invalid {
		t.Fatal("grant escalation")
	}
	req.Owner = true
	old := create("person", contact).State
	if old == nil || old.Details.PrimaryPhone != id {
		t.Fatal(old)
	}
	req.State = old
	if create("person", contact).Result != old.receipt {
		t.Fatal("retry")
	}
	req.Method = "put"
	req.Path = "/api/v1/extensions/party/update"
	req.Body = json.RawMessage(`{"id":"` + id + `","officialName":"Example","expectedVersion":1,"profile":{"contactEmail":null}}`)
	next := execute(req).State
	if next == nil || next.Version != 2 || next.Details.Email != "" || next.Details.PrimaryPhone != id || old.Details.Email == "" {
		t.Fatal("partial update")
	}
	req.State = next
	if execute(req).Result != next.receipt {
		t.Fatal("idempotence")
	}
}
