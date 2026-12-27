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
  const start = (disabled = false) =>
    spawn("./bin/qa63", ["-data", dir, "-addr", address], {
      env: {
        CARVANAK_DISABLE_RATINGS: disabled ? "1" : "0",
        PATH: process.env.PATH,
        HOME: process.env.HOME,
      },
      stdio: "inherit",
    });
  let app = start(),
    browser;
  try {
    browser = await chromium.launch({
      executablePath: process.env.CARVANAK_TEST_CHROME,
    });
    const context = await browser.newContext({
      baseURL: "http://" + address,
      viewport: { width: 1280, height: 910 },
    });
    const p=await context.newPage()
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
    await p.goto("/admin#ratings");await l("#ratings").waitFor();
    await l("#ratings").getByText("موردی در انتظار بررسی نیست.").waitFor();
    await p.goto("/admin#reviews");await l("#reviews").waitFor();
    await l("#reviews").getByText("موردی در انتظار بررسی نیست.").waitFor();
    await l('.workbar details[data-group="Administration"] summary').click();await l('.workbar a[href="#registry"]').click();
    await l(".module-index .dt").waitFor();
    const modules = await l(".module-index .dt strong[data-module-id]").evaluateAll((nodes) =>
      nodes.map((el) => el.dataset.moduleId),
    );
    assert.equal(modules.length, 20);
    await l('#registry a[href="/admin/docs/catalog"]').click();
    await p.frameLocator("#reference iframe").locator("#api-reference").waitFor({state:"attached"});
    await p.goto("/admin/modules");
    for (const id of modules) {
      const spec = JSON.parse(
        fs.readFileSync("internal/web/" + id + ".openapi.json", "utf8"),
      );
      const label = Object.values(Object.values(spec.paths)[0])[0].summary;
      assert.ok(label, id);
      await l('a[href="/admin/docs/' + id + '"]').click();
      await p
        .getByText(label, { exact: true })
        .first()
        .waitFor({ timeout: 8000 });
      await p.goto("/admin/modules");
      await l(".module-index .dt").waitFor();
    }
    await l('a[href="/admin#library"]').click();
    await l("#library[open]").waitFor({ timeout: 3000 });
    await l(".library-shell input[type=file]").setInputFiles(
      "web/preview/assets/0.webp",
    );
    await l(".library-shell [role=switch]").first().click();
    let attempts=0
    await p.route("**/api/v1/media?**",route=>{
      if(route.request().method()==="POST"&&route.request().url().includes("part=append")&&++attempts===1)return route.abort("connectionreset")
      return route.continue()
    })
    await click("بارگذاری");
    await l(".library-shell .asset img").waitFor();
    assert.equal(attempts,2)
    assert.equal(await l(".library-shell .asset").count(),1)
    await p.unroute("**/api/v1/media?**")
    const tab=await p.context().newPage()
    await tab.goto("/admin#library")
    await tab.locator(".library-shell input[type=file]").setInputFiles({name:"resume.txt",mimeType:"text/plain",buffer:Buffer.alloc(1100000,65)})
    await tab.route("**/api/v1/media?**",r=>r.request().url().includes("offset=1048576")?r.abort():r.continue())
    const interrupted=tab.waitForRequest(r=>r.url().includes("offset=1048576"),{timeout:8000})
    await tab.getByRole("button",{name:"بارگذاری",exact:true}).click()
    await interrupted
    await tab.close()
    const nextTab=await p.context().newPage()
    nextTab.setDefaultTimeout(6000)
    await nextTab.goto("/admin#library")
    const firstChunk=nextTab.waitForRequest(r=>r.url().includes("part=append"))
    await nextTab.locator(".resume-media button").first().click()
    assert.equal(new URL((await firstChunk).url()).searchParams.get("offset"),"1048576")
    await nextTab.locator(".asset").filter({hasText:"resume.txt"}).waitFor()
    await nextTab.close()
    console.log("PASS resumed after tab closure at byte 1048576")
    await l(".library-shell").screenshot({ path: "bin/media-admin.png" });
    await p.goto("/admin#products");
    await l(".edit-product").first().click();
    await click("افزودن تصویر کالا");
    await l("dialog[open] .asset").first().click();
    await click("ذخیره تغییرات");
    await l(".edit-product").first().waitFor({ timeout: 3000 });
    await l("#products .dt-photo img").first().waitFor();
    await l("#products .row-action.danger").first().click();
    const removal=p.waitForResponse(r=>r.request().method()==="DELETE");
    await l(".confirm-submit").click();
    assert.ok([400,409,422].includes((await removal).status()));
    await l("#products .dt-photo img").first().waitFor();
    await p.goto("/admin#taxonomy");
    const add = async (name, parent) => {
      await click("افزودن");
      await l("#taxonomy form input").first().fill(name);
      if (name === "سفر") {
        await click("انتخاب تصویر");
        await l("dialog[open] .asset").first().click();
      }
      if (parent)
        await pickChoice(l("#taxonomy form select"),{label:parent});
      if (name === "جنس") {
        await pickChoice(l("#taxonomy form select"),"choice");
        await l("#taxonomy textarea").fill("پارچه\nچرم");
      }
      await click("ذخیره");
      await l("#taxonomy [role=status]").waitFor();
      const entry=l("#taxonomy .dt tbody tr").filter({hasText:name}).first()
      await entry.click()
      const pos=l("#taxonomy form input[type=number]").first()
      await pos.fill("3")
      const changed=p.waitForResponse(r=>r.request().method()==="PUT"&&r.url().includes("/terms/"))
      await click("ذخیره")
      assert.ok((await changed).ok())
      await l("#taxonomy form").waitFor({state:"detached"})
      await entry.click()
      assert.equal(await pos.inputValue(),"3")
      await l("#taxonomy .return-list").click()
      console.log("PASS edit term",name)
    };
    await add("سفر");
    await add("کوله", "سفر");
    await pickChoice(l("#taxonomy .resource-list"),"brand");
    await add("پارس");
    await pickChoice(l("#taxonomy .resource-list"),"attribute");
    await add("جنس");
    await pickChoice(l("#taxonomy .resource-list"),"group");
    await l(".tax-entry").first().click();
    const form = l(".tax-grid>form");
    await pickChoice(form.locator("select").first(),{ label: "پارس" });
    await form.locator("[type=checkbox]").first().check();
    await form.locator("[type=checkbox]").last().check();
    await pickChoice(form.locator("select").nth(1),{ label: "سفر / کوله" });
    await pickChoice(form.locator("select").last(),{ label: "پارچه" });
    await click("ذخیره برای همهٔ تنوع‌ها");
    await l("#taxonomy [role=status]").waitFor();
    await p.evaluate(() => document.fonts.ready);
    await l("#taxonomy").screenshot({
      path: "bin/taxonomy-admin.png",
    });
    await p.setViewportSize({ width: 360, height: 800 });
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.goto("/admin#library");
    await l(".library-shell .asset").first().waitFor();
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.locator("html").evaluate((el) => (el.dir = "ltr"));
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    if(process.env.ADMIN_ONLY==="1"){console.log("PASS taxonomy admin");return}
    if(process.env.ADMIN_ONLY!=="1")await p.goto("/");
    await l('img[src*="/media/library/"]').first().waitFor({ timeout: 3000 });
    if (!(await l(".facets").evaluate(x=>x.open))) await l(".facets summary").click();
    await pickChoice(l("[name=categoryId]"),{ label: "سفر" });
    await pickChoice(l("[name=brandId]"),{ label: "پارس" });
    await pickChoice(l('.facets select[name^="attr."]'),{ label: "پارچه" });
    await click("اعمال فیلتر");
    await l("article h2 a").click();
    await l(".specs").waitFor();
    assert.match(await l(".specs").innerText(), /پارچه/);
    await click("افزودن به مقایسه");
    assert.match(await l("#feedback table").innerText(), /پارچه/);
    await p.setViewportSize({ width: 375, height: 820 });
    for (const dir of ["rtl", "ltr"]) {
      await p.evaluate((dir) => (document.documentElement.dir = dir), dir);
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    }
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    const productURL = p.url();
    for (const disabled of [true, false]) {
      const done = new Promise((resolve) => app.once("exit", resolve));
      app.kill("SIGTERM");
      await done;
      app = start(disabled);
      for (let i = 0; i < 100; i++) {
        if (
          (await fetch("http://" + address + "/healthz").catch(() => null))?.ok
        )
          break;
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      await p.goto("/admin/modules");
      await l(".module-index .dt").waitFor();
      assert.equal(await l("#ratings").count(), disabled ? 0 : 1);
      for (const path of [
        "/admin/docs/ratings",
        "/admin/docs/ratings/openapi.json",
        "/checkout/api/ratings/seller/store",
      ]) {
        assert.equal(
          (await p.request.get(path)).status(),
          disabled ? 404 : 200,
          path,
        );
      }
      await p.goto("/admin");
      await l("#reviews").waitFor({state:"attached"});
      assert.equal(await l("#ratings").count(), disabled ? 0 : 1);
      await p.goto(productURL);
      await l("#feedback h2").waitFor();
      if (!disabled) await l('[data-rating="seller"]').waitFor();
      assert.equal(await l(".rating-panel").count(), disabled ? 0 : 2);
    }
    assert.deepEqual(errors, []);
    console.log(
      "PASS isolated setup, product, tree, brand, attribute, primary, filters and SKU",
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
