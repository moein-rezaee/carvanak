const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
const fs=require("node:fs")
async function run(){
 const [baseURL,storageState]=process.argv.slice(2)
 assert.equal(new URL(baseURL).hostname,"127.0.0.1")
 const out=fs.mkdtempSync("bin/scalar-")
 console.log(out)
 const browser=await chromium.launch({executablePath:process.env.CARVANAK_TEST_CHROME})
 try{
 const p=await browser.newPage({baseURL,storageState})
 p.setDefaultTimeout(7500)
 await p.goto("/admin#reference-ticketing")
 const toggle=p.locator("body>header button[aria-pressed]").first()
 for(const width of [1440,1100]){
  await p.setViewportSize({width,height:900})
  let step=0
  for(const mode of ["light","dark","light"]){
   if(await toggle.getAttribute("aria-pressed")!==String(mode==="dark"))await toggle.click()
   const frame=p.frameLocator('#reference iframe[src*="mode='+mode+'"]')
   const anchor=frame.locator('a[href*=close]').first()
   await anchor.evaluate(link=>link.click())
   const sample=frame.locator(".request-card").first()
   await sample.scrollIntoViewIfNeeded()
   const code=sample.locator("pre,code,.cm-line").first()
   await code.waitFor()
   await p.waitForTimeout(380)
   const suffix=mode+width+(++step===3?"-return":"")+".png"
   assert.equal(await frame.locator("html").getAttribute("lang"),"en")
   assert.equal(await frame.locator("html").getAttribute("dir"),"ltr")
   const picker=sample.locator("button").filter({hasText:/Shell Curl|Python Requests/}).first()
   if(await sample.locator("code.language-python").count()){
    await picker.click()
    await frame.getByText("Curl",{exact:true}).last().click()
    await sample.locator("code.language-curl").waitFor()
   }
   await sample.screenshot({path:out+"/card-"+suffix})
   const verify=async card=>{
    await card.locator("code.hljs").first().waitFor()
    const colors=await card.evaluate(el=>[el,el.querySelector(".request-editor-section")].map(node=>getComputedStyle(node).backgroundColor))
    for(const color of colors){
     const red=Number(color.match(/\d+/)[0])
     assert.ok(mode==="light"?red>220:red<65,color)
    }
   }
   await verify(sample)
   await picker.click()
   const python=frame.getByText("Requests",{exact:true}).last()
   await python.click()
   await sample.locator("code.language-python").waitFor()
   await verify(sample)
   await sample.screenshot({path:out+"/python-"+suffix})
   await frame.locator("a[href*=create]").first().evaluate(a=>a.click())
   const later=frame.locator(".request-card").filter({hasText:"my-tickets/create"}).first()
   await later.scrollIntoViewIfNeeded()
   await verify(later)
   await p.waitForTimeout(800)
   await later.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}))
   await p.waitForTimeout(260)
   assert.match(await later.innerText(),/my-tickets\/create/)
   await verify(later)
   await later.screenshot({path:out+"/lazy-"+suffix})
   console.log("PASS",suffix)
  }
 }
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
