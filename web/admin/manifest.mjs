import fs from "node:fs";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";

export function entryPath(m, anchor) {
  return m.format === 2
    ? "modules/" + m.id + "/pages/" + anchor + ".vue"
    : "pages/" + anchor + ".ts";
}
export function checkManifests(
  root = fileURLToPath(new URL("../../", import.meta.url)),
) {
  const web = root + "internal/web/",
    admin = root + "web/admin/";
  const anchors = new Set();
  const pages = new Set(),
    ids = new Set();
  const sprite = fs.readFileSync(web + "assets/navigation.svg", "utf8");
  for (const file of fs.readdirSync(web + "modules")) {
    const m = JSON.parse(fs.readFileSync(web + "modules/" + file));
    for (const page of m.admin) {
      assert.ok(!anchors.has(page.anchor), "duplicate page "+page.anchor);
      anchors.add(page.anchor);
      const entry = entryPath(m, page.anchor);
      assert.ok(fs.existsSync(admin + entry), entry);
      assert.ok(!pages.has(entry), entry);
      pages.add(entry);
      if (m.format === 2)
        assert.ok(sprite.includes('id="' + page.icon + '"'), page.icon);
    }
    if (m.format !== 2) continue;
    const guide = fs.readFileSync(root + m.document, "utf8");
    const spec = JSON.parse(fs.readFileSync(web + m.openapi));
    for (const entity of m.contribution.entities) {
      assert.ok(
        guide.includes('<a id="' + entity.guide + '"></a>'),
        entity.guide,
      );
      assert.ok(spec.components?.schemas?.[entity.schema], entity.schema);
    }
    for (const methods of Object.values(spec.paths))
      for (const op of Object.values(methods)) {
        const id = op.operationId;
        assert.ok(id && !ids.has(id), id);
        ids.add(id);
        const entity = m.contribution.entities.find(
          (e) => e.tag === op.tags?.[0],
        );
        assert.ok(entity && op.summary && op["x-permission"], id);
        assert.ok(
          op.security?.length &&
            op.security.every(
              (rule) =>
                Object.keys(rule).length &&
                Object.keys(rule).every(
                  (k) => spec.components.securitySchemes?.[k],
                ),
            ),
          id,
        );
        assert.ok(
          Object.keys(op.responses).some((k) => /^2/.test(k)) &&
            Object.keys(op.responses).some((k) => /^[45]/.test(k)),
          id,
        );
        const json = JSON.stringify(op);
        assert.ok(
          json.includes('"#/components/schemas/' + entity.schema + '"') &&
            /"examples?":/.test(json),
          id,
        );
        for (const [, pointer] of json.matchAll(/"\$ref":"#\/([^"]+)"/g))
          assert.ok(
            pointer.split("/").reduce((value, k) => value?.[k], spec),
            pointer,
          );
      }
  }
  for (const name of fs.readdirSync(admin + "pages"))
    if (name.endsWith(".ts")) assert.ok(pages.has("pages/" + name), name);
  if (fs.existsSync(admin + "modules"))
    for (const id of fs.readdirSync(admin + "modules")) {
      const dir = "modules/" + id + "/pages/";
      // A signed guest can own an optional Vue page outside the static admin.
      const contract = root + "packaging/" + id + "/plugin.json";
      if (fs.existsSync(contract)) {
        const plugin = JSON.parse(fs.readFileSync(contract, "utf8"));
        if (plugin.vue && !pages.has(plugin.vue)) {
          let symbol = plugin.panelExport;
          if (!plugin.host) {
            const manifest = JSON.parse(fs.readFileSync(root + "packaging/" + id + "/manifest.json", "utf8"));
            assert.equal(manifest.id, id);
            symbol = manifest.export;
          }
          assert.ok(symbol && plugin.vue.startsWith(dir) && !plugin.vue.includes(".."), plugin.vue);
          assert.ok(fs.existsSync(admin + plugin.vue), plugin.vue);
          pages.add(plugin.vue);
        }
      }
      if (fs.existsSync(admin + dir))
        for (const name of fs.readdirSync(admin + dir))
          if (name.endsWith(".vue"))
            assert.ok(pages.has(dir + name), dir + name);
    }
}
