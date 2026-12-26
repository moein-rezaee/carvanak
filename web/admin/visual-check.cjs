// Local, isolated pilot only. Never log or commit browser credentials or captures.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const fs = require("node:fs");
async function run() {
  const base = new URL(process.argv[2]);
  assert.equal(base.hostname, "127.0.0.1");
  const out = fs.mkdtempSync("bin/visual-review-");
  const browser = await chromium.launch({
    executablePath: process.env.CARVANAK_TEST_CHROME,
  });
  try {
    const p = await browser.newPage({
      baseURL: base.origin,
      storageState: process.argv[3],
    });
    p.setDefaultTimeout(6000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    const views = [
      ["admin", "/admin", "#overview .metrics"],
      ["store", "/", ".tiles img"],
      ["product", "/?sku=" + encodeURIComponent(process.argv[4]), ".buy"],
      ["cart", "/checkout#cart", ".purchase [name=addressId]"],
      ["account", "/checkout#profile", ".profile [name=email]"],
      [
        "wishlist",
        "/checkout#wishlist",
        "#tabs [data-tab=wishlist][aria-pressed=true]",
      ],
    ];
    for (const [name, url, selector] of views) {
      await p.goto(url);
      await p.locator(selector).first().waitFor();
      await p.evaluate(() => document.fonts.ready);
      for (const width of [1440, 390]) {
        await p.setViewportSize({ width, height: 900 });
        await p.evaluate(
          () =>
            new Promise((resolve) =>
              requestAnimationFrame(() => requestAnimationFrame(resolve)),
            ),
        );
        assert.equal(
          await p.evaluate(() => document.documentElement.scrollWidth),
          width,
          name,
        );
        await p.screenshot({
          path: out + "/" + name + width + ".jpg",
          animations: "disabled",
        });
      }
      if (name === "admin") {
        const theme = p.locator("body>header button[aria-pressed]");
        await theme.click();
        await p.screenshot({ path: out + "/alternate.jpg" });
        await theme.click();
      }
    }
    assert.deepEqual(errors, []);
    console.log("PASS", out);
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
