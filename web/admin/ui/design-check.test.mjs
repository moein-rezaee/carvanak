import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

test("plugin design gate", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "carvanak-ui-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = join(dir, "entry.vue");
  function run(src, version = "1") {
    writeFileSync(file, src);
    return spawnSync(
      process.execPath,
      ["ui/validate-design.mjs", version, dir, file],
      { encoding: "utf8" },
    );
  }
  const ok = run(
    '<template><PopupAction intent="save"/></template><style scoped>.a{color:var(--ink); margin-left:2px}</style>',
  );
  assert.equal(ok.status, 0, ok.stderr);
  assert.match(ok.stderr, /margin-left/);
  const old = run("<template/>", "0");
  assert.notEqual(old.status, 0);
  assert.match(old.stderr, /designSystem/);
  writeFileSync(join(dir, "child.vue"), "<template><input /></template>");
  const bad = run(`<script setup>import Child from './child.vue'</script>
    <template><Overlay><Button>انصراف</Button><PopupAction intent="save" variant="solid">ثبت</PopupAction><Child/></Overlay></template>
    <style scoped>[data-tone=success]{color:#fff;background:rgb(1 2 3);font-family:Arial}</style>`);
  assert.notEqual(bad.status, 0);
  for (const msg of [
    "child.vue",
    "PopupAction in an Overlay",
    "soft variant",
    "shared action label",
    "color-no-hex",
    "function-disallowed-list",
    "font-family",
    "selector-attribute-name-disallowed-list",
  ])
    assert.ok(bad.stderr.includes(msg), bad.stderr);
});
