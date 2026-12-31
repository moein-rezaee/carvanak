const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CARVANAK_TEST_CHROME});
  try {
    const p=await browser.newPage({viewport:{width:1440,height:1200}});
    const errors=[];
    p.on("pageerror",error=>errors.push(error.message));
    p.setDefaultTimeout(4000);
    for(const dark of [false,true]){
      await p.goto(pathToFileURL(__dirname+"/../preview/controls.html").href+"#contacts");
      await p.reload();
      const form=p.locator(".contact-demo");
      await form.waitFor();
      if(await p.evaluate(()=>document.body.classList.contains("dark"))!==dark)
        await p.locator("header button:visible:not(.frame-toggle)").first().click();
      await p.waitForFunction(d=>document.body.classList.contains("dark")===d,dark);
      const phones=form.locator('[data-kind="phones"]'),addresses=form.locator('[data-kind="addresses"]');
      const valid=()=>form.evaluate(el=>el.checkValidity());
      const primary=async (group,index)=>{
        const radios=group.getByRole("radio");
        assert.deepEqual(await radios.evaluateAll(list=>list.map(el=>el.checked)),Array.from({length:await radios.count()},(_,i)=>i===index));
      };
      await primary(phones,0);await primary(addresses,0);
      assert.ok(await valid());
      await form.screenshot({animations:"disabled",path:__dirname+"/../../bin/contact-"+dark+".png"});
      await phones.getByRole("radio").last().check();
      await primary(phones,1);
      const last=phones.locator('input[type="tel"]').last();
      await last.fill("۰۲۱۱۲۳۴۵۶۷۸");assert.equal(await valid(),false);
      await last.fill("+۹۸۲۱۲۲۲۲۲۲۲۲");assert.ok(await valid());
      await phones.getByRole("button",{name:/حذف/}).last().click();
      await primary(phones,0);
      await phones.getByRole("button",{name:/حذف/}).click();
      assert.equal(await phones.getByRole("radio").count(),0);
      await phones.getByText("افزودن تلفن").click();
      await primary(phones,0);
      assert.equal(await valid(),false);
      await phones.locator('input[type="tel"]').fill("٠٢١١٢٣٤٥٦٧٨");
      await addresses.getByText("افزودن نشانی").click();
      const row=addresses.locator(".contact-item").last();
      await row.getByRole("textbox").first().fill("   ");assert.equal(await valid(),false);
      await row.getByRole("textbox").first().fill("شیراز، خیابان بهار");
      await row.getByRole("textbox").last().fill("۱۲۳");assert.equal(await valid(),false);
      await row.getByRole("textbox").last().fill("۱۲۳۴۵۶۷۸۹۰");assert.ok(await valid());
      await row.getByRole("radio").check();await primary(addresses,1);
      await row.getByRole("button").click();await primary(addresses,0);await primary(phones,0);
      await form.getByText("فقط مشاهده").click();
      assert.equal(await form.getByRole("button").count(),0);
      assert.ok(await phones.getByRole("radio").isDisabled());
      assert.ok(!await last.isEditable());
      for(const width of [768,390]){
        await p.setViewportSize({width,height:900});
        assert.ok(await form.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
      }
      await p.setViewportSize({width:1440,height:1200});
      await p.goto(pathToFileURL(__dirname+"/../preview/controls.html").href+"#party");
      const party=p.locator(".party-demo");
      await party.getByText("افزودن تلفن").click();
      await party.locator('input[type="tel"]').fill("02112345678");
      await party.getByText("مرجع فعال").click();
      assert.equal(await party.locator('input[type="tel"]').inputValue(),"02112345678");
      await primary(party.locator('[data-kind="phones"]'),0);
      assert.deepEqual(errors,[]);
      console.log("contacts passed",dark?"dark":"light");
    }
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
