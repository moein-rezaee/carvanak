const pickChoice=require("./ui/pick.cjs")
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
  const app = spawn("./bin/qa63", ["-data", dir, "-addr", address], {
    env: { PATH: process.env.PATH, HOME: process.env.HOME },
    stdio: "inherit",
  });
  let browser;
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
    if(process.env.ADMIN_ONLY!=="1")await p.goto("/");
    await p.goto("/admin");
    const open = async (key) => {
      await p.goto("/admin#" + key);
      await l("#" + key + " form").waitFor();
      await l("#" + key + " [role=status]")
        .filter({ hasText: "در حال دریافت" })
        .waitFor({ state: "hidden" });
    };
    const save = async (key, title) => {
      const el = l("#" + key);
      await el.locator("[name=editor-title]").fill(title);
      await el.locator("[name=published]").check();
      await el.locator("form button:not([type])").click();
      await el
        .locator("[role=status]")
        .filter({ hasText: "ذخیره شد" })
        .waitFor();
    };
    const editContent=async title=>{
      if(process.env.ADMIN_ONLY!=="1")return
      await l("#content li button").filter({hasText:title}).first().click()
      assert.equal(await l("#content [name=editor-title]").inputValue(),title)
      const update=p.waitForResponse(r=>r.request().method()==="PUT"&&r.url().includes("/content/"))
      await save("content",title+" جدید")
      assert.ok((await update).ok())
      await l("#content li button").filter({hasText:title+" جدید"}).first().waitFor()
      console.log("PASS content edit",title)
    }
    await open("content");
    await l("#content [name=slug]").fill("about");
    await l("#content [name=body]").fill("داستان فروشگاه");
    await save("content", "درباره ما");
    await l("#content li button").first().click();
    await l("#content [name=body]").fill("داستان تازه");
    await l("#content form button:not([type])").click();
    await l("#content [role=status]").filter({ hasText: "ذخیره شد" }).waitFor();
    await l("#content nav").getByText("دستهٔ مقاله", { exact: true }).click();
    await save("content", "گشت‌وگذار");
    await editContent("گشت‌وگذار")
    await l("#content nav").getByText("مقاله", { exact: true }).click();
    await l("#content").getByRole("combobox",{name:"دستهٔ بالادست"}).click();
    await l("#content").getByRole("option",{name:process.env.ADMIN_ONLY==="1"?"گشت‌وگذار جدید":"گشت‌وگذار",exact:true}).click();
    await l("#content [name=slug]").fill("journey");
    await l("#content [name=body]").fill("راهنمای سفر سبک");
    await l("#content .ck-combo input:visible").last().click();
    await l("#content [role=option]:visible").first().click();
    await p.keyboard.press("Escape");
    await l("#content form details > summary").click();
    await l("#content .ck-date button").first().click();
    await l("dialog[open]")
      .getByRole("button", { name: "امروز", exact: true })
      .click();
    await save("content", "سفر یک‌روزه");
    await editContent("سفر یک‌روزه")
    if(process.env.ADMIN_ONLY!=="1"){
    await p.goto("/blog/journey");
    await l(".reading h2").filter({ hasText: "کوله‌پشتی سفر" }).waitFor();
    const data = JSON.parse(
      await l('script[type="application/ld+json"]').textContent(),
    );
    assert.equal(data.headline, "سفر یک‌روزه");
    assert.ok(Number.isFinite(Date.parse(data.datePublished)));
    }
    await p.goto("/admin#library");
    await l(".library-shell input[type=file]").setInputFiles(
      "web/preview/assets/0.webp",
    );
    await l(".library-shell [role=switch]").first().click();
    await click("بارگذاری");
    await l(".library-shell .asset img").waitFor();
    await l(".library-shell .asset").first().click()
    const alt=l("dialog[open]").getByLabel("متن جایگزین")
    await alt.fill("تصویر سفر")
    await click("ذخیرهٔ فایل")
    await l(".library-shell .asset img[alt='تصویر سفر']").waitFor()
    await l(".library-shell summary").click();
    await open("content");
    await l("#content nav").getByText("بنر", { exact: true }).click();
    await l("#content").getByRole("button", { name: "انتخاب تصویر" }).click();
    await l("dialog[open] .asset").first().click();
    await save("content", "پیشنهاد سفر");
    await editContent("پیشنهاد سفر")
    await l("#content >summary").click();
    await open("navigation");
    await pickChoice(l("#navigation [name=destination]"),"page");
    await l("#navigation").getByRole("combobox",{name:"مقصد",exact:true}).click();
    await l("#navigation").getByRole("option",{name:"درباره ما",exact:true}).click();
    await save("navigation", "معرفی");
    await l("#navigation li button").filter({hasText:"معرفی"}).first().click()
    await save("navigation","معرفی فروشگاه")
    await l("#navigation li").filter({hasText:"معرفی فروشگاه"}).first().waitFor()
    await l("#navigation li button").filter({hasText:"معرفی فروشگاه"}).first().click()
    await save("navigation","معرفی")
    if(process.env.ADMIN_ONLY==="1"){console.log("PASS publishing admin");return}
    if(process.env.ADMIN_ONLY!=="1")await p.goto("/");
    await l(".feature img").waitFor();
    await l(".journal a").filter({ hasText: "معرفی" }).click();
    await l(".prose").filter({ hasText: "داستان تازه" }).waitFor();
    for (const width of [360, 1280]) {
      await p.setViewportSize({ width, height: 820 });
      for (const key of ["content", "navigation"]) {
        await open(key);
        await p.evaluate(() => document.fonts.ready);
        assert.ok(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          key + width,
        );
        await l("#" + key).screenshot({ path: "bin/" + key + width + ".png" });
      }
    }
    assert.deepEqual(errors, []);
    console.log(
      "PASS page edits, article schema, topic, linked product, banner, menu, RTL widths",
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
