const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
const fs=require("node:fs")
async function run(){
 const baseURL=process.argv[2]
 assert.equal(new URL(baseURL).hostname,"127.0.0.1")
 const out=fs.mkdtempSync("bin/overview-")
 console.log(out)
 const browser=await chromium.launch({executablePath:process.env.CARVANAK_TEST_CHROME})
 try{
 const p=await browser.newPage({baseURL,hasTouch:true,storageState:process.argv[3]})
 p.setDefaultTimeout(6000)
 const lab=await browser.newPage()
 lab.setDefaultTimeout(4000)
 await lab.goto(require("node:url").pathToFileURL(require("node:path").resolve(__dirname,"../preview/controls.html")).href+"#stats")
 await lab.locator(".suite").getByText("پیشخوان",{exact:true}).click()
 await lab.locator(".metric-card.stacked").first().waitFor()
 const styles=page=>page.locator(".metric-card.stacked").evaluateAll(cards=>cards.map(card=>{
  const css=getComputedStyle(card)
  return [css.backgroundColor,css.color,css.borderRadius,css.padding,...["svg","span","strong"].map(sel=>getComputedStyle(card.querySelector(sel)).color)]
 }))
 const title=p.locator(".dash-title")
 const toggle=p.locator("body>header button[aria-pressed]").first()
 for(const width of (process.env.DESKTOP_ONLY ? [1440,1100] : [1440,390])){
  await p.setViewportSize({width,height:900})
  await p.goto("/admin#overview")
  await p.locator(".metrics").waitFor()
  for(const mode of ["light","dark"]){
   if(await toggle.getAttribute("aria-pressed")!==String(mode==="dark"))await toggle.click()
   await p.evaluate(()=>document.fonts.ready)
   await p.waitForTimeout(300)
   assert.equal(await toggle.getAttribute("aria-pressed"),String(mode==="dark"))
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   assert.ok(await p.locator("body.ds-v1").count())
   assert.ok(await p.locator(".latest .pill").count())
   assert.ok(await p.locator(".amount-bars .bar").first().evaluate(el=>el.offsetWidth>0))
   await p.screenshot({fullPage:true,path:out+"/"+mode+width+".png"})
   assert.ok(await title.locator("a svg").isVisible())
   assert.ok(await title.evaluate(el=>el.scrollWidth<=el.clientWidth))
   await p.locator(".plots article").first().screenshot({path:out+"/amount-"+mode+width+".png"})
   await p.locator(".plots article").last().screenshot({path:out+"/status-"+mode+width+".png"})
   await p.locator(".latest").screenshot({path:out+"/latest-"+mode+width+".png"})
   const metrics=p.locator(".metrics")
   if(width>=1100){
    await lab.setViewportSize({width,height:900})
    if(await lab.locator("body.dark").count()!==Number(mode==="dark"))await lab.locator("header button").first().click()
    await lab.locator(".suite .metrics").screenshot({path:out+"/lab-"+mode+width+".png",animations:"disabled"})
    assert.deepEqual(await styles(p),await styles(lab))
   }
   await metrics.screenshot({path:out+"/metrics-"+mode+width+".png"})
   assert.ok(await metrics.locator("article").evaluateAll(cards=>cards.length===4 && cards.every(c=>c.scrollWidth<=c.clientWidth)))
   const manage=title.locator("a")
   if(width>1050){
    const store=title.locator("bdi")
    if(await store.count()){
     assert.ok(await title.locator(".dash-store svg").evaluate(el=>el.getBBox().width>0))
     assert.ok(await title.evaluate(el=>{
      const rect=s=>el.querySelector(s).getBoundingClientRect()
      const a=rect("h1"), b=rect(".dash-store"), link=rect("a")
      return Math.abs(a.y+a.height/2-b.y-b.height/2)<=1 && link.height===36
     }))
     const original=await store.textContent()
     await store.evaluate(el=>el.textContent="فروشگاه آزمایشی "+"LongName".repeat(24))
     assert.ok(await title.evaluate(el=>el.scrollWidth<=el.clientWidth))
     await store.evaluate((el,name)=>el.textContent=name,original)
    }
    const surface=()=>manage.evaluate(el=>getComputedStyle(el).backgroundColor)
    await p.mouse.move(0,0)
    const rest=await surface()
    await manage.hover()
    await p.waitForTimeout(250)
    assert.notEqual(await surface(),rest)
    await p.mouse.move(0,0)
    await manage.focus()
    await p.keyboard.press("Tab")
    await p.keyboard.press("Shift+Tab")
    assert.ok(await manage.evaluate(el=>el.matches(":focus-visible")))
    await title.screenshot({path:out+"/focus-"+mode+width+".png"})
    await manage.press("Enter")
   }else await manage.click()
   await p.locator("#orders").waitFor()
   assert.equal(await p.locator("body.ds-v1").count(),0)
   await p.goto("/admin#overview")
   await p.locator(".metrics").waitFor()
   console.log("PASS",width,mode)
  }
 }
 const orders="**/Order/Paged?*"
 const response=p.waitForResponse(r=>r.url().includes("/Order/Paged?"))
 await p.reload()
 const {items:actual,totalCount}=await (await response).json()
 const divisor=await p.evaluate(()=>document.body.dataset.unit==="IRT"?10:1)
 const verify=async (total,rows)=>{
  const closed=rows.filter(x=>x.closed).length
  const amounts=[total,rows.reduce((n,x)=>n+(x.netPrice??x.price),0)/divisor,rows.length-closed,closed]
  const grid=p.locator(".metrics")
  await grid.waitFor()
  const expected=await p.evaluate(values=>values.map(v=>new Intl.NumberFormat(document.documentElement.lang,{maximumFractionDigits:2}).format(v)),amounts)
  assert.deepEqual(await grid.locator("strong bdi").allTextContents(),expected)
  assert.equal(await grid.locator("strong small").innerText(),divisor===10?"تومان":"ریال")
  assert.ok(await grid.evaluate(g=>{
   const cards=[...g.querySelectorAll("article")]
   const tops=cards.map(c=>c.querySelector("bdi").getBoundingClientRect().top)
   return cards.every(c=>c.scrollWidth<=c.clientWidth && c.querySelector("bdi").getClientRects().length===1) &&
     Math.max(...tops)-Math.min(...tops)<=1
  }))
 }
 if(process.env.DESKTOP_ONLY)await verify(totalCount,actual)
 assert.ok(actual.length>=2,"Use a seeded disposable shop with two orders")
 for(const i of [0,1]){
  const loaded=p.waitForResponse(r=>new URL(r.url()).pathname==="/v1/api/Order/"+actual[i].id)
  await p.locator(".order-link").nth(i).tap()
  assert.ok((await loaded).ok())
  await p.locator("#orders .commerce-doc").waitFor()
  await p.locator("#orders .return-list").click()
  await p.locator("#orders section.dt").waitFor()
  await p.goto("/admin#overview")
 }
 console.log("PASS direct order and return")
 const items=Array.from({length:20},(_,i)=>({id:String(i),price:1000,netPrice:500,closed:i<7,date:"2026-01-01"}))
 await p.route(orders,r=>r.fulfill({json:{totalCount:53,items}}),{times:1})
 await p.reload()
 await p.locator(".metrics").waitFor()
 const values=await p.locator(".metrics strong").allTextContents()
 const number=s=>Number(s.replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/[^0-9]/g,""))
 assert.deepEqual(values.map(number),[53,await p.evaluate(()=>document.body.dataset.unit==="IRT"?1000:10000),13,7])
 assert.match(await title.innerText(),/۲۰/)
 const counts=()=>p.locator(".order-key dd").evaluateAll(nodes=>nodes.map(el=>el.firstChild.textContent.trim()))
 assert.deepEqual((await counts()).map(number),[13,7])
 const bars=p.locator(".amount-bars button")
 await bars.first().press("ArrowLeft")
 assert.equal(await bars.nth(1).getAttribute("aria-pressed"),"true")
 await bars.nth(1).press("End")
 assert.equal(await bars.last().getAttribute("aria-pressed"),"true")
 await bars.nth(15).tap()
 assert.equal(await bars.nth(15).getAttribute("aria-pressed"),"true")
 console.log("PASS partial totals and navigation")
 for(const prices of [[0],[900000000,900000010]]){
  const sample=prices.map((netPrice,i)=>({...items[i],netPrice,closed:prices.length===1}))
  await p.route(orders,r=>r.fulfill({json:{totalCount:sample.length,items:sample}}),{times:1})
  await p.reload()
  await bars.last().tap()
  assert.deepEqual((await counts()).map(number),prices.length===1?[0,1]:[2,0])
  assert.equal(await bars.count(),prices.length)
  assert.equal(number(await p.locator(".amount-heading strong").innerText()),prices.at(-1)/(await p.evaluate(()=>document.body.dataset.unit==="IRT"?10:1)))
 }
 await p.route(orders,r=>r.fulfill({status:503,json:{}}),{times:1})
 await p.reload()
 await p.locator(".lab-result[role=alert]").screenshot({path:out+"/error.png"})
 await p.locator(".dash-retry").click()
 await p.locator(".metrics").waitFor()
 await p.route(orders,r=>r.fulfill({json:{totalCount:0,items:[]}}),{times:1})
 await p.reload()
 await p.getByText("هنوز سفارشی ثبت نشده است.").waitFor()
 if(process.env.DESKTOP_ONLY){
  for(const width of [1100,1440]){
   await p.setViewportSize({width,height:900})
   for(const mode of ["light","dark"]){
    for(const [name,rows] of [["zero",[]],["long",[{...actual[0],netPrice:123456789012340}]]]){
     await p.route(orders,r=>r.fulfill({json:{totalCount:rows.length,items:rows}}),{times:1})
     await p.reload()
     await p.locator(".metrics").waitFor()
     if(await toggle.getAttribute("aria-pressed")!==String(mode==="dark"))await toggle.click()
     await p.evaluate(()=>document.fonts.ready)
     await verify(rows.length,rows)
     if(!rows.length)await p.locator(".lab-result").screenshot({path:out+"/empty-"+mode+width+".png"})
     await p.locator(".metrics").screenshot({path:out+"/"+name+"-"+mode+width+".png",animations:"disabled"})
    }
   }
  }
  console.log("PASS D02 real, zero and long totals")
 }
 console.log("PASS retry and empty")
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
