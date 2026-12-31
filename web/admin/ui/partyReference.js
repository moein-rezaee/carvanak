import { checkResponse } from "./panelErrors.js";

export async function partyRequest(path, body, method = "POST", signal) {
  const response = await fetch(path, {
    method,
    signal,
    headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
    body: JSON.stringify(body),
  });
  await checkResponse(response);
  return response.json();
}

export const references = (module) => "/api/v1/plugins/references/" + module;

export async function loadReferences(module, rows, signal) {
  const records = rows.filter((row) => row.id !== "owner");
  if (!records.length) return;
  try {
    const data = await partyRequest(
      references(module),
      { ids: records.map((row) => row.id) },
      "POST",
      signal,
    );
    const byId = new Map(data.references.map((item) => [item.id, item]));
    for (const row of records) {
      const current = byId.get(row.id);
      row.reference = { ...current, available: data.available };
      row.partyLabel = current?.partyId
        ? data.available
          ? "متصل"
          : "مرجع در دسترس نیست"
        : "";
    }
  } catch (error) {
    if (signal.aborted) throw error;
    for (const row of records) row.partyLabel = "وضعیت پیوند نامشخص";
  }
}

export function partyAdapter(module, record, version) {
  const operation = (key, method) => (body) =>
    partyRequest("/api/v1/extensions/party/" + key, body, method);
  let pending;
  return {
    list: operation("list"),
    lookup: operation("read"),
    async read({ id }) {
      const { profile } = await partyRequest(references(module), {
        ids: [record], profile: true,
      });
      if (profile.source !== "party" || profile.id !== id)
        throw new Error("مرجع شخص تغییر کرده است. پرونده را دوباره باز کنید.");
      return profile;
    },
    create: operation("create"),
    update: operation("update", "PUT"),
    async link(partyId) {
      if (pending?.partyId !== partyId)
        pending = {
          id: record,
          partyId,
          expectedVersion: version,
          requestId: crypto.randomUUID(),
        };
      const result = await partyRequest(references(module), pending, "PUT");
      version = result.version;
      pending = null;
      return result;
    },
  };
}

export function creationHeaders(draft) {
  if (draft.partyId === "local") return {};
  if (draft.partyId === "pending") throw new Error("ابتدا شخص را انتخاب کنید.");
  return {
    "Idempotency-Key": draft.requestId,
    "X-Carvanak-Party": draft.partyId || "auto",
  };
}

// Populate blanks only. Never copy contact addresses into login credentials.
const filled = new WeakMap();
export function prefill(target, basics, fields) {
  for(const [key,value] of Object.entries(filled.get(target) || {})){
    if(target[key]===value) target[key]="";
  }
  const supplied={};
  filled.set(target,supplied);
  for(const [key,source] of Object.entries(fields)){
    if(!target[key] && basics?.[source]) target[key]=supplied[key]=basics[source];
  }
}
