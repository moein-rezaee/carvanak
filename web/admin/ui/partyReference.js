import { checkResponse } from "./panelErrors.js";

export async function partyRequest(path, body, method = "POST", signal) {
  const response = await fetch(path, { method, signal,
    headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
    body: JSON.stringify(body) });
  await checkResponse(response);
  return response.json();
}

export const references = module => "/api/v1/plugins/references/" + module;

export async function loadReferences(module, rows, signal) {
  const records = rows.filter(row => row.id !== "owner");
  if (!records.length) return;
  try {
    const data = await partyRequest(references(module), { ids: records.map(row => row.id) }, "POST", signal);
    const byId = new Map(data.references.map(item => [item.id, item]));
    for (const row of records) {
      const current = byId.get(row.id);
      row.reference = { ...current, available: data.available };
      row.partyLabel = current?.partyId ? (data.available ? "متصل" : "مرجع در دسترس نیست") : "";
    }
  } catch (error) {
    if (signal.aborted) throw error;
    for (const row of records) row.partyLabel = "وضعیت پیوند نامشخص";
  }
}
