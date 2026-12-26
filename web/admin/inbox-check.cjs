const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
const fs=require("node:fs")
async function run(){
 const base=new URL(process.argv[2])
 assert.equal(base.hostname,"127.0.0.1")
 const out=fs.mkdtempSync("bin/inbox-")
 console.log(out)
 const browser=await chromium.launch({executablePath:process.env.CARVANAK_TEST_CHROME})
 try{
  for(const width of [390,1440]){
   const page=await browser.newPage({baseURL:base.origin,storageState:process.argv[3],viewport:{width,height:900}})
   const errors=[]
   page.on("pageerror",e=>errors.push(String(e)))
   page.setDefaultTimeout(5000)
   const check=async name=>{
    await page.evaluate(()=>document.fonts.ready)
    await page.waitForTimeout(200)
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name)
    assert.equal(await page.locator("select:visible").count(),0,name)
    await page.screenshot({path:out+"/"+name+width+".jpg"})
    console.log(name,width)
   }
   for(const dark of [false,true]){
    await page.goto("/admin?test="+Number(dark)+"#support")
    if(await page.locator("body.dark").count()!==Number(dark))await page.locator("header button[aria-pressed]").first().click()
    if(!await page.locator(".history").isVisible())await page.locator(".inbox aside button").first().click()
    await page.locator(".history article").first().waitFor()
    await check("support"+dark)
    await page.goto("/admin#customers")
    await page.locator("#customers .dt .row-action").first().click()
    await page.locator("#customers .record-group summary").first().waitFor()
    await check("customer"+dark)
    await page.goto("/admin#products")
    await page.locator('#products [aria-label="امتیازها"]').first().click()
    await page.locator("#ratings .subject-heading strong").filter({hasText:/.+/}).waitFor()
    await check("ratings"+dark)
    await page.goto("/admin#registry")
    await page.locator("#registry .dt-records dd .ck-combo input,#registry td .ck-combo input").first().click()
    await page.locator("#registry [role=option]:visible").first().waitFor()
    await check("registry"+dark)
    await page.keyboard.press("Escape")
    if(width===390)await page.locator(".nav-toggle").click()
    await page.locator(".profile-button").click()
    await page.locator(".staff-card-form").waitFor()
    await check("profile"+dark)
    await page.keyboard.press("Escape")
    await page.locator(".staff-card-form").waitFor({state:"hidden"})
    if(width===390)await page.locator(".nav-drawer > button").first().click()
   }
   assert.deepEqual(errors,[])
   await page.close()
  }
  console.log("PASS")
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
