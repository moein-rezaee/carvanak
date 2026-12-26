// Run from the repository root with a freshly built bin/qa63. No existing shop is used.
const { chromium } = require("playwright-core");
const { spawn } = require("node:child_process");
const fs = require("node:fs"),
  assert = require("node:assert/strict");
const net = require("node:net");
async function run() {
  const socket = net.createServer();
  await new Promise((resolve) => socket.listen(0, "127.0.0.1", resolve));
  const address = "127.0.0.1:" + socket.address().port;
  await new Promise((resolve) => socket.close(resolve));
  const dir = fs.mkdtempSync("bin/catalog-test-");
  const start = (disabled = "") =>
    spawn("./bin/qa63", ["-data", dir, "-addr", address], {
      env: {
        CARVANAK_DISABLED_MODULES: disabled,
        PATH: process.env.PATH,
        HOME: process.env.HOME,
      },
      stdio: "inherit",
    });
  let app = start(),
    browser;
  try {
    browser = await chromium.launch({
      executablePath: process.env.CARVANAK_TEST_CHROME,
    });
    const p = await browser.newPage({
      baseURL: "http://" + address,
      viewport: { width: 1280, height: 910 },
    });
    p.setDefaultTimeout(4500);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    const l = (s) => p.locator(s);
    const click = (name) =>
      p.getByRole("button", { name, exact: true }).click();
    for (let i = 0; i < 100; i++) {
      if ((await fetch("http://" + address + "/healthz").catch(() => null))?.ok)
        break;
      await new Promise((r) => setTimeout(r, 50));
    }
    await p.goto("/setup");
    await l("[name=Name]").fill("فروشگاه آزمایشی");
    await l("[name=Code]").fill(
      fs.readFileSync(dir + "/setup.key", "utf8").trim(),
    );
    await l("[name=Email]").fill("shop@example.org");
    await l("[name=Password]").fill("local-demo-1234567");
    await click("ساخت فروشگاه");
    await p.waitForURL("**/admin");
    await p.goto("/admin#products");
    await click("افزودن کالا");
    await l("[name=Name]").fill("کوله‌پشتی سفر");
    await l("[name=price0]").fill("900");
    await l("[name=stock0]").fill("7");
    await click("انتشار کالا");
    await p.waitForURL("**/admin#products");
    await l(".edit-product").first().waitFor();
    await p.goto("/");
    await l("article h2 a").first().click();
    const productURL = p.url();
    const modules = fs
      .readdirSync("internal/web/modules")
      .map((n) => JSON.parse(fs.readFileSync("internal/web/modules/" + n)));
    const ids = modules.map((m) => m.id).filter((id) => id !== "identity");
    for (const disabled of [...ids, ids.join(","), ""]) {
      const done = new Promise((resolve) => app.once("exit", resolve));
      app.kill("SIGTERM");
      await done;
      app = start(disabled);
      for (let i = 0; i < 100; i++) {
        if (
          (await fetch("http://" + address + "/healthz").catch(() => null))?.ok
        )
          break;
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      const off = new Set(disabled.split(",").filter(Boolean));
      for (let i = 0; i < modules.length; i++)
        for (const m of modules)
          if (m.requires?.some((id) => off.has(id))) off.add(m.id);
      await p.goto("/admin/modules");
      await l(".module-index .dt").waitFor();
      const visible = await l(".module-index .dt strong[id]").evaluateAll((rows) =>
        rows.map((r) => r.id),
      );
      assert.deepEqual(
        visible.sort(),
        modules
          .map((m) => m.id)
          .filter((id) => !off.has(id))
          .sort(),
        disabled,
      );
      await p.goto("/admin");
      await l(".workbar .sign-out").waitFor();
      for (const m of modules) {
        for (const a of m.admin || [])
          assert.equal(
            await l("#" + a.anchor).count(),
            off.has(m.id) ? 0 : 1,
            disabled + " " + a.anchor,
          );
        if (!off.has(m.id)) continue;
        for (const path of [
          "/admin/docs/" + m.id,
          "/admin/docs/" + m.id + "/openapi.json",
        ]) {
          const res = await p.request.get(path);
          assert.equal(res.status(), 404, path);
        }
        const spec = JSON.parse(fs.readFileSync("internal/web/" + m.openapi));
        const [path, verbs] = Object.entries(spec.paths)[0];
        const target =
          (spec.servers?.[0]?.url || "") + path.replace(/[{][^}]+[}]/g, "test");
        const res = await p.request.fetch(target, {
          method: Object.keys(verbs)[0].toUpperCase(),
          maxRedirects: 0,
        });
        assert.equal(
          res.status(),
          404,
          disabled + " " + target + " " + res.status(),
        );
      }
      if (!off.has("catalog")) {
        await p.goto(productURL);
        await l("#feedback").waitFor();
        if (!off.has("reviews")) await l("#feedback h2").waitFor();
        if (!off.has("ratings")) await l("[data-rating=seller]").waitFor();
        assert.equal(await l("[data-open]").isVisible(), !off.has("basket"));
        assert.equal(
          await l(".profile-link").count(),
          off.has("customer") ? 0 : 1,
        );
        assert.equal(
          await l("#feedback h2").count(),
          off.has("reviews") ? 0 : 1,
        );
        assert.equal(
          await l(".rating-panel").count(),
          off.has("ratings") ? 0 : 2,
        );
      }
      assert.deepEqual(errors, []);
      console.log("PASS", disabled || "restored");
    }
  } finally {
    await browser?.close();
    app.kill("SIGTERM");
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
