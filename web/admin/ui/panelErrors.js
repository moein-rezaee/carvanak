import { inject } from "vue";
import ui from "catalog:core";

export const feedbackKey = Symbol.for("carvanak.panel-feedback");
export function usePanelError() {
  return inject(feedbackKey);
}

// Only use reviewed Problem Details. Never display raw server or network errors.
export class PanelProblem extends Error {}
export async function problemMessage(response) {
  if (
    !response.headers
      .get("content-type")
      ?.startsWith("application/problem+json")
  )
    return "";
  const data = await response.json().catch(() => null);
  if (!data?.errorCode || data.status !== response.status) return "";
  const text =
    document.documentElement.lang === "fa"
      ? data.messageFa ||
        (response.headers.get("content-language") === "fa" ? data.detail : "")
      : data.detail;
  return typeof text === "string" ? text : "";
}
export async function checkResponse(response) {
  if (!response.ok)
    throw new PanelProblem((await problemMessage(response)) || ui.requestError);
}
