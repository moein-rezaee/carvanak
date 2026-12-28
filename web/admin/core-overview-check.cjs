// Run against a local, identity-only installation with a disposable owner session.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const fs = require("node:fs");

async function run() {
  const [, , baseURL, storageState] = process.argv;
  const out = fs.mkdtempSync("bin/core-overview-");
  console.log(out);
  const browser = await chromium.launch({
    executablePath: process.env.CARVANAK_TEST_CHROME,
  });
  try {
    const page = await browser.newPage({ baseURL, storageState });
    page.setDefaultTimeout(5000);
    const errors = [],
      orders = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("request", (r) => {
      if (/\/Order\//i.test(r.url())) orders.push(r.url());
    });
    await page.goto("/admin#overview");
    await page.locator("#overview .dashboard-empty").waitFor();
    assert.equal(
      await page
        .locator(
          "#overview :is(.metrics,.plots,.latest,.dash-retry),a[href='#orders']",
        )
        .count(),
      0,
    );
    const links = await page
      .locator(".workbar a")
      .evaluateAll((nodes) => nodes.map((a) => a.hash));
    assert.deepEqual(links.sort(), ["#overview", "#registry", "#team"]);
    const modules = fs
      .readdirSync("internal/web/modules")
      .filter((n) => n.endsWith(".json"));
    for (const file of modules) {
      const { id } = JSON.parse(
        fs.readFileSync("internal/web/modules/" + file),
      );
      const response = await page.request.get(
        "/admin/docs/" + id + "/openapi.json",
      );
      assert.equal(response.status(), id === "identity" ? 200 : 404, id);
    }
    for (const width of [1440, 1100]) {
      await page.setViewportSize({ width, height: 900 });
      const toggle = page.locator("body>header button[aria-pressed]").first();
      for (const mode of ["light", "dark"]) {
        if (
          (await toggle.getAttribute("aria-pressed")) !==
          String(mode === "dark")
        )
          await toggle.click();
        await page.mouse.move(400, 600);
        await page.evaluate(() => document.fonts.ready);
        assert.ok(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
        await page.screenshot({
          path: out + "/" + mode + width + ".png",
          animations: "disabled",
        });
      }
    }
    assert.deepEqual(orders, []);
    assert.deepEqual(errors, []);
    for (const url of [
      "/v1/api/Order/Paged?pageNumber=1&pageSize=20",
      "/admin/docs/order/openapi.json",
      "/api/v1/media",
      "/api/v1/themes",
    ])
      assert.equal((await page.request.get(url)).status(), 404, url);
    console.log("PASS core overview");
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
