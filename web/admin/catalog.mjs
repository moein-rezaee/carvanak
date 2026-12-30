import { readFileSync } from "node:fs";
import { resolve } from "node:path";

// Include only public UI keys. Never ship service diagnostics to the panel.
export default {
  name: "module-ui-catalog",
  resolveId(id) {
    if (/^catalog:[a-z][a-z0-9-]*$/.test(id)) return "\0" + id;
  },
  load(id) {
    if (!id.startsWith("\0catalog:")) return;
    const owner = id.slice("\0catalog:".length);
    const dir = resolve(import.meta.dirname, "../../internal/web/locales");
    const read = (file) => {
      this.addWatchFile(file);
      return JSON.parse(readFileSync(file, "utf8"));
    };
    const { base, enabled } = read(resolve(dir, "policy.json"));
    const catalogs = {};
    for (const lang of enabled) {
      const entries = Object.entries(read(resolve(dir, owner, lang + ".json")))
        .filter(([key]) => key.startsWith("ui."))
        .map(([key, value]) => [key.slice(3), value]);
      catalogs[lang] = Object.fromEntries(entries);
    }
    return `const catalogs=${JSON.stringify(catalogs)};
      const tag=document.documentElement.lang;
      export default catalogs[tag] ?? catalogs[tag.split("-")[0]] ?? catalogs[${JSON.stringify(base)}];`;
  },
};
