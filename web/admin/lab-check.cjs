const { chromium } = require("playwright-core");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.CARVANAK_TEST_CHROME,
  });
  const out = fs.mkdtempSync("bin/reka-");
  console.log(out);
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", (error) => {
      console.log(error.message);
      errors.push(error.message);
    });
    page.setDefaultTimeout(2500);
    await page.goto(
      pathToFileURL(path.resolve(__dirname, "../preview/controls.html")).href,
    );
    const find = (selector) => page.locator(selector);
    const click = (selector) => find(selector).first().click();
    const ids = await find("aside nav a").evaluateAll((links) =>
      links.map((a) => a.hash.slice(1)),
    );
    console.log(ids);
    assert.ok(ids.length === 17);
    for (const width of [1440, 1100]) {
      await page.setViewportSize({ width, height: 900 });
      for (const dark of [false, true]) {
        if (
          (await page.evaluate(() =>
            document.body.classList.contains("dark"),
          )) !== dark
        )
          await click("header button");
        for (const id of ids) {
          await click('aside a[href="#' + id + '"]');
          await find('aside a[href="#' + id + '"][aria-current]').waitFor();
          await page.evaluate(() => document.fonts.ready);
          await page.waitForTimeout(100);
          assert.ok(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
            id,
          );
          const snippet = await find(".snippet pre").evaluate(
            (el) => getComputedStyle(el).backgroundColor,
          );
          assert.equal(
            snippet,
            dark ? "rgb(25, 25, 30)" : "rgb(247, 247, 250)",
          );
          assert.equal(await find("select:visible").count(), 0, id);
          await page.screenshot({
            path: out + "/" + id + width + dark + ".png",
          });
          console.log(width, dark, id);
          switch (id) {
            case "pages":
              await click('.lab-pages [aria-label="بعدی"]');
              await find(".lab-pages [data-selected]")
                .filter({ hasText: "۲" })
                .waitFor();
              break;
            case "date":
              await click('.stage [aria-haspopup="dialog"]');
              await click("dialog .lab-anchor button");
              await find("dialog [role=option]").first().waitFor();
              await page.keyboard.press("Escape");
              await page.keyboard.press("Escape");
              break;
            case "button": {
              const colors = await find(
                ".snippet .hljs-name,.snippet .hljs-attr,.snippet .hljs-string",
              ).evaluateAll((nodes) =>
                nodes.map((el) => getComputedStyle(el).color),
              );
              assert.equal(new Set(colors).size, 3);
              const expected = {
                save: "success",
                create: "success",
                approve: "success",
                edit: "warning",
                view: "info",
                delete: "danger",
                reject: "danger",
                favorite: "accent",
                cancel: "neutral",
              };
              for (const [key, tone] of Object.entries(expected)) {
                const action = find('[data-operation="' + key + '"]');
                assert.equal(await action.getAttribute("data-tone"), tone);
                const ratio = await action.evaluate((node) => {
                  function lum(rgb) {
                    return rgb
                      .match(/\d+/g)
                      .slice(0, 3)
                      .reduce((sum, n, i) => {
                        const x = n / 255;
                        return (
                          sum +
                          [0.2126, 0.7152, 0.0722][i] *
                            (x <= 0.04045
                              ? x / 12.92
                              : ((x + 0.055) / 1.055) ** 2.4)
                        );
                      }, 0.05);
                  }
                  const style = getComputedStyle(node);
                  const r = lum(style.color) / lum(style.backgroundColor);
                  return Math.max(r, 1 / r);
                });
                assert.ok(ratio >= 4.5, key + " " + ratio);
              }
              const pair = find(".demo-row > .ck-button");
              for (const [label, height] of [
                ["کوچک", 32],
                ["بزرگ", 40],
                ["متوسط", 36],
              ]) {
                await find(".knobs [role=combobox]").nth(2).click();
                await find("[role=option]").filter({ hasText: label }).click();
                const textBox = await pair.first().boundingBox();
                const icon = await pair.last().boundingBox();
                for (const n of [textBox.height, icon.width, icon.height])
                  assert.ok(
                    Math.abs(n - height) <= 0.5,
                    JSON.stringify({ height, textBox, icon }),
                  );
                await pair.first().hover();
                await page.waitForTimeout(170);
                assert.equal(
                  await pair
                    .first()
                    .evaluate((el) => getComputedStyle(el).boxShadow),
                  "none",
                );
                assert.deepEqual(await pair.first().boundingBox(), textBox);
              }

              await click(".knobs [role=combobox]");
              await click('[role=option]:has-text("موفق")');
              await find(".stage button[data-tone=success]").first().waitFor();
              break;
            }
            case "choice": {
              const toggle = find("[role=switch]").first();
              const thumb = toggle.locator("span");
              const x = (await thumb.boundingBox()).x;
              await toggle.press("Space");
              await page.waitForTimeout(220);
              assert.equal(await toggle.getAttribute("aria-checked"), "false");
              assert.ok(Math.abs((await thumb.boundingBox()).x - x - 16) < 0.5);
              await page.emulateMedia({ reducedMotion: "reduce" });
              assert.equal(
                await thumb.evaluate(
                  (el) => getComputedStyle(el).transitionDuration,
                ),
                "0s",
              );
              await page.emulateMedia({ reducedMotion: "no-preference" });

              await click("[role=checkbox]");
              await find("[role=radio]").last().click();
              assert.equal(
                await find("[role=radio]").last().getAttribute("aria-checked"),
                "true",
              );
              break;
            }
            case "select":
              await find(".stack input[role=combobox]").first().fill("شيراز");
              await find("[role=option]").filter({ hasText: "شیراز" }).click();
              await find(".stack p").filter({ hasText: "شیراز" }).waitFor();
              await page.waitForTimeout(150);
              assert.equal(
                await find(".stack input[role=combobox]").first().inputValue(),
                "شیراز",
              );
              const multi = find(".stack input[role=combobox]").last();
              await multi.click();
              await find("[role=option]")
                .filter({ hasText: "زعفرانی" })
                .click();
              await page.keyboard.press("Escape");
              assert.equal(await find(".lab-token").count(), 2);
              await multi.press("Backspace");
              assert.equal(await find(".lab-token").count(), 1);
              break;
            case "overlay":
              for (const button of await find(".stage .ck-button").all()) {
                await button.click();
                await find("[role=dialog]").waitFor();
                await page.keyboard.press("Escape");
                await find("[role=dialog]").waitFor({ state: "hidden" });
                await page.waitForTimeout(100);
                assert.ok(
                  await button.evaluate((el) => document.activeElement === el),
                );
              }
              break;
            case "dropdown":
              await click("[aria-haspopup=menu]");
              await page.keyboard.press("ArrowDown");
              await page.keyboard.press("Enter");
              await find("output:not(:empty)").waitFor();
              break;
            case "tabs":
              await find("[role=tab]").last().click();
              await click(".stack button[aria-expanded]");
              break;
            case "notice":
              await click(".stage .ck-button");
              await click(".lab-toast button");
              break;
          }
        }
      }
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}
run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
