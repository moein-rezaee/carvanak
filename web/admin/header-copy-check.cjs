const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
const fs=require("node:fs")
async function run(){
 const [baseURL,storageState,stage]=process.argv.slice(2)
 assert.equal(new URL(baseURL).hostname,"127.0.0.1")
 const out=fs.mkdtempSync("bin/header-copy-")
 console.log(out)
 const browser=await chromium.launch({executablePath:process.env.CARVANAK_TEST_CHROME})
 try{
 const p=await browser.newPage({baseURL,storageState,permissions:["clipboard-read","clipboard-write"]})
 p.setDefaultTimeout(4500)
 let n=1
 await p.route("**/checkout/api/moderation",r=>r.fulfill({json:{reviews:Array.from({length:n},(_,i)=>({id:"badge"+i,text:"test"}))}}))
 await p.route("**/checkout/api/ratings/pending",r=>r.fulfill({json:[]}))
 const theme=p.locator("body>header button[aria-pressed]").first(),badge=p.locator(".head-queue summary small")
 for(const width of [1440,1100]){
  await p.setViewportSize({width,height:900})
  for(const mode of ["light","dark"]){
   n=width===1440?1:27
   await p.goto("/admin#products")
   await p.reload()
   if(await theme.getAttribute("aria-pressed")!==String(mode==="dark"))await theme.click()
   await badge.getByText(n.toLocaleString("fa"),{exact:true}).waitFor()
   await p.mouse.move(450,450)
   const suffix=mode+width+".png"
   await p.screenshot({path:out+"/bell-"+suffix,clip:{x:0,y:0,width:160,height:65}})
   if(stage!=="before"){
    const b=await badge.boundingBox()
    assert.equal(b.width,b.height)
    assert.equal(await badge.evaluate(e=>getComputedStyle(e).borderRadius),"50%")
   }
   const a=p.locator('.page-tools a[href$="/openapi.json"]')
   await a.waitFor()
   await a.hover()
   const box=await a.boundingBox()
   const clip={x:Math.max(0,box.x-14),y:box.y-6,width:360,height:95}
   await p.screenshot({path:out+"/copy-"+suffix,clip})
   if(stage!=="after")continue
   const url=p.url(),expected=await a.evaluate(e=>e.href)
   await a.press("Enter")
   await p.locator('[data-copied]').waitFor()
   assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),expected)
   assert.equal(p.url(),url)
   await p.screenshot({path:out+"/ok-"+suffix,clip})
   await p.evaluate(()=>Object.defineProperty(navigator,"clipboard",{configurable:true,value:undefined}))
   await a.click()
   const field=p.locator(".copy-fallback input")
   assert.equal(await field.inputValue(),expected)
   await p.locator(".copy-fallback").screenshot({path:out+"/fallback-"+suffix})
   await p.keyboard.press("Escape")
   await p.evaluate(()=>delete navigator.clipboard)
   n=123
   await p.goto("/admin#registry")
   await p.reload()
   await badge.getByText(n.toLocaleString("fa"),{exact:true}).waitFor()
   const large=await badge.boundingBox()
   assert.equal(large.width,large.height)
   await p.screenshot({path:out+"/large-"+suffix,clip:{x:0,y:0,width:160,height:65}})
   const moduleLink=p.locator('#registry a[href$="/openapi.json"]').first()
   await moduleLink.click()
   await p.locator("#registry [data-copied]").waitFor()
   assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),await moduleLink.evaluate(el=>el.href))
   assert.equal(new URL(p.url()).hash,"#registry")
   await moduleLink.screenshot({path:out+"/module-"+suffix})
  }
 }
 console.log("PASS",stage)
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
