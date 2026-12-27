// Use only with a fresh disposable pilot containing a review and two pending ratings.
const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
async function run(){
 const baseURL=process.argv[2]
 assert.equal(process.env.DISPOSABLE_ADMIN_TEST,"1")
 assert.equal(new URL(baseURL).hostname,"127.0.0.1")
 const browser=await chromium.launch({executablePath:process.env.CARVANAK_TEST_CHROME})
 try{
  const page=await browser.newPage({baseURL,storageState:process.argv[3]})
  page.setDefaultTimeout(6000)
  for(const [kind,approve,width] of [["reviews",true,390],["ratings",false,1440],["ratings",true,390]]){
   const review=kind==="reviews"
   const path=review?"/checkout/api/moderation":"/checkout/api/ratings/pending"
   const queue=async()=>{
    const result=await (await page.request.get(path+"?authors=1")).json()
    return review?result.reviews:result
   }
   const [record]=await queue()
   assert.ok(record)
   await page.setViewportSize({width,height:900})
   await page.goto("/admin#"+kind+"?item="+encodeURIComponent(review?record.item:record.key))
   const grid=page.locator("#"+kind+" .dt")
   const update=()=>page.waitForResponse(r=>r.request().method()==="PUT"&&r.url().endsWith(path+"/"+record.id))
   if(review){
    await grid.locator("[aria-label=پاسخ]").first().click()
    await page.locator("dialog[open] textarea").fill("پاسخ آزمایشی مدیریت")
    const reply=update()
    await page.locator("dialog[open] .add-action").click()
    assert.ok((await reply).ok())
    assert.ok((await queue()).some(r=>r.id===record.id))
    await page.reload()
   }
   const saved=update()
   await grid.locator(approve?"[aria-label=انتشار]":"[aria-label=رد]").first().click()
   if(!approve)await page.locator(".confirm-submit").click()
   assert.ok((await saved).ok())
   assert.ok(!(await queue()).some(r=>r.id===record.id))
   console.log("PASS",kind,approve,width)
  }
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
