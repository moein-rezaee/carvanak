const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
const fs=require("node:fs")
async function run(){
 const base=new URL(process.argv[2])
 assert.equal(base.hostname,"127.0.0.1")
 const out=fs.mkdtempSync("bin/place-visual-")
 console.log(out)
 const browser=await chromium.launch({executablePath:process.env.CARVANAK_TEST_CHROME})
 try{
  for(const width of [390,1440]){
   const page=await browser.newPage({baseURL:base.origin,storageState:process.argv[3],viewport:{width,height:900}})
   page.setDefaultTimeout(5500)
   await page.goto("/admin#locations")
   for(const dark of [false,true]){
    if(await page.locator("body.dark").count()!==Number(dark))await page.locator("header button[aria-pressed]").first().click()
    for(const id of ["provinces","cities","locations"]){
     if(width===390)await page.locator(".nav-toggle").click()
     const group=page.locator('.workbar details[data-group="Locations"]')
     await group.waitFor()
     assert.equal(await group.locator("a").count(),3)
     if(!await group.evaluate(d=>d.open))await group.locator("summary").click()
     await group.locator('[href="#'+id+'"]').click()
     const panel=page.locator("#"+id)
     await panel.getByRole("button",{name:"افزودن",exact:true}).click()
     const dialog=panel.locator("dialog[open]")
     await dialog.waitFor()
     if(id!=="locations"){
      await dialog.locator("[role=combobox]").click()
      await dialog.getByRole("option").first().waitFor()
      const last=dialog.getByRole("option").last()
      await last.scrollIntoViewIfNeeded()
      await last.click({trial:true})
      await dialog.getByRole("option").first().scrollIntoViewIfNeeded()
     }
     await page.evaluate(()=>document.fonts.ready)
     assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
     assert(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth+1))
     await page.screenshot({path:out+"/"+id+width+(dark?"-dark":"")+".jpg"})
     await dialog.locator(".icon").first().click()
     await dialog.waitFor({state:"hidden"})
    }
   }
   await page.close()
  }
  console.log("PASS 3 pages x 2 widths x 2 themes")
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
