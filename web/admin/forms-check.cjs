const pickChoice=require("./ui/pick.cjs")
// Run only against an isolated, seeded pilot. Never submit mutations.
const { chromium } = require("playwright-core"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
async function run() {
  const base = new URL(process.argv[2]);
  assert.equal(base.hostname, "127.0.0.1");
  const out = fs.mkdtempSync("bin/forms-");
  console.log(out);
  const browser = await chromium.launch({
    executablePath: process.env.CARVANAK_TEST_CHROME,
  });
  try {
    const p = await browser.newPage({
      baseURL: base.origin,
      storageState: process.argv[3],
    });
    p.setDefaultTimeout(4500);
    const issues = [];
    await p.route("**/*",route=>{if(["GET","HEAD","OPTIONS"].includes(route.request().method()))return route.continue();issues.push("Unexpected write "+route.request().url());return route.abort()})
    p.on("pageerror", (e) => issues.push(e.message));
    async function shot(name, root) {
      await root.first().waitFor();
      await p.evaluate(() => document.fonts.ready);
      for (const width of [1440, 390]) {
        await p.setViewportSize({ width, height: 900 });
        await root
          .first()
          .evaluate((x) => x.scrollIntoView({ block: "start" }));
        await p.waitForTimeout(70);
        const overflow = await p.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        );
        if (overflow > 1) issues.push([name, width, overflow]);
        await p.screenshot({
          path: out + "/" + name + width + ".jpg",
          animations: "disabled",
          quality: 75,
        });
      }
    }
    await p.goto("/admin");
    await p.locator(".metrics").waitFor();
    const ids = await p
      .locator(".workbar a")
      .evaluateAll((as) =>
        as.map((a) => a.hash.slice(1)).filter((x) => !["overview","registry","reference-integration"].includes(x)),
      );
    let count = 0; const attempts=[];
    console.log(ids.join(" "));
    for (const id of ids) {
      await p.goto("/admin#" + id);
      const root = p.locator("#" + id);
      await root.waitFor();
      if (await root.evaluate((x) => x.tagName === "DETAILS" && !x.open))
        await root.locator("summary").first().click();
      if (await root.evaluate((x) => x.classList.contains("op")))
        await root.locator("form select").first().waitFor({state:"attached"});
      await shot(id, root);
      if(await root.locator(".advanced").count())await root.locator(".advanced").click();
      const action = root.locator(".action-form > label select").first();
      if (await action.count()) {
        const choices = await action.locator("option").allTextContents();
        for (let i = 0; i < choices.length; i++) {
          await pickChoice(action,{ index: i });
          await shot(id + "-action-" + i, root.locator(".action-form"));
          const key=await action.inputValue()
          if(!key.startsWith("get ")){
            const submit=root.locator(".action-form .execute")
            let state="disabled"
            if(await submit.isEnabled()){
              await submit.click()
              const confirm=p.locator(".confirm-action .confirm-buttons")
              const invalid=await root.locator(".action-form :invalid").count()
              if(await confirm.isVisible()){
                await confirm.locator("button").first().click()
                await confirm.waitFor({state:"detached"})
                state="cancelled"
              }else if(invalid)state="invalid"
              else {
                await p.locator(".ck-toast:visible,[role=alert]:visible,.confirm-action .confirm-buttons").first().waitFor()
                if(await confirm.isVisible()){
                  await confirm.locator("button").first().click()
                  state="cancelled"
                }else state="validation"
              }
            }
            attempts.push({id,key,state})
          }
          if (id === "coupons" && i === 1) {
            const field = root.locator(".operation-date").first();
            await field.locator(".ck-date button").click();
            await shot("calendar", field.locator("dialog[open]"));
            await field.getByText("امروز", { exact: true }).click();
            await field.locator("input[type=time]").fill("13:45");
            await field.locator("input[type=time]").blur();
            const iso = await field.locator("input[type=hidden]").inputValue();
            assert.equal(new Date(iso).getHours(), 13);
            assert.equal(new Date(iso).getMinutes(), 45);
          }
          count++;
        }
      }
      if (id === "team") {
        await root.locator(".team button").first().click();
        await shot("role-editor", root.locator(".team form"));
      }
    }
    if(process.env.ADMIN_ONLY){
      assert.deepEqual(issues,[])
      fs.writeFileSync(out+"/checks.json",JSON.stringify(attempts,null,2))
      console.log("PASS",attempts.length,"write controls")
      console.log("PASS",count,"admin actions",out)
      return
    }
    for (const [id, path, selector] of [
      ["modules", "/admin#registry", ".module-index .dt"],
      ["about", "/pages/about", ".reading"],
      ["contact", "/pages/contact", ".reading"],
      ["blog", "/blog", ".reading"],
      ["browse", "/?sort=title", ".listing"],
      ["empty", "/?title=noSuchSample18371", ".market"],
      ...[
        "orders",
        "addresses",
        "documents",
        "tickets",
        "inbox",
        "referrals",
        "wallet",
      ].map((x) => [
        x,
        "/checkout#" + x,
        "#tabs [data-tab=" + x + "][aria-pressed=true]",
      ]),
    ]) {
      await p.goto(path);
      await p.locator(selector).first().waitFor();
      await p.waitForFunction(
        () => !document.querySelector("#screen[aria-busy=true]"),
      );
      await shot("page-" + id, p.locator("body"));
      if (id === "blog") {
        const link = await p
          .locator(".reading article a")
          .first()
          .getAttribute("href");
        await p.goto(link);
        await shot("article", p.locator(".reading"));
      }
    }
    await p.goto("/checkout#orders");
    const payments = p.locator(".record-link:has(use[href$='#credit-card'])");
    await payments.first().waitFor();
    const n = await payments.count();
    for (let i = 0; i < n; i++) {
      await payments.nth(i).click();
      await shot("receipt-" + i, p.locator(".receipt-panel"));
      await p.locator("#tabs [data-tab=orders]").click();
      await payments.first().waitFor();
    }
    console.log(count, "actions", n, "payments");
    assert.deepEqual(issues, []);
    console.log("PASS", out);
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
