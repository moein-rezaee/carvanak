import { h } from "vue";
import Operations from "./Operations.vue";
import type { AdminPage } from "./pages";
export function operation(
  module: string,
  anchor: string,
  fa: string,
  en: string,
  home: string,
): AdminPage {
  return (t) => () =>
    h(Operations, { module, anchor, title: t(fa, en), home, t });
}
