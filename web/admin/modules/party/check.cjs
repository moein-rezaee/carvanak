const assert = require("node:assert/strict");
module.exports = async ({
  owner: p,
  staff,
  call,
  shared,
  officialName,
  role,
  roles,
  dir,
  shop,
}) => {
  const btn = (page, name) =>
    page.getByRole("button", { name, exact: true }).first();
  const panel = p.locator(".lab-dialog");
  const path = "/api/v1/extensions/party/";
  const review = "/api/v1/plugins/references/";
  const open = async (page) => {
    await page.goto("/admin#party");
    await page.reload();
  };
  const shot = async (label) => {
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.screenshot({ path: dir + "/party-" + shop + "-" + label + ".png" });
  };
  const close = async () => {
    await p.keyboard.press("Escape");
    await panel.waitFor({ state: "hidden" });
  };
  try {
    await call(p, path + "update", "PUT", {
      id: shared,
      officialName: "نام رسمی جدید",
      expectedVersion: 1,
    });
    for (const theme of ["light", "dark"]) {
      await p.evaluate((t) => localStorage.setItem("admin-theme", t), theme);
      await open(p);
      await btn(p, "نام رسمی جدید").waitFor();
      await shot(theme);
      await btn(p, "حذف نام رسمی جدید").click();
      await panel.getByText(/برای حذف، ابتدا/).waitFor();
      assert.equal(await btn(panel, "حذف").count(), 0);
      await close();
      await btn(p, "نام رسمی جدید").click();
      await panel.getByText(/تعداد پیوندها/).waitFor();
      await panel.getByText(/^نام محلی ·/).waitFor();
      await close();
      await btn(p, "بازبینی تعارض‌ها").click();
      await panel.getByText(/^نام رسمی · نام رسمی جدید/).waitFor();
      await shot("review-" + theme);
      if (theme === "dark") {
        await btn(panel, "حفظ هر دو نام").click();
        await btn(panel, "تأیید").click();
        await btn(panel, "بازگردانی آخرین تصمیم").click();
        await btn(panel, "تأیید").click();
        await btn(panel, "حفظ هر دو نام").waitFor();
        const selector = panel.locator("select").first();
        assert.equal(await selector.locator("option").count(), 2);
        await panel.getByRole("combobox").first().click();
        await p.getByRole("option", { name: "کاربران" }).click();
        await panel.getByText(/^نام محلی · سحر کریمی/).waitFor();
        await btn(panel, "قطع پیوند").click();
        await btn(panel, "تأیید").click();
        await btn(panel, "بازگردانی آخرین تصمیم").waitFor();
        assert.equal(
          (await call(p, path + "links", "POST", { id: shared })).count,
          1,
        );
        await btn(panel, "بازگردانی آخرین تصمیم").click();
        await btn(panel, "تأیید").click();
        await btn(panel, "قطع پیوند").waitFor();
        assert.equal(
          (await call(p, path + "links", "POST", { id: shared })).count,
          2,
        );
      }
      await close();
    }
    await btn(p, "افزودن شخص").click();
    await panel.getByRole("combobox").click();
    await p.getByRole("option", { name: "حقوقی" }).click();
    assert.equal(await panel.getByLabel("نام خانوادگی").count(),0);
    await panel.getByLabel("نام شرکت").fill("شرکت نمونه");
    await panel.getByLabel("شناسه ملی").fill("۱۲۳۴۵۶۷۸۹۰۱");
    for(const n of ["09123456781","09123456782"]){
      await btn(panel,"افزودن تلفن").click();
      await panel.locator('[data-kind="phones"] input[type="tel"]').last().fill(n);
    }
    await panel.getByRole("radio",{name:"تلفن اصلی"}).last().check();
    await btn(panel,"افزودن نشانی").click();
    await panel.getByLabel("نشانی ۱",{exact:true}).fill("تهران");
    await panel.getByLabel("نام رسمی",{exact:true}).fill("آزمون شخص");
    await shot("organization");
    await btn(panel, "ذخیره").click();
    await btn(p, "ویرایش آزمون شخص").click();
    assert.equal(await panel.getByLabel("شناسه ملی").inputValue(),"12345678901");
    assert.equal(await panel.getByLabel("نشانی ۱",{exact:true}).inputValue(),"تهران");
    assert.ok(await panel.getByRole("radio",{name:"تلفن اصلی"}).nth(1).isChecked());
    await panel.getByLabel("نام رسمی",{exact:true}).fill("آزمون تغییر");
    await btn(panel, "ذخیره").click();
    await btn(p, "حذف آزمون تغییر").click();
    await btn(panel, "حذف").click();
    await panel.waitFor({ state: "hidden" });
    assert.equal(
      (await call(p, path + "list", "POST", { search: "آزمون تغییر" })).total,
      0,
    );
    await call(p, path + "update", "PUT", {
      id: shared,
      officialName,
      expectedVersion: 2,
    });
    const assign = (scopes) =>
      call(
        p,
        roles + "/" + role.id,
        "PUT",
        {
          name: "ناظر",
          scopes: [
            "plugin.users.read",
            "plugin.customer.customer-getpaged",
            ...scopes,
          ],
        },
        204,
      );
    await assign(["plugin.party.list"]);
    await open(staff);
    await staff
      .getByText(officialName, { exact: true })
      .first()
      .waitFor({ timeout: 5000 });
    for (const name of [
      "افزودن شخص",
      "بازبینی تعارض‌ها",
      "ویرایش " + officialName,
      "حذف " + officialName,
    ])
      assert.equal(await btn(staff, name).count(), 0);
    await call(
      staff,
      review + "users/reconcile",
      "POST",
      { compare: true },
      403,
    );
    await call(
      staff,
      path + "update",
      "PUT",
      { id: shared, officialName: "ممنوع", expectedVersion: 3 },
      403,
    );
    await assign([]);
    await call(staff, path + "list", "POST", {}, 403);
    console.log("Party management passed", shop);
  } catch (e) {
    console.log((await p.locator("body").innerText()).slice(-650));
    await shot("failure");
    throw e;
  }
};
