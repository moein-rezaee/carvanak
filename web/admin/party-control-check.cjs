const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CARVANAK_TEST_CHROME,
  });
  try {
    const p = await browser.newPage({ viewport: { width: 1440, height: 960 } });
    p.setDefaultTimeout(3500);
    p.on("pageerror", console.error);
    await p.goto(
      pathToFileURL(__dirname + "/../preview/controls.html").href + "#party",
    );
    const box = p.locator(".party-demo"),
      click = (text) => box.getByText(text, { exact: true }).first().click();
    for (const dark of [false, true]) {
      if (
        (await p.evaluate(() => document.body.classList.contains("dark"))) !==
        dark
      )
        await p
          .locator("header button:visible:not(.frame-toggle)")
          .first()
          .click();
      await box.getByLabel("جست‌وجوی نام رسمی").waitFor();
      await box.screenshot({
        path: __dirname + "/../../bin/party-" + dark + ".png",
      });
      await box.getByLabel("بستن پیام").click();
      assert.equal(await box.locator(".ck-notice").count(), 0);
      await box.locator(".party-control").getByLabel("بعدی").click();
      const combo=box.getByLabel("جست‌وجوی نام رسمی");
      await combo.click();
      await p.getByRole("option",{name:/رضا حسینی/}).waitFor();
      await combo.fill("سارا");
      await p.getByRole("option",{name:/سارا کریمی/}).click();
      await click("اتصال به شخص");
      await click("مرجع فعال");
      await box.getByText(/پیوند حفظ/).waitFor();
      await click("مرجع فعال");
      await click("فقط مشاهده");
      assert.equal(await box.getByText("قطع پیوند").count(), 0);
      await click("فقط مشاهده");
      await click("قطع پیوند");
      await click("حقوقی");
      await combo.click(); await p.getByRole("option",{name:/شرکت آفتاب/}).waitFor(); await p.keyboard.press("Escape");
      await click("ایجاد شخص");
      await box.getByLabel("نام رسمی", { exact: true }).fill("شرکت نمونه");
      await click("ذخیره");
      await click("اتصال به شخص");
      await click("ویرایش");
      await box.getByLabel("نام رسمی", { exact: true }).fill("شرکت نو");
      await click("ذخیره");
      await box.getByText("شرکت نو").first().waitFor();
      await click("قطع پیوند");
      await click("حقوقی");
      console.log("passed", dark);
    }
  } finally {
    await browser.close();
  }
})();
