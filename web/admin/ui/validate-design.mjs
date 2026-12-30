// One policy for authoring, packaging and CI. Run from web/admin.
import { readFileSync, realpathSync } from "node:fs";
import { dirname, resolve, sep } from "node:path";
import { Linter } from "eslint";
import * as vue from "vue-eslint-parser";
import stylelint from "stylelint";
import { operations } from "./lab/semantics.js";

const [version, dir, entry] = process.argv.slice(2);
if (version !== "1") {
  console.error("DS: plugin.json requires designSystem 1");
  process.exit(1);
}
const queue = new Set(
  entry
    ? [resolve(entry)]
    : ["page.js", "page.css"].map((f) => resolve(dir, f)),
);
const shared = realpathSync("ui") + sep;
const raw = new Set([
  "input",
  "button",
  "select",
  "textarea",
  "dialog",
  "table",
]);
const lint = new Linter();
const rules = {
  "at-rule-disallowed-list": ["import", "font-face"],
  "selector-attribute-name-disallowed-list": ["data-tone", "data-variant"],
  "color-no-hex": true,
  "color-named": "never",
  "function-disallowed-list": [
    "/^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)$/i",
  ],
  "declaration-property-value-disallowed-list": {
    "/^font(-family)?$/": ["/^(?!inherit$|var\\()/"],
  },
  "property-disallowed-list": [
    ["margin-left", "margin-right", "padding-left", "padding-right"],
    { severity: "warning" },
  ],
};
for (const path of queue) {
  const code = readFileSync(path, "utf8");
  const sfc = path.endsWith(".vue");
  const rule = {
    create(ctx) {
      const fail = (node, message) => ctx.report({ node, message });
      function dependency(node) {
        const id = node.source?.value;
        if (!id) return;
        if (!id.startsWith(".")) {
          if (
            !["vue", "reka-ui"].includes(id) &&
            !id.startsWith("catalog:") &&
            (id.endsWith(".css") ||
              node.specifiers?.some((spec) => /^[A-Z]/.test(spec.local?.name)))
          )
            fail(node, "Use a reviewed UI dependency or a local adapter");
          return;
        }
        const file = realpathSync(resolve(dirname(path), id));
        if (!file.startsWith(shared) && /\.(vue|m?js|css)$/.test(file))
          queue.add(file);
      }
      const script = {
        ImportDeclaration: dependency,
        ExportNamedDeclaration: dependency,
        ExportAllDeclaration: dependency,
        ImportExpression: dependency,
        CallExpression(node) {
          const name = node.callee.name ?? node.callee.property?.name;
          if (
            ["h", "createElement"].includes(name) &&
            raw.has(node.arguments[0]?.value)
          )
            fail(node, "Use the shared control instead of a native widget");
        },
      };
      if (!sfc) return script;
      return ctx.sourceCode.parserServices.defineTemplateBodyVisitor(
        {
          VElement(node) {
            const attrs = node.startTag.attributes;
            const attr = (k) =>
              attrs.find((a) => !a.directive && a.key.name === k);
            const bound = (k) =>
              attrs.some((a) => a.directive && a.key.argument?.name === k);
            const val = (k) => attr(k)?.value?.value;
            const text = node.children
              .filter((c) => c.type === "VText")
              .map((c) => c.value)
              .join("")
              .trim();
            if (raw.has(node.rawName))
              fail(node, "Use the shared control for " + node.rawName);
            if (attr("style") || bound("style"))
              fail(
                node,
                "Use token-based stylesheets instead of inline styles",
              );
            if (node.name === "img" && !attr("alt") && !bound("alt"))
              fail(node, "Provide alt text");
            if (node.rawName === "PopupAction") {
              if (
                (text === "ذخیره" && val("intent") !== "save") ||
                (text === "حذف" && val("intent") !== "delete")
              )
                fail(node, "Use the canonical save/delete intent");
              if (["بستن", "پایان", "انصراف", "ثبت"].includes(text))
                fail(
                  node,
                  "Avoid duplicate dismissal or noncanonical save labels",
                );
              if (
                val("tone") &&
                ![
                  "primary",
                  "neutral",
                  "info",
                  "success",
                  "danger",
                  "warning",
                  "accent",
                ].includes(val("tone"))
              )
                fail(node, "Unknown semantic tone");
              if (attr("variant") || bound("variant"))
                fail(node, "PopupAction owns its soft variant");
              if (attr("intent") && !Object.hasOwn(operations, val("intent")))
                fail(node, "Unknown action intent");
              if (!["intent", "tone"].some((k) => attr(k) || bound(k)))
                fail(node, "Missing semantic action");
              if (
                val("intent") &&
                (attr("tone") ||
                  bound("tone") ||
                  (text && text !== operations[val("intent")]?.label))
              )
                fail(node, "Use the shared action label and tone");
            }
            if (node.rawName !== "Button") return;
            if (!["soft", "ghost"].includes(val("variant")))
              fail(node, "Use a soft action or ghost link");
            let parent = node.parent;
            while (parent && parent.rawName !== "Overlay")
              parent = parent.parent;
            if (parent && !attr("icon-label") && !bound("icon-label"))
              fail(node, "Use PopupAction in an Overlay");
            if (["ثبت", "ذخیره", "حذف"].includes(text))
              fail(node, "Use the canonical save/delete intent");
          },
        },
        script,
      );
    },
  };
  if (!path.endsWith(".css")) {
    const messages = lint.verify(
      code,
      [
        {
          files: ["**/*.{vue,js,mjs}"],
          languageOptions: sfc ? { parser: vue } : {},
          plugins: { ds: { rules: { controls: rule } } },
          rules: { "ds/controls": "error" },
        },
      ],
      { filename: "plugin." + (sfc ? "vue" : "js"), allowInlineConfig: false },
    );
    for (const m of messages) {
      console.error(path + ":" + m.line, m.message);
      process.exitCode = 1;
    }
  }
  if (sfc || path.endsWith(".css")) {
    const result = await stylelint.lint({
      code,
      codeFilename: path,
      ignoreDisables: true,
      customSyntax: sfc ? "postcss-html" : undefined,
      config: { rules },
    });
    for (const r of result.results)
      for (const w of r.warnings) console.error(path + ":" + w.line, w.text);
    if (result.errored) process.exitCode = 1;
  }
}
