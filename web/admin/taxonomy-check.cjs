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
  const start = (disabled = false) =>
    spawn("./bin/qa63", ["-data", dir, "-addr", address], {
      env: {
        CARVANAK_DISABLE_RATINGS: disabled ? "1" : "0",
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
    await l("[name=Name]").fill("کوله‌پشتی سفر");
    await l("[name=price0]").fill("900");
    await l("[name=stock0]").fill("7");
    await click("انتشار کالا");
    await p.waitForURL("http://" + address + "/");
    await p.goto("/admin");
    await click("دریافت امتیازها");
    await p.getByText("امتیازی در صف نیست.").waitFor();
    await click("دریافت دیدگاه‌ها");
    await p.getByText("صف بررسی خالی است.").waitFor();
    await l('a[href="/admin/modules"]').click();
    const modules = await l(".module-index article").evaluateAll((nodes) =>
      nodes.map((el) => el.id),
    );
    assert.equal(modules.length, 20);
    for (const id of modules) {
      const spec = JSON.parse(
        fs.readFileSync("internal/web/" + id + ".openapi.json", "utf8"),
      );
      const label = Object.values(Object.values(spec.paths)[0])[0].summary;
      assert.ok(label, id);
      await l("#" + id + ' a[href="/admin/docs/' + id + '"]').click();
      await p
        .getByText(label, { exact: true })
        .first()
        .waitFor({ timeout: 8000 });
      await p.goto("/admin/modules");
    }
    await l('a[href="/admin#library"]').click();
    await l("#library[open]").waitFor({ timeout: 3000 });
    await l(".library-shell input[type=file]").setInputFiles(
      "web/preview/assets/0.webp",
    );
    await l(".library-shell [role=switch]").first().click();
    await click("بارگذاری");
    await l(".library-shell .asset img").waitFor();
    await l(".library-shell").screenshot({ path: "bin/media-admin.png" });
    await l(".library-shell summary").click();
    await l(".variant").first().click();
    await click("افزودن تصویر کالا");
    await l("dialog[open] .asset").first().click();
    await click("ذخیره تغییرات");
    await l(".variant").first().waitFor({ timeout: 3000 });
    await l("#taxonomy summary").click();
    const add = async (name, parent) => {
      await click("افزودن");
      await l("#taxonomy form input").first().fill(name);
      if (name === "سفر") {
        await click("انتخاب تصویر");
        await l("dialog[open] .asset").first().click();
      }
      if (parent)
        await l("#taxonomy form select").selectOption({
          label: parent,
        });
      if (name === "جنس") {
        await l("#taxonomy form select").selectOption("choice");
        await l("#taxonomy textarea").fill("پارچه\nچرم");
      }
      await click("ذخیره");
      await l("#taxonomy [role=status]").waitFor();
    };
    await add("سفر");
    await add("کوله", "سفر");
    await click("برند");
    await add("پارس");
    await click("ویژگی");
    await add("جنس");
    await click("اتصال به محصول");
    await l(".tax-entry").first().click();
    const form = l(".tax-grid>form");
    await form.locator("select").first().selectOption({ label: "پارس" });
    await form.locator("[type=checkbox]").first().check();
    await form.locator("[type=checkbox]").last().check();
    await form.locator("select").nth(1).selectOption({ label: "سفر / کوله" });
    await form.locator("select").last().selectOption({ label: "پارچه" });
    await click("ذخیره برای همهٔ تنوع‌ها");
    await l("#taxonomy [role=status]").waitFor();
    await p.evaluate(() => document.fonts.ready);
    await l("#taxonomy").screenshot({
      path: "bin/taxonomy-admin.png",
    });
    await p.setViewportSize({ width: 360, height: 800 });
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await l(".library-shell summary").click();
    await l(".library-shell .asset").first().waitFor();
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.locator("html").evaluate((el) => (el.dir = "ltr"));
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.goto("/");
    await l('img[src*="/media/library/"]').first().waitFor({ timeout: 3000 });
    await l(".facets summary").click();
    await l("[name=categoryId]").selectOption({ label: "سفر" });
    await l("[name=brandId]").selectOption({ label: "پارس" });
    await l('.facets select[name^="attr."]').selectOption({ label: "پارچه" });
    await click("اعمال فیلتر");
    await l("article h2 a").click();
    await l(".specs").waitFor();
    assert.match(await l(".specs").innerText(), /پارچه/);
    await click("افزودن به مقایسه");
    assert.match(await l("#feedback table").innerText(), /پارچه/);
    await p.setViewportSize({ width: 375, height: 820 });
    for (const dir of ["rtl", "ltr"]) {
      await p.evaluate((dir) => (document.documentElement.dir = dir), dir);
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    }
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    const productURL = p.url();
    for (const disabled of [true, false]) {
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
      await p.goto("/admin/modules");
      assert.equal(await l("#ratings").count(), disabled ? 0 : 1);
      for (const path of [
        "/admin/docs/ratings",
        "/admin/docs/ratings/openapi.json",
        "/checkout/api/ratings/seller/store",
      ]) {
        assert.equal(
          (await p.request.get(path)).status(),
          disabled ? 404 : 200,
          path,
        );
      }
      await p.goto("/admin");
      await l("#reviews").waitFor();
      assert.equal(await l("#ratings").count(), disabled ? 0 : 1);
      await p.goto(productURL);
      await l("#feedback h2").waitFor();
      if (!disabled) await l('[data-rating="seller"]').waitFor();
      assert.equal(await l(".rating-panel").count(), disabled ? 0 : 2);
    }
    assert.deepEqual(errors, []);
    console.log(
      "PASS isolated setup, product, tree, brand, attribute, primary, filters and SKU",
    );
  } finally {
    await browser?.close();
    app.kill("SIGTERM");
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
