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

    const zip = require("node:child_process").execFileSync(
      "zip",
      ["-q", "-", "theme.json", "layout.liquid", "style.css"],
      { cwd: "packaging/themes/anar" },
    );
    await p.goto("/admin#themes");
    await l(".home-editor summary").click();
    const products = l(".section-row").filter({ hasText: "کالاها" });
    await products.locator("input").first().fill("منتخب کاروانک");
    await products.getByText("بالاتر", { exact: true }).click();
    await click("انتشار چیدمان");
    await l(".home-editor [role=status]")
      .filter({ hasText: "منتشر شد" })
      .waitFor();
    await l(".home-editor summary").click();
    await l("#themes input[type=file]").setInputFiles({
      name: "anar.zip",
      mimeType: "application/zip",
      buffer: zip,
    });
    await click("نصب قالب");
    await l("#themes .theme-version").filter({ hasText: "انار" }).waitFor();
    if(process.env.ADMIN_ONLY==="1"){
      const theme=l("#themes .theme-version").filter({hasText:"انار"})
      const current=l("#themes .theme-version").filter({has:l("small")}).locator("strong")
      const previous=await current.innerText()
      await click("فعال‌سازی")
      await theme.getByText("فعال",{exact:true}).waitFor()
      await click("بازگشت به این نسخه")
      await theme.getByText("فعال",{exact:true}).waitFor({state:"detached"})
      assert.equal(await current.innerText(),previous)
      console.log("PASS theme install, home layout, activate and rollback")
      return
    }
    const preview = p.waitForEvent("popup");
    await l("#themes a").last().click();
    const tab = await preview;
    await tab.locator(".anar-welcome").waitFor({ timeout: 4000 });
    assert.equal(
      await tab
        .locator(".anar-welcome")
        .evaluate((el) => getComputedStyle(el).backgroundColor),
      "rgb(120, 22, 55)",
    );
    const publicPage = await browser.newPage();
    const url = "http://" + address + "/";
    assert.equal((await publicPage.request.get(tab.url())).status(), 401);
    await publicPage.goto(url);
    await publicPage
      .getByText("منتخب کاروانک", { exact: true })
      .waitFor({ timeout: 3000 });
    assert.equal(await publicPage.locator(".anar").count(), 0);
    await click("فعال‌سازی");
    await l("#themes .theme-version").first().locator("button").waitFor();
    await publicPage.reload();
    await publicPage.locator(".anar").waitFor({ timeout: 3000 });
    await publicPage.locator("article h2 a").first().click();
    await publicPage
      .locator(".anar[data-page=product]")
      .waitFor({ timeout: 3000 });
    for (const dir of ["rtl", "ltr"]) {
      await p.evaluate((dir) => (document.documentElement.dir = dir), dir);
      await p.setViewportSize({ width: 360, height: 800 });
      assert(
        await l("#themes").evaluate(
          (el) => el.scrollWidth <= el.clientWidth + 1,
        ),
      );
      if (process.env.LAB_SHOTS)
        await l("#themes").screenshot({ path: "bin/themes-" + dir + ".png" });
    }
    await click("بازگشت به این نسخه");
    await l("#themes .theme-version").first().locator("small").waitFor();
    await publicPage.goto(url);
    await publicPage
      .getByText("منتخب کاروانک", { exact: true })
      .waitFor({ timeout: 3000 });
    assert.equal(await publicPage.locator(".anar").count(), 0);
    assert.deepEqual(errors, []);
    console.log(
      "PASS install, owner preview, active CSS, product, rollback and mobile widths",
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
