const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
const fs=require("node:fs")
async function run(){
 const base=new URL(process.argv[2])
 assert.equal(base.hostname,"127.0.0.1")
 const out=fs.mkdtempSync("bin/panel-")
 console.log(out)
 const browser=await chromium.launch({executablePath:process.env.CARVANAK_TEST_CHROME})
 try{
 for(const width of [390,1440]){
  const page=await browser.newPage({baseURL:base.origin,storageState:process.argv[3],viewport:{width,height:900}})
  const errors=[]
  page.on("pageerror",e=>errors.push(e.message))
  page.setDefaultTimeout(4500)
  for(const dark of [false,true]){
   for(const id of ["taxonomy","library","products","invoices","themes"]){
    await page.goto("/admin#"+id)
    const root=page.locator("#"+id)
    await root.waitFor()
    if(await page.locator("body.dark").count()!==Number(dark))await page.locator("header button[aria-pressed]").first().click()
    await page.evaluate(()=>document.fonts.ready)
    await page.waitForTimeout(300)
    const key=id+width+(dark?"dark":"light")
    console.log(key)
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    await page.screenshot({path:out+"/"+key+".jpg"})
    if(id==="products"){
     const btn=root.locator(".dt-more-button")
     await btn.click()
     await root.locator(".dt-extra:visible").first().waitFor()
     await btn.click()
     await root.getByRole("button",{name:"فیلتر",exact:true}).click()
     await root.locator(".inline-filters form").waitFor()
     await root.getByRole("button",{name:"فیلتر",exact:true}).click()
     await root.locator(".inline-filters form").waitFor({state:"hidden"})
     assert.ok(await root.locator(".row-action:visible").first().evaluate(b=>{
       const a=b.getBoundingClientRect(),s=b.querySelector("svg").getBoundingClientRect()
       return Math.abs(a.x+a.width/2-s.x-s.width/2)<2&&Math.abs(a.y+a.height/2-s.y-s.height/2)<2
     }))
    }
   }
  }
  assert.deepEqual(errors,[])
  await page.close()
 }
 console.log("PASS")
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
