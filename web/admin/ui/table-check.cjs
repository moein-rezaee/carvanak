const pickChoice=require("./pick.cjs")
const assert = require("node:assert/strict");
module.exports = async function check(p, shot) {
  const l = (s) => p.locator(s),
    click = (s) => l(s).first().click(),
    button = (name) => p.getByRole("button", { name, exact: true }).click();
  const rows = l(".dt tbody tr");
  const waitRows = (n) =>
    p.waitForFunction(
      (count) => document.querySelectorAll(".dt tbody tr").length === count,
      n,
    );
  await waitRows(5);
  assert.equal(
    await l(".dt-tools")
      .first()
      .evaluate((e) => getComputedStyle(e).display),
    "flex",
  );
  await shot("table");
  await button("کارتی");
  assert.equal(await l(".dt-records article").count(), 5);
  await l(".dt-records img")
    .first()
    .evaluate((i) => i.decode());
  await shot("cards");
  await click(".dt-record-top input");
  await button("لیستی");
  assert.equal(await l(".dt-record-top input:checked").count(), 1);
  await click(".dt-expand");
  assert.match(await l(".dt-description").innerText(), /تهران/);
  await click(".dt-expand");
  await click(".dt-record-top input");
  await shot("list");
  await button("جدولی");

  await button("بعدی");
  assert.ok(await l('[aria-label="انتخاب 4816"]').count());
  await button("کارتی");
  assert.equal(await l(".dt-photo svg").count(), 1);
  await button("جدولی");
  await button("آخر");
  await waitRows(2);
  await button("اول");
  await pickChoice(l(".dt-foot select"),"10");
  await waitRows(10);
  await pickChoice(l(".dt-foot select"),"5");
  await click(".dt th button");
  assert.equal(await l("th[aria-sort]").getAttribute("aria-sort"), "ascending");
  await l(".dt th button")
    .nth(1)
    .click({ modifiers: ["Shift"] });
  assert.match(await l(".dt th button").nth(1).innerText(), /۲/);
  await click(".dt th button");
  await click(".dt th button");
  const search = l(".dt input[type=search]");
  await search.fill("نگار");
  await search.press("Enter");
  assert.match(await rows.first().innerText(), /نگار/);
  await search.press("Escape");
  await button("فیلتر");
  await l(".inline-filters input[type=number]").first().fill("4820");
  await button("اعمال فیلتر");
  await waitRows(2);
  await click(".dt-tools .pill");
  await waitRows(5);
  await click(".dt thead input");
  await button("بعدی");
  await click(".dt tbody input");
  assert.match(await l(".dt-selection").innerText(), /۶/);
  await button("تغییر وضعیت");
  await pickChoice(l("dialog[open] select"),"لغو شده");
  await button("ثبت تغییر");
  assert.match(await rows.first().innerText(), /لغو شده/);
  await click(".dt td [aria-expanded]");
  await waitRows(6);
  await click(".dt td [aria-expanded]");
  await waitRows(5);
  await click('.dt td button[aria-label^="ویرایش"]');
  await p.keyboard.press("Escape");
  await button("ابزارهای بیشتر");
  const download = p.waitForEvent("download");
  await button("CSV");
  assert.match((await download).suggestedFilename(), /csv$/);
  await l(".dt-handle").first().press("ArrowLeft");
  assert.equal(
    await l(".dt-handle").first().getAttribute("aria-valuenow"),
    "136",
  );
  if(!await l(".dt-extra").first().isVisible())await button("ابزارهای بیشتر");
  await button("نمایش");
  await click(".dt-config input");
  await button("ثابت کردن تاریخ");
  await button("پایین customer");
  await pickChoice(l(".inline-config select"),"compact");
  await click(".lab-dialog .dialog-head button");
  assert.equal(await l(".dt th.dt-pin").count(), 1);
  await p.reload();
  await waitRows(5);
  assert.equal(await l(".dt").getAttribute("data-density"), "compact");
  assert.equal(await l(".dt th button").count(), 4);
  if(!await l(".dt-extra").first().isVisible())await button("ابزارهای بیشتر");
  await button("نمایش");
  await button("بازنشانی نمایش");
  await click(".lab-dialog .dialog-head button");
  await click(".dt-options summary");
  await button("انتخاب ساده");
  assert.equal(await l(".dt tbody [type=radio]").count(), 5);
  await button("نمونهٔ کامل");
  if(!await l(".dt-extra").first().isVisible())await button("ابزارهای بیشتر");
  await button("چندستونی");
  await click(".dt th button");
  await l(".dt th button").nth(1).click();
  assert.match(await l(".dt th button").nth(1).innerText(), /۲/);
  await button("چندستونی");
  await click(".dt th button");
  await click(".dt th button");

  await click(".dt-options [role=switch]");
  await waitRows(5);
  await search.fill("نگار");
  await search.press("Enter");
  await search.fill("شیء ناموجود");
  await search.press("Enter");
  await p.waitForSelector(".dt .ck-empty");
  await button("پاک کردن فیلترها");
  await waitRows(5);
  await button("فیلتر");
  await click(".inline-filters [role=combobox]:visible");
  await click(".inline-filters [role=option]:visible");
  await p.keyboard.press("Escape");
  await button("اعمال فیلتر");
  await waitRows(5);
  assert.equal(
    await l(".dt td .pill")
      .allTextContents()
      .then((x) => x.every((s) => s.includes("ارسال شده"))),
    true,
  );
  await click(".dt-tools .pill");
  await waitRows(5);
  await l(".dt-options [role=switch]").last().click();
  assert.equal(await l(".dt").getAttribute("dir"), "ltr");
  await pickChoice(l(".dt-presets select"),"error");
  await button("تلاش مجدد");
  await waitRows(5);
  await pickChoice(l(".dt-presets select"),"empty");
  await p.waitForSelector(".dt .ck-empty");
  await p.reload();
  await waitRows(5);
};
