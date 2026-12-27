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
  const start = (disabled = "") =>
    spawn("./bin/qa63", ["-data", dir, "-addr", address], {
      env: {
        CARVANAK_DISABLED_MODULES: disabled,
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
    p.on("response", (r) => {
      if (r.status() >= 400)
        console.error(r.status(), new URL(r.url()).pathname);
    });
    await l(".op").first().waitFor({state:"attached"});
    await l("#overview .metrics article").first().waitFor();
    assert.equal(await l("#overview .metrics article").count(), 4);
    for (const width of [390, 1440]) {
      await p.setViewportSize({ width, height: 900 });
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
      const theme = l("body > header button[aria-pressed]");
      const surface = () => l(".metrics article").first().evaluate(x => getComputedStyle(x).backgroundColor);
      const light = await surface();
      await theme.click();
      assert.notEqual(await surface(), light);
      await theme.click();
      assert.equal(await surface(), light);
      const search=l("#workspace-search")
      await search.fill("هیچ‌بخشی‌نیست")
      await l(".search-empty").waitFor()
      await search.press("Escape")
      await search.fill("تيكت")
      await search.press("Enter")
      await l("#support[open] .advanced").waitFor()
      assert.equal(await search.inputValue(),"")
      assert.equal(await l(".workbar a[hidden]").count(),0)
      if(width===390)await l(".nav-toggle").click()
      assert(await l(".workbar .sign-out").isVisible())
      if(width===390)await p.keyboard.press("Escape")
      await l("#support summary").first().click()
      await l("#overview").waitFor()
    }
    await p.goto("/admin#library")
    const library=l("#library")
    const folders=library.locator(".folder-strip")
    const manage=async(name,path)=>{
      await library.getByRole("button",{name,exact:true}).click()
      const form=l("dialog[open] .staff-card-form")
      if(path)await form.locator("input").fill(path)
      await form.locator("button").last().click()
      await form.waitFor({state:"hidden"})
    }
    await manage("پوشهٔ جدید","آزمون")
    await folders.getByText("آزمون",{exact:true}).waitFor()
    await manage("تغییر مسیر پوشه","عکس")
    await folders.getByText("عکس",{exact:true}).waitFor()
    await manage("حذف پوشهٔ خالی")
    await folders.getByText("عکس",{exact:true}).waitFor({state:"hidden"})
    await p.goto("/admin#team")
    await l(".profile-button").click()
    const portrait=l(".portrait-editor")
    await portrait.locator("input").setInputFiles("web/preview/assets/0.webp")
    await portrait.locator("img").waitFor()
    await l(".staff-card .staff-card-form>button").click()
    await l(".profile-button img").waitFor()
    await p.reload()
    await l(".profile-button img").evaluate(img=>img.decode())
    await l(".profile-button").click()
    await portrait.locator("button").last().click()
    await l(".staff-card .staff-card-form>button").click()
    await l(".profile-button img").waitFor({state:"detached"})
    console.log("PASS portrait save, reload, remove")
    const sections = await l(".op").evaluateAll((els) => els.map((x) => x.id));
    assert.equal(sections.length, 14);
    for (const id of sections) {
      const box = l("#" + id);
      await p.goto("/admin#"+id);
      await box.locator(".advanced").click();await box.locator("form select").first().waitFor({state:"attached"});
      await box
        .locator("form button:disabled")
        .first()
        .waitFor({ state: "detached" });
      assert.equal(await box.locator("[role=alert]").count(), 0, id);
      const action = box.locator("form select").first();
      const options = await action
        .locator("option")
        .evaluateAll((os) => os.map((o) => o.value));
      for (const value of options) await pickChoice(action,value);
      assert.deepEqual(errors, []);
      console.log("PASS", id, options.length);
      await box.locator("summary").first().click();
    }
    const create=async(area,action,fields)=>{
      const box=l("#"+area)
      await p.goto("/admin#"+area)
      const f=box.locator("form").first()
      if(area==="inventory"){
        await box.getByRole("button",{name:"ایجاد واحد",exact:true}).click()
        await box.locator("dialog[open] [name=title]").waitFor()
      }else{
        await box.locator(".advanced").click()
        await pickChoice(f.locator("select").first(),action)
      }
      for(const [key,val] of Object.entries(fields))await f.locator('[name="'+key+'"]').fill(val)
      const pending=p.waitForResponse(r=>r.request().method()==="POST"&&new URL(r.url()).pathname.endsWith(action.slice(5)))
      await f.locator("button").last().click()
      await l(".confirm-submit").click()
      const res=await pending
      assert.ok(res.ok(),area+" "+res.status()+" "+(await res.text()).slice(0,250))
      await box.locator("[role=status]").first().waitFor()
      await box.locator("summary").first().click()
    }
    for(const [index,anchor] of ["locations","provinces","cities"].entries()){
      await p.goto("/admin#"+anchor)
      const area=l("#"+anchor),form=area.locator("dialog[open] form")
      await area.getByRole("button",{name:"افزودن",exact:true}).click()
      for(const suffix of ["اول","دوم"]){
        if(suffix==="دوم")await area.getByRole("button",{name:"ویرایش",exact:true}).first().click()
        const label=["کشور","استان","شهر"][index]+" "+suffix
        await form.locator("[name=name]").fill(label)
        if(index&&suffix==="اول"){
          await form.getByRole("combobox").click()
          await form.getByRole("option").first().click()
        }
        await form.locator("button[type=submit]").click()
        await area.locator(".dt").getByText(label,{exact:true}).first().waitFor()
      }
      console.log("PASS create/edit",anchor)
    }
    async function place(kind,data){
      const res=await p.request.post("/v1/api/"+kind,{headers:{"X-Carvanak":"1"},data})
      assert.ok(res.ok(),kind)
      return (await res.json()).id
    }
    const countryId=await place("Country",{name:"ایران"})
    const provinceId=await place("Province",{name:"فارس",countryId})
    await place("City",{name:"شیراز",countryId,provinceId})
    await create("customers","post /v1/api/RealCustomer",{firstName:"بهار",lastName:"مهر",phoneNumber:"09120000000"})
    await l("#overview").waitFor()
    await p.goto("/admin#customers")
    await l("#customers .dt button[aria-label=جزئیات]").first().click()
    const contacts=l("#customers .contacts")
    await contacts.getByRole("button",{name:/تلفن/}).click()
    await contacts.getByRole("button",{name:"افزودن",exact:true}).click()
    await contacts.locator("dialog [name=number]").fill("02112345678")
    await contacts.locator("dialog button[type=submit]").click()
    await contacts.locator(".dt").getByText("02112345678",{exact:true}).first().waitFor()
    await contacts.getByRole("button",{name:/نشانی/}).click()
    await contacts.getByRole("button",{name:"افزودن",exact:true}).click()
    await contacts.locator("textarea[name=address]").waitFor()
    await contacts.locator("[name=title]").fill("خانه")
    await contacts.locator("textarea[name=address]").fill("خیابان باغ")
    await contacts.getByRole("combobox").click()
    await contacts.getByRole("option",{name:/شیراز/}).click()
    await contacts.locator("button[type=submit]").click()
    await contacts.locator(".dt").getByText("خیابان باغ",{exact:true}).first().waitFor()
    await contacts.getByRole("button",{name:"ویرایش",exact:true}).first().click()
    assert.equal(await contacts.locator("[name=title]").inputValue(),"خانه")
    await contacts.locator("textarea[name=address]").fill("خیابان سرو")
    await contacts.locator("button[type=submit]").click()
    await contacts.locator(".dt").getByText("خیابان سرو",{exact:true}).first().waitFor()
    await contacts.getByRole("button",{name:"حذف",exact:true}).first().click()
    await l(".confirm-action .confirm-buttons button").first().click()
    await contacts.getByRole("button",{name:"ویرایش",exact:true}).first().click()
    await contacts.locator("button[type=submit]").click()
    await contacts.locator(".dt").getByText("خیابان سرو",{exact:true}).first().waitFor()
    await create("referrals","post /referrer-types/create",{key:"Partner",name:"همکار",commissionPercent:"10"})
    await create("inventory","post /v1/api/Unit",{title:"بسته"})
    const link=l("#connections")
    await p.goto("/admin#connections")
    await link.locator(".advanced").click();await pickChoice(link.locator("form select").first(),"post /integration/keys")
    await link.locator("[name=name]").fill("Test connector")
    await link.locator('input[type=checkbox]').first().check()
    await link.locator("form button").last().click()
    await l(".confirm-submit").click()
    await link.getByText(/این کلید یک بار/).waitFor()
    await link.locator("summary").click()
    await p.setViewportSize({ width: 375, height: 820 });
    await p.goto("/admin#coupons");
    await l("#coupons .advanced").click();const form = l("#coupons form");
    await pickChoice(form.locator("select").first(),"post /v1/api/Coupons");
    await form.locator("[name=code]").fill("SAVE10");
    await pickChoice(form.locator("[name=kind]"),"percent");
    await form.locator("[name=value]").fill("10");
    await form.locator("button").last().click();
    await l(".confirm-submit").click()
    await l("#coupons .ck-toast[data-tone=success]").waitFor();
    await l("#coupons .op-actions button").first().click();
    await l("#coupons .dt").waitFor();
    const switches=l("#coupons .dt-views button")
    assert.equal(await switches.count(),2)
    for(const choice of await switches.all()){
      await choice.click()
      assert.equal(await choice.getAttribute("aria-pressed"),"true")
      await p.waitForFunction(()=>[...document.querySelectorAll("#coupons .dt-views svg")].every(x=>x.getBBox().width>0 && x.getBoundingClientRect().width>10))
    }
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.goto("/admin#team");
    await click("نقش جدید");
    await l("[name=roleName]").fill("مشاهده تخفیف");
    await l('[value="discount.read"]').check();
    await l('[value="catalog.read"]').check()
    await click("ذخیره نقش");
    await click("همکار جدید");
    await l("[name=staffEmail]").fill("staff@example.org");
    await l("[name=staffPassword]").fill("staff-demo-1234567");
    await pickChoice(l("#team [name=roleId]"),{ index: 1 });
    await click("ذخیره همکار");
    await click("ویرایش همکار");
    const staff = await browser.newPage({ baseURL: "http://" + address });
    staff.setDefaultTimeout(4000);
    await staff.goto("/admin");
    await staff.locator("[name=Email]").fill("staff@example.org");
    await staff.locator("[name=Password]").fill("staff-demo-1234567");
    await staff.getByRole("button", { name: "ورود", exact: true }).click();
    await staff.locator("#coupons").waitFor({state:"attached"});
    assert.equal(await staff.locator("#team").count(), 0);
    await staff.goto("/admin#products")
    await staff.locator("#products .advanced").click();await staff.locator("#products form select").first().waitFor({state:"attached"})
    assert.equal(await staff.locator("#products option[value^='post ']").count(),0)
    assert.equal(await staff.locator("[name=price0]").count(),0)
    assert.equal(await staff.locator("#products [role=alert]").count(),0)
    assert.equal((await staff.request.get("/v1/api/Coupons")).status(), 200);
    assert.equal(
      (
        await staff.request.post("/v1/api/Coupons", {
          headers: { "X-Carvanak": "1" },
          data: { code: "NO", kind: "percent", value: 10 },
        })
      ).status(),
      403,
    );
    assert.notEqual((await staff.request.get("/admin/api/team")).status(), 200);
    await l("#team form [type=checkbox]").uncheck();
    await click("ذخیره همکار");
    await click("ویرایش همکار");
    assert.equal((await staff.request.get("/v1/api/Coupons")).status(), 401);
    assert.deepEqual(errors, []);
    console.log("PASS owner role and restrictions");
  } finally {
    await browser?.close();
    app.kill("SIGTERM");
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
