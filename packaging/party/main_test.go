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
