// Simulate a populated queue without posting opinions to the pilot.
const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
const fs=require("node:fs")
async function run(){
 const base=new URL(process.argv[2])
 assert.equal(base.hostname,"127.0.0.1")
 const out=fs.mkdtempSync("bin/moderation-")
 console.log(out)
 const browser=await chromium.launch({executablePath:process.env.CARVANAK_TEST_CHROME})
 try{
  for(const width of [390,1440]){
   const page=await browser.newPage({baseURL:base.origin,storageState:process.argv[3],viewport:{width,height:900}})
   page.setDefaultTimeout(5000)
   const {rows}=await (await page.request.get("/api/v1/catalog/variants")).json()
   const item=rows[0].item
   for(const kind of ["reviews","ratings"]){
    const reviews=kind==="reviews"
    const path=reviews?"/checkout/api/moderation":"/checkout/api/ratings/pending"
    let posted
    await page.route("**"+path+"**",async route=>{
     if(route.request().method()==="PUT"){
      posted=route.request().postDataJSON()
      return route.fulfill({status:204})
     }
     return route.fulfill({json:reviews?{items:[{name:item.title,code:item.code}],reviews:[{id:"sample",item:item.id,text:"بسته‌بندی چطور بود؟",author:"مشتری آزمایشی"}]}:[{id:"sample",key:item.id,kind:"product",stars:4}]})
    })
    await page.goto("/admin#"+kind+"?item="+item.id)
    const grid=page.locator("#"+kind+" .dt")
    await grid.getByText(item.title,{exact:true}).first().waitFor()
    await grid.locator("[aria-label=رد]").waitFor()
    if(reviews){
     assert.equal(await grid.locator(".grid-filter").evaluate(el=>getComputedStyle(el).color),"rgb(255, 255, 255)")
     await grid.locator("[aria-label=پاسخ]").click()
     await page.locator("dialog[open] textarea").fill("بسته‌بندی هدیه داریم.")
     await page.locator("dialog[open] .add-action").click()
     await page.locator("dialog[open]").waitFor({state:"hidden"})
     assert.deepEqual(posted,{reply:"بسته‌بندی هدیه داریم."})
    }
    await grid.locator("[aria-label=انتشار]").waitFor()
    await page.screenshot({path:out+"/"+kind+width+".jpg"})
    await grid.locator("[aria-label=انتشار]").click()
    await grid.waitFor()
    assert.deepEqual(posted,{approve:true})
   }
   await page.close()
  }
  console.log("PASS")
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
