const { chromium } = require("playwright-core")
const assert = require("node:assert/strict")
async function run(){
 const baseURL=process.argv[2]
 assert.equal(new URL(baseURL).hostname,"127.0.0.1")
 const out=require("node:fs").mkdtempSync("bin/lists-")
 console.log(out)
 const browser=await chromium.launch({executablePath:process.env.CARVANAK_TEST_CHROME})
 try{
 for(const width of [1440,390]){
  const p=await browser.newPage({baseURL,storageState:process.argv[3],viewport:{width,height:900}})
  p.setDefaultTimeout(6000)
  async function shot(id){
   await p.evaluate(()=>document.fonts.ready)
   await p.waitForTimeout(300)
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id)
   await p.screenshot({path:out+"/"+id+width+".png"})
  }
  await p.goto("/admin#payments")
  const toggle=p.locator("#payments .server-filter")
  await toggle.click()
  const drawer=p.locator("dialog[open].ck-drawer")
  await shot("drawer")
  assert.ok((await drawer.boundingBox()).x<2)
  await drawer.locator("input:visible").last().fill("1")
  const response=p.waitForResponse(r=>/Payment/i.test(r.url())&&Array.from(new URL(r.url()).searchParams).some(([k,v])=>!k.startsWith("page")&&v==="1"))
  await drawer.locator("button[type=submit]").click()
  assert.ok((await response).ok())
  await toggle.click()
  await drawer.locator(".op-actions .link").click()
  await drawer.waitFor({state:"hidden"})
  await shot("payments")
  await p.goto("/admin#taxonomy")
  await p.locator("#taxonomy .dt").waitFor()
  await shot("taxonomy")
  await p.close()
  console.log("PASS",width)
 }
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
