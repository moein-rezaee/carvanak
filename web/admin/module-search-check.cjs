const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
const fs=require("node:fs")
async function run(){
 const [baseURL,storageState,stage]=process.argv.slice(2)
 assert.equal(new URL(baseURL).hostname,"127.0.0.1")
 const out=fs.mkdtempSync("bin/search-")
 console.log(out)
 const browser=await chromium.launch({executablePath:process.env.CARVANAK_TEST_CHROME})
 try{
 const p=await browser.newPage({baseURL,storageState})
 p.setDefaultTimeout(5000)
 await p.goto("/admin#registry")
 const toggle=p.locator("body>header button[aria-pressed]").first()
 const grid=p.locator("#registry"),box=grid.locator(".dt-primary .ck-search"),input=box.locator("input")
 const rows=grid.locator("tbody tr")
 await input.waitFor()
 const total=await rows.count()
 const restored=async()=>rows.nth(total-1).waitFor()
 for(const width of [1440,1100]){
  await p.setViewportSize({width,height:900})
  for(const mode of ["light","dark"]){
   if(await toggle.getAttribute("aria-pressed")!==String(mode==="dark"))await toggle.click()
   const suffix=mode+width+".png"
   await input.evaluate(el=>el.blur())
   await p.mouse.move(0,0)
   await checkField()
   await input.hover()
   await checkField()
   await input.focus()
   await checkField()
   async function checkField(){
    if(stage!=="after")return
    for(const el of [box,input])assert.ok(await el.evaluate(node=>{
     const s=getComputedStyle(node)
     return s.outlineStyle==="none" && s.borderWidth==="0px" && s.boxShadow==="none"
    }))
   }
   await input.fill("موجودي و قيمت گذاري")
   await input.press("Enter")
   await rows.nth(1).waitFor({state:"hidden"})
   assert.match(await rows.first().innerText(),/کاتالوگ/)
   if(stage==="after"){
    const rgb=await box.evaluate(el=>(()=>{const ctx=document.createElement("canvas").getContext("2d");ctx.fillStyle=getComputedStyle(el).backgroundColor;ctx.fillRect(0,0,1,1);return Array.from(ctx.getImageData(0,0,1,1).data.slice(0,3))})())
    assert.ok(Math.max(...rgb)-Math.min(...rgb)<16,"neutral field focus")
   }
   await grid.locator(".dt-primary").screenshot({path:out+"/bar-"+suffix})
   await input.press("Escape")
   await restored()
   await input.fill("zz-unknown")
   await grid.locator(".dt-message").waitFor()
   await grid.locator(".dt-message").screenshot({path:out+"/empty-"+suffix})
   if(stage==="after"){
    await box.getByRole("button").click()
    assert.ok(await input.evaluate(el=>document.activeElement===el))
   }else await input.press("Escape")
   await restored()
   console.log("PASS",mode,width)
  }
 }
 const size=grid.locator(".page-size input")
 await size.press("Home")
 await size.press("Enter")
 await grid.getByRole("button",{name:"بعدی",exact:true}).click()
 await input.fill("موجودي و قيمت گذاري")
 await input.press("Enter")
 await rows.nth(1).waitFor({state:"hidden"})
 assert.match(await rows.first().innerText(),/کاتالوگ/)
 await input.press("Escape")
 await rows.nth(9).waitFor()
 assert.ok(await grid.getByRole("button",{name:"بعدی",exact:true}).isEnabled())
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
