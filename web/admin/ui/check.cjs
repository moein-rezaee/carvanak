const pickChoice=require("./pick.cjs")
// Optional browser QA. Run from repository root with playwright-core on NODE_PATH.
const { chromium } = require("playwright-core"),
  { pathToFileURL } = require("node:url"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CARVANAK_TEST_CHROME,
    headless: true,
  });
  try {
    const p = await b.newPage({
      viewport: { width: 1440, height: 1000 },
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(3000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    const url = pathToFileURL(
      process.cwd() + "/web/preview/controls.html",
    ).href;
    await p.goto(url);
    await p.waitForSelector(".stage button");
    await p.evaluate(() => document.fonts.ready);
    const go = async (id) => {
      await p.goto(url + "#" + id);
      await p.waitForSelector('aside a[href="#' + id + '"][aria-current]', {
        state: "attached",
      });
      await p.waitForSelector(".stage > *");
    };
    const click = (s) => p.locator(s).first().click();
    const key = (k) => p.keyboard.press(k);
    const shot = async (name) => {
      if (process.env.LAB_SHOTS)
        await p.screenshot({ path: "bin/" + name + ".png", fullPage: true });
    };
    await shot("controls");
    await click(".stage button");
    assert.match(await p.locator("output").innerText(), /سبد/);
    await pickChoice(p.locator(".knobs select").last(),"busy");
    assert.ok(await p.locator(".stage button").first().isDisabled());
    await go("validation");
    await click("form button");
    assert.equal(await p.locator("input[aria-invalid=true]:focus").count(), 1);
    await go("select");
    const combo = p.locator("[role=combobox]");
    await combo.first().fill("كاش");
    await key("Enter");
    assert.equal(await combo.first().inputValue(), "کاشان");
    await combo.last().click();
    await click("[role=option]:visible:nth-child(3)");
    await shot("combo");
    assert.match(await p.locator(".stack p").innerText(), /زعفرانی/);
    await key("Escape");
    await p.locator(".ck-fold input").nth(3).click();
    await combo.last().click();
    assert.equal(
      await p.locator("[role=option]:visible[aria-disabled=true]").count(),
      1,
    );
    await key("Escape");
    await p.locator(".ck-fold input").last().click();
    await combo.first().click();
    await combo.first().fill("رشت");
    await key("Enter");
    assert.equal(await combo.first().inputValue(), "رشت");
    await p.locator(".ck-fold input").last().click();
    assert.equal(await combo.first().inputValue(), "");
    await p.locator(".ck-fold input").first().click();
    assert.equal(await combo.first().getAttribute("readonly"), "");
    await combo.first().click();
    await key("End");
    await key("Enter");
    assert.equal(await combo.first().inputValue(), "شیراز");
    await go("choice");
    await click("[role=switch]");
    assert.ok(!(await p.isChecked("[role=switch]")));
    await go("badge");
    await click(".pill button");
    assert.equal(await p.locator(".pill button").count(), 0);
    await go("notice");
    await click(".stage button");
    await click(".ck-toast button");
    await go("loading");
    await click(".stack button");
    assert.equal(await p.locator(".ck-skeleton").count(), 0);
    await go("empty");
    await click(".stage button");
    assert.equal(await p.locator(".ck-empty").count(), 0);
    await go("tabs");
    await click("[role=tab]");
    await key("ArrowLeft");
    assert.match(
      await p.locator("[role=tabpanel]:visible").innerText(),
      /ارسال/,
    );
    await click("summary");
    assert.ok(await p.isVisible("details[open]"));
    await go("pages");
    await click(".ck-pages button:last-child");
    assert.equal(
      await p
        .locator(
          "[aria-current=page].ck-pages button, .ck-pages [aria-current=page]",
        )
        .innerText(),
      "۲",
    );
    await go("dropdown");
    await click(".ck-dropdown button");
    await key("Tab");
    await key("Escape");
    assert.equal(await p.locator(".ck-dropdown button:focus").count(), 1);
    await go("overlay");
    for (const i of [0, 1]) {
      const btn = p.locator(".demo-row > button").nth(i);
      await btn.click();
      await p.waitForSelector("dialog[open]");
      await key("Escape");
      await p.waitForSelector("dialog", { state: "hidden" });
      assert.ok(await btn.evaluate((e) => document.activeElement === e));
    }
    await go("date");
    const start = p.locator(".ck-date input").first();
    await click("[role=switch]");
    await start.fill("2024/02/29");
    await key("Enter");
    assert.equal(await start.inputValue(), "۲۰۲۴/۰۲/۲۹");
    await click(".ck-date button");
    assert.equal(await p.locator("dialog[open] .ck-grid button").count(), 29);
    await key("Escape");
    await click("[role=switch]");
    assert.equal(await start.inputValue(), "۱۴۰۲/۱۲/۱۰");
    await start.fill("۱۴۰۴/۱۲/۳۰");
    await key("Enter");
    assert.ok(await p.isVisible(".ck-error"));
    await start.fill("۱۴۰۳/۱۲/۳۰");
    await key("Enter");
    await click(".ck-date button");
    await key("ArrowLeft");
    await key("Enter");
    assert.equal(await start.inputValue(), "۱۴۰۴/۰۱/۰۱");
    await p.locator(".ck-date button").last().click();
    await pickChoice(p.locator("dialog[open] select").last(),"1404");
    await pickChoice(p.locator("dialog[open] select").first(),"1");
    await click("dialog[open] .ck-grid button");
    await start.fill("۱۴۰۵/۰۱/۰۱");
    await key("Enter");
    await p.waitForSelector(".ck-error");
    await go("field");
    await go("date");
    await click(".ck-date button");
    await shot("date-light");
    await key("Escape");
    await go("table");
    await require("./table-check.cjs")(p, shot);
    const ids = await p
      .locator("aside a")
      .evaluateAll((a) => a.map((x) => x.hash.slice(1)));
    assert.equal(ids.length, 17);
    await go("sidebar");
    await p.locator(".workspace-story input").fill("تيكت");
    await p.locator(".workspace-story input").press("Enter");
    await p.locator('.workspace-story a[aria-current][href="#support"]').waitFor();
    for (const width of [1440, 360, 320]) {
      await p.setViewportSize({ width, height: width === 1440 ? 1000 : 760 });
      for (const dark of [true, false]) {
        await click("header button");
        for (const id of ids) {
          await go(id);
          assert.ok(
            await p.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
            id + " overflow " + width,
          );
          if (id === "table" && width <= 360) {
            await p.waitForSelector(".dt[data-view=cards] article");
            assert.ok(
              await p.evaluate(
                () => document.documentElement.scrollWidth <= innerWidth,
              ),
            );
            if (width === 360)
              await shot(dark ? "table-mobile" : "table-light-mobile");
            await click(".dt-more-button");
            await p.waitForSelector(".dt-extra:visible");
            await click(".dt-more-button");
            await click('[aria-label="لیستی"]');
            await p.waitForSelector(".dt[data-view=list]");
            await click('[aria-label="جدولی"]');
            await p.waitForSelector(".dt-scroll");
          }
          if (id === "date") {
            await click(".ck-date button");
            assert.ok(
              await p
                .locator("dialog[open]")
                .evaluate((e) => e.scrollWidth <= e.clientWidth),
            );
            if (width === 360 && dark) await shot("calendar-dark");
            await key("Escape");
          }
        }
      }
    }
    assert.deepEqual(errors, []);
    console.log(
      "PASS 17 stories x 3 widths x 2 themes, interactions, focus, calendar",
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
