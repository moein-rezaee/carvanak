package web

import (
	"carvanak/internal/shared/partyref"
	"encoding/json"
	"strings"
)

// WithReferenceAPI adds the owner panel contract used by Scalar and the development CLI.
func WithReferenceAPI(raw []byte, module string) ([]byte, error) {
	return referenceContract(raw, module, false)
}
func referenceContract(raw []byte, module string, directory bool) ([]byte, error) {
	type obj = map[string]any
	var doc obj
	if err := json.Unmarshal(raw, &doc); err != nil {
		return nil, err
	}
	uuid := obj{"type": "string", "format": "uuid"}
	uuid["example"] = "d43ddf45-83d6-4f90-bd06-66c272926912"
	version := obj{"type": "integer", "minimum": 0, "example": 0}
	party := obj{"type": "string", "example": "488bbbf3-3c45-4fd8-86c6-886c60553c47", "description": "UUIDv4, or an empty string to unlink."}
	schema := func(fields obj, required ...string) obj {
		value := obj{"type": "object", "properties": fields, "additionalProperties": false}
		if len(required) > 0 {
			value["required"] = required
		}
		return value
	}
	content := func(s obj) obj { return obj{"application/json": obj{"schema": s}} }
	ref := schema(obj{"id": uuid, "partyId": party, "version": version}, "id", "partyId", "version")
	source := obj{"type": "string", "enum": []string{"local", "party"}}
	profile := schema(obj{"firstName": obj{"type": "string"}, "lastName": obj{"type": "string"}, "companyName": obj{"type": "string"}, "contactEmail": obj{"type": "string", "format": "email"}, "source": source, "degraded": obj{"type": "boolean"}, "id": uuid, "kind": obj{"type": "string", "enum": []string{"person", "organization"}}, "officialName": obj{"type": "string"}, "version": version}, "source", "degraded", "id", "kind", "officialName", "version")
	op := func(name string, in, out obj) obj {
		success := content(out)
		var example any = obj{"id": uuid["example"], "partyId": party["example"], "version": 1}
		if name == "ReadLinks" {
			example = obj{"provider": "party", "available": true, "references": []any{example}}
		}
		if name == "PreviewReconciliation" || name == "ResolveReconciliation" {
			example = obj{"id": uuid["example"], "generation": 1, "kind": "person", "partyId": "", "partyVersion": 0, "linkVersion": 0, "status": "unlinked"}
			if name == "PreviewReconciliation" {
				row := obj{"id": uuid["example"], "generation": 4, "kind": "person", "partyId": party["example"], "partyVersion": 2, "linkVersion": 1, "status": "conflict",
					"comparison": obj{"localName": "Mina", "officialName": "Mina Rezaei", "partyKind": "person", "localChanged": true, "partyChanged": true}}
				example = obj{"revision": 3, "items": []any{row}}
			}
		}
		success["application/json"].(obj)["example"] = example
		responses := obj{"200": obj{"description": "OK", "content": success}}
		for status, code := range map[string]string{"400": "validation_error", "401": "unauthorized", "403": "forbidden", "404": "not_found", "409": "conflict", "503": "unavailable"} {
			_, detail := localizedProblem(nil, "fa", "error.", code)
			title := strings.ReplaceAll(code, "_", " ")
			responses[status] = obj{"description": title, "content": obj{"application/problem+json": obj{"schema": obj{"type": "object"}, "example": obj{"status": json.Number(status), "title": title, "errorCode": code, "detail": title, "messageFa": detail}}}}
		}
		scheme := "session"
		summary := name
		if directory {
			scheme = "Session"
			summary = strings.ToUpper(module[:1]) + module[1:] + name
		}
		return obj{"operationId": module + name, "summary": summary, "tags": []string{"Party"}, "description": "Shop owner only. A link does not grant sign-in rights.", "security": []obj{{scheme: []string{}}}, "parameters": []obj{{"name": "X-Carvanak", "in": "header", "required": true, "schema": obj{"type": "string", "enum": []string{"1"}}}}, "requestBody": obj{"required": true, "content": content(in)}, "responses": responses}
	}
	if !directory {
		doc["paths"].(obj)[referenceRoot+module] = obj{
			"post": op("ReadLinks", schema(obj{"profile": obj{"type": "boolean", "description": "Send one ID to resolve shared or local details. A linked local fallback is marked degraded."}, "ids": obj{"type": "array", "maxItems": 200, "items": uuid}}, "ids"), schema(obj{"profile": profile, "provider": source, "available": obj{"type": "boolean"}, "references": obj{"type": "array", "items": ref}}, "provider", "available", "references")),
			"put":  op("ChangeLink", schema(obj{"id": uuid, "partyId": party, "requestId": obj{"type": "string", "format": "uuid", "description": "Reuse the same UUID only when retrying the same change."}, "expectedVersion": version}, "id", "partyId", "requestId", "expectedVersion"), ref)}
	}
	status := obj{"type": "string", "enum": partyref.Statuses()}
	kind := obj{"type": "string", "enum": []string{"person", "organization"}}
	review := schema(obj{"id": uuid, "kind": obj{"type": "string"}, "generation": version, "partyId": obj{"type": "string"}, "linkVersion": version, "partyVersion": version, "status": status}, "id", "kind", "generation", "partyId", "linkVersion", "partyVersion", "status")
	positive := obj{"type": "integer", "minimum": 1, "example": 1}
	decision := schema(obj{"id": uuid, "requestId": uuid, "action": obj{"type": "string", "enum": []string{"keep", "link", "create", "detach", "undo"}, "description": "Keep local data, link a versioned party, create, detach or reverse an earlier decision."}, "partyId": uuid, "partyVersion": positive, "undoOf": uuid, "generation": positive, "revision": positive}, "id", "requestId", "action", "generation", "revision")
	preview := obj{}
	for k, v := range review {
		preview[k] = v
	}
	fields := obj{}
	for k, v := range review["properties"].(obj) {
		fields[k] = v
	}
	fields["comparison"] = schema(obj{"localName": obj{"type": "string"}, "officialName": obj{"type": "string"}, "partyKind": obj{"type": "string"}, "localChanged": obj{"type": "boolean"}, "partyChanged": obj{"type": "boolean"}}, "localName", "officialName", "partyKind", "localChanged", "partyChanged")
	preview["properties"] = fields
	filters := schema(obj{"after": uuid, "partyId": uuid, "id": uuid, "kind": kind, "status": status, "compare": obj{"type": "boolean", "default": false, "description": "Include comparison data for the owner."}})
	path := referenceRoot + module + "/reconcile"
	doc["paths"].(obj)[path] = obj{
		"post": op("PreviewReconciliation", filters, schema(obj{"revision": version, "items": obj{"type": "array", "items": preview, "maxItems": 50}, "next": uuid}, "revision", "items")),
		"put":  op("ResolveReconciliation", decision, review)}
	read := doc["paths"].(obj)[path].(obj)["post"].(obj)
	read["requestBody"].(obj)["content"].(obj)["application/json"].(obj)["example"] = obj{"status": "conflict", "compare": true}
	read["description"] = "Filter by partyId or status. Use compare for name changes and after for the next page."
	if directory {
		return json.Marshal(doc)
	}
	for _, entry := range doc["paths"].(obj) {
		methods, _ := entry.(obj)
		create, _ := methods["post"].(obj)
		switch create["operationId"] {
		case "create-panel-member", "customer_post_v1_api_LegalCustomer", "customer_post_v1_api_RealCustomer":
			params, _ := create["parameters"].([]any)
			create["parameters"] = append(params, obj{"name": "X-Carvanak-Party", "in": "header", "description": "Owner only. Use auto for a new shared profile when available, or a UUID to link without overwriting an existing person. Omit for local storage.", "schema": obj{"type": "string", "example": "auto"}}, obj{"name": "Idempotency-Key", "in": "header", "schema": uuid, "description": "Required with a Party selection. Reuse for retries within the same session."})
			responses, _ := create["responses"].(obj)
			if responses != nil && responses["204"] == nil {
				responses["204"] = obj{"description": "Successful retry. No body. X-Record-ID identifies the record."}
			}
		}
	}
	return json.Marshal(doc)
}
