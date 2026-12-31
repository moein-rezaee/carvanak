package web

import "encoding/json"

func withReferenceAPI(raw []byte, module string) ([]byte, error) {
	type obj = map[string]any
	var doc obj
	if err := json.Unmarshal(raw, &doc); err != nil {
		return nil, err
	}
	uuid := obj{"type": "string", "format": "uuid"}
	uuid["example"] = "d43ddf45-83d6-4f90-bd06-66c272926912"
	version := obj{"type": "integer", "minimum": 0, "example": 0}
	party := obj{"type": "string", "example": "488bbbf3-3c45-4fd8-86c6-886c60553c47", "description": "UUIDv4 یا رشتهٔ خالی برای قطع پیوند"}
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
	profile := schema(obj{"source": source, "degraded": obj{"type": "boolean"}, "id": uuid, "kind": obj{"type": "string", "enum": []string{"person", "organization"}}, "officialName": obj{"type": "string"}, "version": version}, "source", "degraded", "id", "kind", "officialName", "version")
	op := func(name string, in, out obj) obj {
		success := content(out)
		var example any = obj{"id": uuid["example"], "partyId": party["example"], "version": 1}
		if name == "ReadLinks" {
			example = obj{"provider": "party", "available": true, "references": []any{example}}
		}
		if name == "PreviewReconciliation" || name == "ResolveReconciliation" {
			example = obj{"id": uuid["example"], "generation": 1, "kind": "person", "partyId": "", "partyVersion": 0, "linkVersion": 0, "status": "unlinked"}
			if name == "PreviewReconciliation" {
				example = obj{"revision": 3, "items": []any{example}}
			}
		}
		success["application/json"].(obj)["example"] = example
		responses := obj{"200": obj{"description": "OK", "content": success}}
		for status, code := range map[string]string{"400": "validation_error", "401": "unauthorized", "403": "forbidden", "404": "not_found", "409": "conflict", "503": "unavailable"} {
			title, detail := localizedProblem(nil, "fa", "error.", code)
			responses[status] = obj{"description": title, "content": obj{"application/problem+json": obj{"schema": obj{"type": "object"}, "example": obj{"status": json.Number(status), "title": title, "errorCode": code, "detail": detail, "messageFa": detail}}}}
		}
		return obj{"operationId": module + name, "summary": name, "tags": []string{"Party"}, "description": "فقط مالک فروشگاه. پیوند اختیاری است و مجوز ورود ایجاد نمی‌کند.", "security": []obj{{"session": []string{}}}, "parameters": []obj{{"name": "X-Carvanak", "in": "header", "required": true, "schema": obj{"type": "string", "enum": []string{"1"}}}}, "requestBody": obj{"required": true, "content": content(in)}, "responses": responses}
	}
	doc["paths"].(obj)[referenceRoot+module] = obj{
		"post": op("ReadLinks", schema(obj{"profile": obj{"type": "boolean", "description": "برای دریافت مشخصات مؤثر فقط یک شناسه بفرستید. در قطعی، مشخصات محلی با degraded برمی‌گردد."}, "ids": obj{"type": "array", "maxItems": 200, "items": uuid}}, "ids"), schema(obj{"profile": profile, "provider": source, "available": obj{"type": "boolean"}, "references": obj{"type": "array", "items": ref}}, "provider", "available", "references")),
		"put":  op("ChangeLink", schema(obj{"id": uuid, "partyId": party, "requestId": obj{"type": "string", "format": "uuid", "description": "برای هر تغییر شناسهٔ تازه بسازید و در تکرار همان درخواست آن را حفظ کنید."}, "expectedVersion": version}, "id", "partyId", "requestId", "expectedVersion"), ref)}
	review := schema(obj{"id": uuid, "kind": obj{"type": "string"}, "generation": version, "partyId": obj{"type": "string"}, "linkVersion": version, "partyVersion": version, "status": obj{"type": "string", "enum": []string{"linked", "conflict", "broken", "unlinked", "local"}}}, "id", "kind", "generation", "partyId", "linkVersion", "partyVersion", "status")
	positive := obj{"type": "integer", "minimum": 1, "example": 1}
	decision := schema(obj{"id": uuid, "requestId": uuid, "action": obj{"type": "string", "enum": []string{"keep", "link", "create", "detach", "undo"}, "description": "حفظ مستقل داده‌ها، اتصال با partyId و partyVersion، ساخت شخص، قطع پیوند یا بازگشت با undoOf"}, "partyId": uuid, "partyVersion": positive, "undoOf": uuid, "generation": positive, "revision": positive}, "id", "requestId", "action", "generation", "revision")
	doc["paths"].(obj)[referenceRoot+module+"/reconcile"] = obj{
		"post": op("PreviewReconciliation", schema(obj{"after": uuid}), schema(obj{"revision": version, "items": obj{"type": "array", "items": review, "maxItems": 50}, "next": uuid}, "revision", "items")),
		"put":  op("ResolveReconciliation", decision, review)}
	for _, entry := range doc["paths"].(obj) {
		methods, _ := entry.(obj)
		create, _ := methods["post"].(obj)
		switch create["operationId"] {
		case "create-panel-member", "customer_post_v1_api_LegalCustomer", "customer_post_v1_api_RealCustomer":
			params, _ := create["parameters"].([]any)
			create["parameters"] = append(params, obj{"name": "X-Carvanak-Party", "in": "header", "description": "فقط مالک. auto برای ایجاد خودکار با مرجع فعال یا ثبت محلی در نبود آن. برای پیوند موجود شناسهٔ شخص را بفرستید.", "schema": obj{"type": "string", "example": "auto"}}, obj{"name": "Idempotency-Key", "in": "header", "schema": uuid, "description": "همراه انتخاب مرجع الزامی است. برای تکرار همان درخواست در همان نشست، شناسه را ثابت نگه دارید."})
			responses, _ := create["responses"].(obj)
			if responses != nil && responses["204"] == nil {
				responses["204"] = obj{"description": "تکرار موفق بدون بدنه. شناسه در X-Record-ID است."}
			}
		}
	}
	return json.Marshal(doc)
}
