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
    spawn(process.env.ADMIN_TEST_SMS==="1"?"./bin/qa614-sms":"./bin/qa63", ["-data", dir, "-addr", address], {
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
    require("./ui/evidence.cjs")(p)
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
    await contacts.locator(".dt tbody tr").filter({hasText:"02112345678"}).getByRole("button",{name:"ویرایش",exact:true}).click()
    assert.equal(await contacts.locator("dialog [name=number]").inputValue(),"02112345678")
    await contacts.locator("dialog [name=number]").fill("02112345679")
    await contacts.locator("dialog button[type=submit]").click()
    await contacts.locator(".dt").getByText("02112345679",{exact:true}).waitFor()
    console.log("PASS create/edit phone")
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
    const getPage=async kind=>(await (await p.request.get("/v1/api/"+kind+"/Paged?pageNumber=1&pageSize=20")).json()).items
    const buyer=(await getPage("Customer"))[0]
    const seeded=await p.request.post("/api/v1/products",{headers:{"X-Carvanak":"1"},data:{Name:"دستبند نقره",Items:[{Color:"آبی",Size:"M",Price:120000,Stock:4}]}})
    assert.ok(seeded.ok())
    const product=(await getPage("Item"))[0]
    const currency=(await getPage("Currency"))[0]||await (await p.request.post("/v1/api/Currency",{headers:{"X-Carvanak":"1"},data:{title:"ریال",isMain:true,precisionCount:0}})).json()
    assert.ok(currency.id,JSON.stringify(currency))
    const documentData={customerId:buyer.id,currencyId:currency.id,saleTypeId:"sale",price:240000,discount:10000,netPrice:230000,items:[{itemId:product.id,quantity:2,fee:120000,price:240000,discount:10000,netPrice:230000}]}
    await place("Invoice",documentData)
    await p.goto("/admin#invoices")
    await l("#invoices .dt tbody tr").first().click()
    const paper=l("#invoices .commerce-doc")
    await paper.getByText(/بهار/).first().waitFor()
    await paper.getByText(/دستبند/).first().waitFor()
    assert.ok((await paper.innerText()).includes("۲۳۰٬۰۰۰"))
    for(const width of [390,1440]){
      await p.setViewportSize({width,height:900})
      assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
      await p.screenshot({path:dir+"/invoice"+width+".png"})
    }
    await p.emulateMedia({media:"print"})
    assert.ok(await paper.locator("tbody tr").first().isVisible())
    assert.equal(await paper.locator("button").isVisible(),false)
    assert.ok((await p.pdf({format:"A4",path:dir+"/invoice.pdf"})).length>5000)
    await p.emulateMedia({media:"screen"})
    console.log("PASS invoice creation, buyer, row, RTL, print",dir)
    const receiptButton=l('#invoices [data-action="post /v1/api/Receipt/BasedOnInvoice"]')
    await receiptButton.click()
    const paymentForm=l("#invoices .action-form:visible")
    assert.equal(await paymentForm.locator("[name=amount]").inputValue(),"230000")
    await paymentForm.locator("[name=number]").fill("R-614")
    await paymentForm.locator("[name=bankAccountId]").fill("QA-01")
    await paymentForm.locator("[name=amount]").fill("225000")
    assert.ok(await paymentForm.locator(".execute").isDisabled())
    await paymentForm.locator("[name=discount]").fill("5000")
    const settled=p.waitForResponse(r=>r.url().endsWith("/Receipt/BasedOnInvoice"))
    await paymentForm.locator(".execute").click()
    await l(".confirm-submit").click()
    assert.equal((await settled).status(),201)
    await paper.getByText("پرداخت شده",{exact:true}).waitFor()
    assert.equal(await receiptButton.count(),0)
    console.log("PASS receipt balances and settles invoice")
    await l("#invoices .return-list").click()
    await l("#invoices").getByRole("button",{name:"ثبت رسید مستقل",exact:true}).click()
    await paymentForm.locator("[name=phoneNumber]").fill("09120000000")
    await paymentForm.locator("[name=number]").fill("R-615")
    await paymentForm.locator("[name=bankAccountId]").fill("QA-01")
    await paymentForm.locator("[name=amount]").fill("15000")
    const standalone=p.waitForResponse(r=>r.url().endsWith("/api/Receipt")&&r.request().method()==="POST")
    await paymentForm.locator(".execute").click()
    await l(".confirm-submit").click()
    assert.equal((await standalone).status(),201)
    await l("#invoices .dt tbody tr").first().waitFor()
    console.log("PASS standalone receipt")
    await create("referrals","post /referrer-types/create",{key:"Partner",name:"همکار",commissionPercent:"10"})
    await create("inventory","post /v1/api/Unit",{title:"بسته"})
    await p.goto("/admin#overview")
    await l("#overview").waitFor()
    for(const [kind,title,fields] of [
      ["Unit","جفت",{}],["Currency","دینار",{precisionCount:"2"}],
      ["SaleType","خرده‌فروشی",{market:"1"}],["Stock","انبار مرکزی",{code:"119"}],
      ["Item","گوشواره",{code:"EL-123"}],["CustomerCategory","مشتری ویژه",{code:"129"}],
      ["RealCustomer","نیلوفر",{lastName:"مهر",phoneNumber:"09121231234"}],
      ["LegalCustomer","شرکت آزمایشی",{economicCode:"123456789012"}]
    ]){
      const section=["CustomerCategory","LegalCustomer","RealCustomer"].includes(kind)?"customers":"inventory"
      const field=kind==="RealCustomer"?"firstName":kind==="LegalCustomer"?"companyName":"title"
      await p.goto("/admin#"+section)
      await p.reload()
      const area=l("#"+section)
      const list=area.locator(".resource-list")
      if(await area.locator(".return-list:visible").count())await area.locator(".return-list").click()
      const key="get /v1/api/"+kind+"/Paged"
      if(await list.inputValue()!==key)await pickChoice(list,key)
      await area.locator(".add-action").first().click()
      for(const edit of [false,true]){
        const value=title+(edit?" جدید":"")
        if(edit)await area.locator(".dt tbody tr").filter({hasText:title}).first().getByRole("button",{name:"ویرایش",exact:true}).click()
        const form=l(".action-form:visible").first()
        const name=form.locator("[name="+field+"]")
        if(edit)assert.equal(await name.inputValue(),title)
        await name.fill(value)
        if(!edit)for(const [k,v] of Object.entries(fields))if(k==="market")await pickChoice(form.locator("select[name=market]"),v);else await form.locator("[name="+k+"]").fill(v)
        const saved=p.waitForResponse(r=>r.request().method()===(edit?"PUT":"POST")&&r.url().includes("/v1/api/"+kind))
        await form.locator(".execute").click()
        await l(".confirm-submit").click()
        const response=await saved
        assert.ok(response.ok(),kind+" "+response.status()+" "+(await response.text()).slice(0,200))
        await area.locator(".dt").getByText(value,{exact:true}).first().waitFor()
      }
      console.log("PASS create/edit",kind)
    }
    const relation=async(form,name,match)=>{
      const picker=form.locator('[data-relation="'+name+'"]').first()
      await picker.getByRole("combobox").click()
      await picker.getByRole("option").filter({hasText:match}).first().click()
    }
    await p.goto("/admin#inventory")
    await pickChoice(l("#inventory .resource-list"),"get /v1/api/Price/Paged")
    await l("#inventory .add-action").first().click()
    const priceForm=l("#inventory .action-form:visible")
    for(const edit of [false,true]){
      if(!edit){
        for(const [field,match] of [["itemId",/گوشواره/],["unitId",/جفت/],["saleTypeId",/خرده/],["currencyId",/دینار/]])await relation(priceForm,field,match)
      }else{
        await l("#inventory .dt tbody tr").filter({hasText:"گوشواره"}).first().getByRole("button",{name:"ویرایش",exact:true}).click()
        assert.equal(await priceForm.locator("[name=fee]").inputValue(),"81000")
      }
      const amount=edit?86000:81000
      await priceForm.locator("[name=fee]").fill(String(amount))
      const saved=p.waitForResponse(r=>r.request().method()===(edit?"PUT":"POST")&&r.url().includes("/v1/api/Price"))
      await priceForm.locator(".execute").click()
      await l(".confirm-submit").click()
      const response=await saved
      assert.ok(response.ok(),await response.text())
      await l("#inventory .dt tbody tr").filter({hasText:"گوشواره"}).first().waitFor()
    }
    console.log("PASS price create/edit and 4 linked entities")
    await p.goto("/admin#invoices")
    if(await l("#invoices .return-list:visible").count())await l("#invoices .return-list").click()
    await l("#invoices .add-action").first().click()
    const issue=l("#invoices .action-form:visible")
    for(const [field,match] of [["customerId",/بهار/],["itemId",/دستبند/],["saleTypeId",/خرده/],["currencyId",/دینار/]])await relation(issue,field,match)
    await issue.locator("[name=quantity]").fill("2")
    await issue.locator("[name=fee]").fill("23000")
    await issue.locator("[name=discount]").fill("4000")
    await issue.locator("output").filter({hasText:"۴۲٬۰۰۰"}).waitFor()
    const issued=p.waitForResponse(r=>r.request().method()==="POST"&&r.url().endsWith("/v1/api/Invoice"))
    await issue.locator(".execute").click()
    await l(".confirm-submit").click()
    const created=await issued
    assert.ok(created.ok(),await created.text())
    await paper.getByText(/دستبند/).first().waitFor()
    assert.ok((await paper.innerText()).includes("۴۲٬۰۰۰"))
    console.log("PASS issue invoice from the editor, calculate and reopen")
    await p.goto("/admin#orders")
    const wallet=l("#orders")
    await wallet.getByRole("button",{name:"ثبت سفارش شارژ کیف پول",exact:true}).click()
    const wf=l(".wallet-order:visible")
    await wf.locator("[name=phoneNumber]").fill("09120000000")
    await wf.locator("[name=amount]").fill("74000")
    await wf.locator("strong").filter({hasText:"بهار"}).waitFor()
    const top=p.waitForResponse(r=>r.url().endsWith("/v1/api/Order/WalletTopUps"))
    await l(".action-form:visible .execute").click()
    await l(".confirm-submit").click()
    const charged=await top
    assert.ok(charged.ok(),await charged.text())
    await wallet.locator(".commerce-doc").waitFor()
    const submitAction=async (area,key,fill)=>{
      await area.locator('[data-action="'+key+'"]').click()
      const current=l(".action-form:visible").first()
      if(fill)await fill(current)
      await current.locator(".execute").click()
      await l(".confirm-submit").click()
      await area.locator(".ck-toast[data-tone=success]").first().waitFor()
    }
    await submitAction(wallet,"put /v1/api/Order/{id}",f=>f.locator("[name=deliveryMethod]").fill("1"))
    await submitAction(wallet,"put /v1/api/Order/{id}/Status",f=>pickChoice(f.locator("[name=status]"),"2"))
    for(const action of ["Close","Unclose"]){
      await submitAction(wallet,"post /v1/api/Order/{id}/"+action)
      await wallet.locator('[data-action="post /v1/api/Order/{id}/'+(action==="Close"?"Unclose":"Close")+'"]').waitFor()
    }
    console.log("PASS order edit, status, close and reopen")
    console.log("PASS wallet order")
    await p.goto("/admin#payments")
    const filtered=p.waitForResponse(r=>r.url().includes("purpose=wallet"))
    await pickChoice(l("#payments .resource-bar select"),"wallet")
    assert.ok((await filtered).ok())
    console.log("PASS wallet payment filter")
    const postFinance=async(path,data)=>{
      const r=await p.request.post("/v1/api/"+path,{headers:{"X-Carvanak":"1"},data})
      assert.ok(r.ok(),path+" "+await r.text())
      return r.status()===204?null:r.json()
    }
    async function fillFields(root,data){
      for(const [name,value] of Object.entries(data)){
        if(Array.isArray(value)){
          const group=root.locator('[data-array="'+name+'"]').first()
          for(const [i,row] of value.entries()){
            const rows=group.locator(":scope > .nested-row")
            if(await rows.count()<=i)await group.locator(":scope > button").click()
            await fillFields(rows.nth(i),typeof row==="object"?row:{[name]:row})
          }
          continue
        }
        const picker=root.locator('[data-relation="'+name+'"]').first()
        if(await picker.count()){
          await picker.getByRole("combobox").click()
          await picker.locator('[role=option][data-value="'+value+'"]').click()
        }else{
          const field=root.locator('[name="'+name+'"]').first()
          if(await field.count())await field.fill(String(value))
        }
      }
    }
    async function submitUI(section,path,data){
      console.log("SUBMIT",path)
      const form=await advancedAction(section,"post /v1/api/"+path)
      await fillFields(form,data)
      const r=await commitAction(form,"POST","/v1/api/"+path)
      assert.ok(r.ok(),path+" "+r.status()+" "+(await r.text()).slice(0,120))
      return r.status()===204?null:r.json()
    }
    const source={customerId:buyer.id,items:[{itemId:product.id,quantity:1,fee:120000,price:120000,netPrice:120000}]}
    const {ids}=await submitUI("orders","Order/Batch",{orders:[source,source]})
    assert.equal(new Set(ids).size,2)
    for(const action of ["CloseBatch","UncloseBatch"]){
      await submitUI("orders","Order/"+action,{ids})
      for(const id of ids)assert.equal((await (await p.request.get("/v1/api/Order/"+id)).json()).closed,action==="CloseBatch")
    }
    console.log("PASS batch order creation, close, reopen and readback")
    await p.goto("/admin#invoices")
    await p.reload()
    const area=l("#invoices")
    await area.locator(".advanced").click()
    await pickChoice(area.locator("form select").first(),"post /v1/api/Invoice/BasedOnQuotation")
    await relation(area,"quotationId",/./)
    const converting=p.waitForResponse(r=>r.url().endsWith("/Invoice/BasedOnQuotation"))
    await area.locator(".execute:visible").click()
    await l(".confirm-submit").click()
    const converted=await converting
    assert.ok(converted.ok(),await converted.text())
    const original=converted.request().postDataJSON()
    assert.ok(ids.includes(original.quotationId))
    assert.equal((await postFinance("Invoice/BasedOnQuotation",original)).id,(await converted.json()).id)
    await paper.waitFor()
    console.log("PASS quotation conversion and idempotent retry")
    const saleForBatch=(await getPage("SaleType"))[0]
    await submitUI("invoices","Invoice/Batch",{invoices:[documentData,documentData].map(d=>({...d,saleTypeId:(saleForBatch.id)}))})
    console.log("PASS batch invoices")
    const regular=await submitUI("orders","Order",source)
    const byOrder=await submitUI("invoices","Invoice/BasedOnOrder",{orderId:regular.id})
    assert.equal((await postFinance("Invoice/BasedOnOrder",{orderId:regular.id})).id,byOrder.id)
    const item={itemId:product.id,saleTypeId:(await getPage("SaleType"))[0].id,quantity:1,requestedQty:1}
    await submitUI("inventory","Item/ValidateBatch",{items:[product.id]})
    for(const path of ["Price/ResolveBatch","Stock/CheckAvailabilityBatch","Catalog/CheckoutValidate"])await submitUI("inventory",path,{items:[item]})
    console.log("PASS order invoice retry, item, price, stock and checkout validations")

    // Seed only the queue response. Read receipts go through real authenticated SQLite.
    let notices=[{id:"notice-one",item:"product",text:"نظر اول"}]
    await p.route("**/checkout/api/moderation*",route=>route.fulfill({json:{reviews:notices}}))
    await p.goto("/admin?notices=1#overview")
    const queue=l(".head-queue")
    const reviewLink=queue.locator(".notice-row").filter({hasText:"نظر اول"})
    await queue.locator("summary").click()
    await reviewLink.filter({hasText:"جدید"}).waitFor()
    const receipt=p.waitForResponse(r=>r.url().endsWith("/admin/api/me/notices")&&r.request().method()==="PUT")
    await reviewLink.click()
    await l(".notice-detail .notice-content").getByText("نظر اول").waitFor()
    assert.equal((await receipt).status(),204)
    await p.goto("/admin?notices=2#overview")
    await queue.locator("summary").click()
    await reviewLink.filter({hasText:"خوانده شده"}).waitFor()
    notices=[{...notices[0],id:"notice-two"}]
    await queue.locator("summary").click()
    await queue.locator("summary").click()
    await reviewLink.filter({hasText:"جدید"}).waitFor()
    await queue.locator("summary").click()
    await p.unroute("**/checkout/api/moderation*")
    console.log("PASS persisted notice and replacement with same count")
    const link=l("#connections")
    await p.goto("/admin#connections")
    await link.locator(".advanced").click();await pickChoice(link.locator("form select").first(),"post /integration/keys")
    await link.locator("[name=name]").fill("Test connector")
    await link.locator('input[type=checkbox]').first().check()
    const issuedKey=p.waitForResponse(r=>r.url().endsWith("/integration/keys")&&r.request().method()==="POST")
    await link.locator("form button").last().click()
    await l(".confirm-submit").click()
    await link.getByText(/این کلید یک بار/).waitFor()
    const keyId=(await (await issuedKey).json()).key.id
    await pickChoice(link.locator("form select").first(),"delete /integration/keys/{id}")
    await link.locator("form [name=id]").fill(keyId)
    const revoked=p.waitForResponse(r=>r.request().method()==="DELETE"&&r.url().endsWith(keyId))
    await link.locator(".execute").click()
    await l(".confirm-submit").click()
    assert.equal((await revoked).status(),204)
    console.log("PASS connector issue and revoke")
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
    if(await l("#coupons .return-list:visible").count())await l("#coupons .return-list").click()
    const couponRow=l("#coupons .dt :is(tbody tr,.dt-records article)").filter({hasText:"SAVE10"}).first()
    await couponRow.getByRole("button",{name:"ویرایش",exact:true}).click()
    assert.equal(await form.locator("[name=value]").inputValue(),"10")
    await form.locator("[name=value]").fill("15")
    await form.locator(".execute").click()
    await l(".confirm-submit").click()
    await couponRow.waitFor()
    assert.equal((await (await p.request.get("/v1/api/Coupons/SAVE10")).json()).value,15)
    console.log("PASS create/edit coupon")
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
    await p.goto("/admin#referrals")
    await pickChoice(l("#referrals .resource-list"),"get /referrer-types/search")
    await l("#referrals .add-action").first().click()
    const typeForm=l("#referrals .action-form:visible")
    await typeForm.locator("[name=key]").fill("agent614")
    const partner=l("#referrals .dt :is(tbody tr,.dt-records article)").filter({hasText:"همکار فروش"}).first()
    for(const edit of [false,true]){
      if(edit)await partner.getByRole("button",{name:"ویرایش",exact:true}).click()
      if(edit)assert.equal(await typeForm.locator("[name=name]").inputValue(),"همکار فروش")
      const title=edit?"همکار فروش ویژه":"همکار فروش"
      await typeForm.locator("[name=name]").fill(title)
      await typeForm.locator("[name=commissionPercent]").fill(edit?"6":"5")
      await typeForm.locator(".execute").click()
      await l(".confirm-submit").click()
      await partner.getByText(title,{exact:true}).first().waitFor()
    }
    console.log("PASS create/edit referral type")
    // Seed only this run's fresh database. Exercise decisions and readback through HTTP.
    const sql=query=>require("node:child_process").execFileSync("sqlite3",[dir+"/shop.db",".timeout 5000",query],{encoding:"utf8"}).trim()
    const uuid=require("node:crypto").randomUUID
    const member=uuid()
    sql(`INSERT INTO referral_referrers(id,owner,type_id,code,document) SELECT '${member}','qa',id,'TEST614',json_object('id','${member}','code','TEST614','typeId',id,'ownerId','qa','displayName','همکار تست','active',json('true')) FROM referral_types WHERE key='agent614' COLLATE NOCASE LIMIT 1`)
    for(const action of ["suspend","activate"]){
      const form=await advancedAction("referrals","post /referrers/"+action)
      await fillFields(form,{id:member})
      const result=await commitAction(form,"POST","/referrers/"+action)
      assert.ok(result.ok(),await result.text())
      const response=await result.json()
      assert.equal(response.active,action==="activate")
    }
    console.log("PASS suspend and activate referrer")
    await p.reload()
    const refs=[uuid(),uuid()]
    for(const id of refs){
      const doc={id,purchaseId:uuid(),referrerId:member,amount:100000,commissionPercent:6,commission:6000,status:"accrued",createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()}
      sql(`INSERT INTO referral_attributions(id,purchase,member,status,document) VALUES('${id}','${doc.purchaseId}','${member}','accrued','${JSON.stringify(doc)}')`)
    }
    await pickChoice(l("#referrals .resource-list"),"get /attributions/search")
    for(const action of ["settle","cancel"]){
      const row=l("#referrals .dt :is(tbody tr,.dt-records article)").filter({hasText:"در انتظار تسویه"}).first()
      await row.getByRole("button",{name:"جزئیات"}).click()
      await l('#referrals [data-action="post /attributions/'+action+'"]').click()
      if(action==="settle")await typeForm.locator("[name=settlementRef]").fill("QA614")
      const changed=p.waitForResponse(r=>r.url().endsWith("/attributions/"+action))
      await typeForm.locator(".execute").click()
      await l(".confirm-submit").click()
      const res=await changed
      assert.ok(res.ok(),await res.text())
      const updated=await res.json()
      assert.equal(updated.status,action==="settle"?"settled":"cancelled")
      assert.equal(sql("SELECT status FROM referral_attributions WHERE id='"+updated.id+"'"),updated.status)
      await l("#referrals .dt :is(tbody tr,.dt-records article)").filter({hasText:action==="settle"?"تسویه‌شده":"لغوشده"}).first().waitFor()
    }
    console.log("PASS settlement and cancellation persisted")
    const recordForm=await advancedAction("referrals","post /attributions/record")
    await fillFields(recordForm,{purchaseId:sql("SELECT id FROM invoice_invoices WHERE paid_by IS NOT NULL LIMIT 1"),code:"TEST614"})
    const recorded=await commitAction(recordForm,"POST","/attributions/record")
    assert.ok(recorded.ok(),await recorded.text())
    console.log("PASS paid invoice referral")
    await p.goto("/admin#licenses")
    const licenses=l("#licenses")
    await licenses.locator(".add-action").first().click()
    const issueKey=licenses.locator(".action-form:visible")
    await issueKey.locator("[name=productId]").fill("demo")
    await relation(issueKey,"customerId",/بهار/)
    await issueKey.locator("[name=customerName]").fill("بهار مهر")
    await issueKey.locator("[name=features]").fill("basic")
    await issueKey.locator(".execute").click()
    await l(".confirm-submit").click()
    await licenses.getByText(/این کلید یک بار/).waitFor()
    await licenses.locator(".return-list").click()
    await licenses.locator(".dt").getByText("بهار مهر",{exact:true}).first().click()
    await submitAction(licenses,"post /licenses/amend",async f=>{
      assert.equal(await f.locator("[name=features]").inputValue(),"basic")
      await f.locator("[name=features]").fill("basic,reports")
    })
    await submitAction(licenses,"post /licenses/suspend",f=>f.locator("[name=reason]").fill("بررسی"))
    await submitAction(licenses,"post /licenses/resume")
    await submitAction(licenses,"post /licenses/renew")
    await submitAction(licenses,"post /licenses/unbind")
    await submitAction(licenses,"post /licenses/revoke",f=>f.locator("[name=reason]").fill("پایان آزمایش"))
    assert.equal(await licenses.locator('[data-action="post /licenses/renew"]').count(),0)
    console.log("PASS license issue, amendment, suspend, resume, renew and revoke")
    await p.reload()
    await licenses.locator(".advanced").click()
    await pickChoice(licenses.locator("form select").first(),"post /signing-keys/rotate")
    const rotated=p.waitForResponse(r=>r.url().endsWith("/signing-keys/rotate"))
    await issueKey.locator(".execute").click()
    await l(".confirm-submit").click()
    assert.ok((await rotated).ok())
    console.log("PASS rotate disposable tenant signing key")
    await p.goto("/admin#messages")
    const messages=l("#messages")
    await messages.locator(".advanced").click()
    const prefs=messages.locator("form").first()
    await pickChoice(prefs.locator("select").first(),"put /v1/api/Push/Preferences/{userId}")
    const subject="b33898d2-8e74-49af-a6ba-b2d92de22106"
    await prefs.locator("[name=userId]").fill(subject)
    for(const enabled of [true,false]){
      await pickChoice(prefs.locator("[name=news]"),String(enabled))
      const change=p.waitForResponse(r=>r.request().method()==="PUT"&&r.url().endsWith(subject))
      await prefs.locator(".execute").click()
      await l(".confirm-submit").click()
      assert.equal((await change).status(),200)
      const saved=await p.request.get("/v1/api/Push/Preferences/"+subject)
      assert.equal((await saved.json()).news,enabled)
    }
    console.log("PASS persist notification preferences, no delivery")
    await p.goto("/admin#team");
    await click("نقش جدید");
    await l("[name=roleName]").fill("مشاهده تخفیف");
    await l('[value="discount.read"]').check();
    await l('[value="catalog.read"]').check()
    await click("ذخیره نقش");
    await click("ویرایش نقش")
    assert.equal(await l("[name=roleName]").inputValue(),"مشاهده تخفیف")
    await l("[name=roleName]").fill("کارشناس تخفیف")
    await click("ذخیره نقش")
    await l("#team").getByText("کارشناس تخفیف",{exact:true}).first().waitFor()
    await click("همکار جدید");
    await l("[name=staffEmail]").fill("staff@example.org");
    await l("[name=staffPassword]").fill("staff-demo-1234567");
    await pickChoice(l("#team [name=roleId]"),{ index: 1 });
    await click("ذخیره همکار");
    await click("ویرایش همکار");
    await l("[name=staffEmail]").fill("agent@example.org")
    await click("ذخیره همکار")
    await click("ویرایش همکار")
    assert.equal(await l("[name=staffEmail]").inputValue(),"agent@example.org")
    console.log("PASS create/edit role and staff")
    const staff = await browser.newPage({ baseURL: "http://" + address });
    staff.setDefaultTimeout(4000);
    await staff.goto("/admin");
    await staff.locator("[name=Email]").fill("agent@example.org");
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
    for(const path of ["Invoice/Batch","Order/CloseBatch","Receipt","Payment/Refund"]){
      const denied=await staff.request.post("/v1/api/"+path,{headers:{"X-Carvanak":"1"},data:{}})
      assert.equal(denied.status(),403,path)
    }
    console.log("PASS restricted staff cannot mutate financial records")
    await l("#team form [type=checkbox]").uncheck();
    await click("ذخیره همکار");
    await click("ویرایش همکار");
    assert.equal((await staff.request.get("/v1/api/Coupons")).status(), 401);
    assert.deepEqual(errors, []);
    console.log("PASS owner role and restrictions");
    const headers={"X-Carvanak":"1"}
    const verifiedId=uuid()
    sql(`INSERT INTO payment_payments(id,user_id,purpose,reference,provider,status,created,updated,done,version,document) VALUES('${verifiedId}','${subject}',1,'qa614',1,3,1,1,1,1,'${JSON.stringify({id:verifiedId,userId:subject,status:3,provider:1,amount:120000,Done:true})}')`)
    await submitUI("payments","Payment/Verify",{paymentId:verifiedId,referenceNumber:"qa614"})
    if(process.env.ADMIN_TEST_SMS==="1")await submitUI("messages","Notifications/Business",{phoneNumber:"09120000000",templateKey:"order",parameters:["614"]})
    const verify=await p.request.post("/v1/api/Payment/Verify",{headers,data:{paymentId:uuid(),referenceNumber:"test"}})
    assert.equal(verify.status(),404)
    await submitUI("messages","Push/Send",{userId:subject,title:"آزمایش",body:"اعلان تستی"})
    const sms=await p.request.post("/v1/api/Notifications/Business",{headers,data:{phoneNumber:"09120000000",templateKey:"otp",parameters:["test"]}})
    assert.equal(sms.status(),403)
    console.log("PASS missing payment, no-subscriber push and restricted SMS template")
    async function advancedAction(section,key){
      await p.goto("/admin#"+section)
      await p.reload()
      const area=l("#"+section)
      const toggle=area.locator(".advanced")
      await toggle.waitFor()
      if(await toggle.getAttribute("aria-expanded")!=="true")await toggle.click()
      await pickChoice(area.locator(".action-form > label select").first(),key)
      return area.locator(".action-form")
    }
    async function commitAction(form,method,path){
      const response=p.waitForResponse(r=>r.request().method()===method && new URL(r.url()).pathname.endsWith(path))
      await form.locator(".execute").click()
      await l(".confirm-submit").click()
      return response
    }
    const failures=[]
    const openRemoval=await p.request.delete("/v1/api/Order/"+ids[1],{headers})
    assert.equal(openRemoval.status(),409)
    await postFinance("Order/"+ids[1]+"/Close",{})
    const isolated={}
    for(const [kind,data] of Object.entries({Item:{code:"REMOVE-614",type:1},SaleType:{market:1},Unit:{},Currency:{precisionCount:2}})){
      const title="مستقل "+kind
      isolated[kind]=(await postFinance(kind,{title,...data})).id
      assert.ok(isolated[kind],kind)
    }
    for(const [kind,id] of [["Order",ids[1]],...await Promise.all(["Price","Phone","Address","City","Province","Country","LegalCustomer","RealCustomer","CustomerCategory","Stock","SaleType","Currency","Unit","Item"].map(async k=>[k,isolated[k]||(await getPage(k))[0]?.id]))]){
      if(!id){failures.push("no "+kind);continue}
      const path="/v1/api/"+kind+"/"+id
      const section=kind==="Order"?"orders":/^(Item|Stock|SaleType|Currency|Unit|Price)$/.test(kind)?"inventory":"customers"
      const form=await advancedAction(section,"delete /v1/api/"+kind+"/{id}")
      const picker=form.locator('[data-relation="id"]')
      const options=await p.request.get("/v1/api/"+kind+"/Paged?pageSize=100"+(kind==="Item"?"&includeInactive=true":"")+"&pageNumber=1")
      const index=(await options.json()).items.findIndex(row=>row.id===id)
      assert.ok(index>=0,kind)
      await picker.getByRole("combobox").click()
      await picker.getByRole("option").nth(index).click()
      const removed=await commitAction(form,"DELETE",path)
      const found=await p.request.get(path)
      if(!removed.ok()||found.ok()&&(await found.json()).isActive!==false)failures.push(kind+" "+removed.status()+"/"+found.status())
      else console.log("PASS remove",kind)
    }
    const others=await commitAction(await advancedAction("team","delete /admin/api/sessions/others"),"DELETE","/admin/api/sessions/others")
    assert.ok(others.ok(),await others.text())
    assert.ok((await p.request.get("/admin/api/me")).ok())
    console.log("PASS revoke other sessions")
    assert.deepEqual(failures,[])
  } finally {
    await browser?.close();
    app.kill("SIGTERM");
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
