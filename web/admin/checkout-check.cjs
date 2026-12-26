const { chromium } = require("playwright-core"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.CARVANAK_TEST_CHROME,
  });
  const p = await browser.newPage({
    baseURL: process.argv[2],
    viewport: { width: 375, height: 820 },
  });
  p.setDefaultTimeout(3000);
  const l = (s) => p.locator(s),
    click = (name) => p.getByRole("button", { name, exact: true }).click(),
    fill = (name, v) => l("[name=" + name + "]").fill(v);
  p.on("pageerror", (e) => console.error(e.message));
  p.on("response", async (r) => {
    if (r.status() >= 400)
      console.error(
        r.status(),
        new URL(r.url()).pathname,
        (await r.text().catch(() => "")).slice(0, 250),
      );
  });
  try {
    await p.goto("/");
    await l("article h2 a").first().click();
    await click("افزودن به سبد خرید");
    await l(".continue").click();
    await fill("phone", "09120000000");
    await click("دریافت کد");
    await l("[name=code]").waitFor();
    await fill("code", fs.readFileSync(process.argv[3], "utf8"));
    await click("تأیید و ورود");

    await fill("firstName", "سارا");
    await fill("lastName", "آزمایشی");
    await click("ثبت و ادامه");
    await click("اعلان‌ها");
    await click("خواندم");
    await click("پروفایل");
    await fill("firstName", "سارا");
    await click("ذخیرهٔ تغییرات");
    await p.getByText("تغییرات ذخیره شد.").waitFor();
    await click("اسناد مالی");
    await click("پیش‌فاکتورها");
    await p.getByText("سندی ثبت نشده است.").waitFor();
    await click("دعوت دوستان");
    await p.getByText("طرح فعالی وجود ندارد.").waitFor();
    await click("کیف پول");
    await fill("amount", "۱۲۰۰۰");
    await click("بررسی مبلغ");
    await p.getByText("تأیید و انتقال به بانک").waitFor();
    await click("سبد خرید");
    await click("افزودن نشانی");
    await fill("title", "خانه");
    await l("[name=provinceId]").selectOption({ label: "فارس" });
    await l("[name=cityId]").selectOption({ label: "شیراز" });
    await fill("address", "خیابان بهار");
    await fill("postalCode", "۷۱۳۴۵۶۷۸۹۰");
    await l("#screen details summary").click();
    await fill("latitude", "29.61");
    await fill("longitude", "52.53");
    await click("ذخیرهٔ نشانی");
    await click("بازگشت به سبد");
    await l(".grid").waitFor();
    await click("نشانی‌ها");
    await click("ویرایش");
    assert.equal(await l("[name=latitude]").inputValue(), "29.61");
    assert.equal(await l("[name=longitude]").inputValue(), "52.53");
    await fill("address", "خیابان بهار پلاک ۵");
    await click("ذخیرهٔ نشانی");
    await p.getByText(/پلاک ۵/).waitFor();
    await click("افزودن نشانی");
    await fill("title", "شرکت");
    await l("[name=provinceId]").selectOption({ label: "فارس" });
    await l("[name=cityId]").selectOption({ label: "شیراز" });
    await fill("address", "بلوار ارم");
    await click("ذخیرهٔ نشانی");
    await p.getByText("شرکت", { exact: true }).waitFor();
    await click("انتخاب به‌عنوان اصلی");
    await p.getByText("شرکت · اصلی").waitFor();
    await p.reload();
    await p.getByText("شرکت · اصلی").waitFor();
    await click("سبد خرید");
    await l("[name=addressId]").waitFor();
    await p.goBack();
    await p.getByText("شرکت · اصلی").waitFor();
    await p.goForward();
    await l("[name=addressId]").waitFor();
    assert.match(
      await l("[name=addressId] option:checked").innerText(),
      /شرکت/,
    );
    await click("نشانی‌ها");
    await p.getByText("شرکت · اصلی").waitFor();
    assert.equal(
      await l(".line strong").filter({ hasText: "اصلی" }).count(),
      1,
    );
    p.once("dialog", (d) => d.accept());
    await l(".line").filter({ hasText: "شرکت" }).getByText("حذف").click();
    await p.getByText("خانه · اصلی").waitFor();
    await click("سبد خرید");
    await click("+");
    await p.getByText("2", { exact: true }).waitFor();
    await p.reload();
    await l(".grid").waitFor();
    for (const width of [375, 1280]) {
      await p.setViewportSize({ width, height: 820 });
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      if (process.env.LAB_SHOTS)
        await p.screenshot({
          path: "../../bin/checkout" + width + ".png",
          fullPage: true,
        });
    }
    await click("ثبت سفارش");
    await p.getByText("سفارش ثبت شد").waitFor();
    await click("پشتیبانی سفارش");
    await l("[name=subject]").fill("زمان تحویل");
    await l("[name=message]").fill("کی می‌رسد؟");
    await click("ثبت تیکت");
    await l("[name=text]").fill("پیوست را ببینید");
    await l("[name=file]").setInputFiles({
      name: "check.txt",
      mimeType: "text/plain",
      buffer: Buffer.from("sample"),
    });
    await click("ارسال پاسخ");
    const attachment = await l(".thread a").getAttribute("href");
    assert.equal(await (await p.request.get(attachment)).text(), "sample");
    await click("مشکل حل شد");
    await click("بازگشایی");
    await l("[name=text]").waitFor();
    p.once("dialog", (d) => d.accept());
    await click("بستن تیکت");
    await l("[name=text]").waitFor({ state: "detached" });
    await click("همهٔ تیکت‌ها");
    await l("[name=status]").selectOption("Closed");
    await click("جست‌وجو");
    await l(".ticket-row").first().click();
    await click("بازگشایی");
    await l("[name=text]").waitFor();
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await click("سفارش مرتبط");
    await click("مشاهدهٔ سفارش‌ها");
    await l("#screen button").first().waitFor();
    await p.goto("/");
    await l("article h2 a").first().click();
    await click("افزودن به مقایسه");
    await l("#feedback table").waitFor();
    await click("افزودن به علاقه‌مندی‌ها");
    await p.getByText("حذف از علاقه‌مندی‌ها").waitFor();
    const score = l('[data-rating="product"]');
    await score.locator("select").selectOption("4");
    await score.getByText("ثبت امتیاز").click();
    await score.getByText("در انتظار تأیید امتیاز").waitFor();
    await l("#feedback textarea").fill("کوله برای سفر");
    await click("ارسال دیدگاه");
    await p.getByText("در انتظار تأیید", { exact: true }).waitFor();
    await p.reload();
    await l("#feedback table").waitFor();
    await click("حذف از مقایسه");
    await click("حذف دیدگاه");
    await score.getByText("در انتظار تأیید امتیاز").waitFor();
    await score.getByText("حذف امتیاز").click();
    await score.getByText("حذف امتیاز").waitFor({ state: "detached" });
    await p.getByText("ارسال دیدگاه").waitFor();
    await p.goto("/checkout");
    await click("علاقه‌مندی‌ها");
    await l("#tabs [data-tab=wishlist][aria-pressed=true]").waitFor();
    await l("#screen a").first().click();
    await click("افزودن به سبد خرید");
    await l(".grid").waitFor();
    await l("[name=deliveryMethod]").selectOption("2");
    assert.equal(await l("[name=paymentMethod]").inputValue(), "1");
    await p.route("https://bank.example/**", (route) =>
      route.fulfill({
        status: 200,
        contentType: "text/plain",
        body: "sandbox",
      }),
    );
    await click("پرداخت آنلاین");
    await p.waitForURL("https://bank.example/pay/*");
    const id = new URL(p.url()).pathname.split("/").pop();
    await p.goto(
      process.argv[2] + "/checkout?paymentId=" + id + "&status=succeeded",
    );
    await p.getByText("وضعیت پرداخت نامشخص است").waitFor();
    await l(".receipt-panel[data-state=waiting]").waitFor();
    const callback = await p.request.post("/v1/api/Payment/Callback/Sep", {
      form: { ResNum: id, State: "OK", RefNum: "synthetic" },
      maxRedirects: 0,
    });
    assert.equal(callback.status(), 303);
    const result = new URL(callback.headers().location);
    await p.goto(process.argv[2] + result.pathname + result.search);
    await p.getByText("پرداخت موفق").waitFor();
    await l(".receipt-panel[data-state=success]").waitFor();
    await p.route("**/checkout", async (route) => {
      const response = await route.fetch();
      await route.fulfill({
        response,
        body: (await response.text()).replace(
          'lang="fa" dir="rtl"',
          'lang="en" dir="ltr"',
        ),
      });
    });
    await p.goto("/checkout");
    await click("پشتیبانی");
    await click("New ticket");
    await fill("subject", "General inquiry");
    await fill("message", "Hello");
    await click("Submit ticket");
    await p.getByText("Hello", { exact: true }).waitFor();
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await click("خروج");
    await p.waitForURL(process.argv[2] + "/");
    assert.equal(
      (await p.request.get("/checkout/api/Me/Orders")).status(),
      401,
    );
    console.log(
      "PASS customer login, merge, profile, edit, delete, quantity, pickup, tickets, private attachment, RTL and LTR, signed-in add, bank redirect, verified receipt, logout",
    );
  } catch (e) {
    console.error((await l("body").innerText()).slice(0, 450));
    throw e;
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
