const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
const fs=require("node:fs")
async function run(){
 const baseURL=process.argv[2]
 assert.equal(new URL(baseURL).hostname,"127.0.0.1")
 const out=fs.mkdtempSync("bin/states-")
 console.log(out)
 const browser=await chromium.launch({executablePath:process.env.CARVANAK_TEST_CHROME})
 try{
 for(const width of [1440,1100]){
  const p=await browser.newPage({baseURL,storageState:process.argv[3],viewport:{width,height:900}})
  p.setDefaultTimeout(4500)
  await p.goto("/admin#orders")
  const bar=p.locator(".workbar")
  const toggle=p.locator(".nav-toggle"),theme=p.locator("body>header button[aria-pressed]").first()
  const current=bar.locator('a[href="#orders"]')
  await current.waitFor()
  await p.evaluate(()=>document.fonts.ready)
  const style=el=>el.evaluate(n=>{
    const s=getComputedStyle(n)
    return [s.backgroundColor,s.color,s.boxShadow,s.outlineStyle,s.borderWidth]
  })
  for(const mode of ["light","dark"]){
   if(await theme.getAttribute("aria-pressed")!==String(mode==="dark"))await theme.click()
   for(const state of ["open","closed"]){
    if(await toggle.getAttribute("aria-expanded")!==String(state==="open"))await toggle.click()
    await p.mouse.move(350,150)
    await p.waitForTimeout(320)
    const links=bar.locator('a:visible')
    const index=await links.evaluateAll(as=>as.findIndex(a=>a.hash==="#orders"))
    assert.ok(index>0)
    const prev=links.nth(index-1),next=links.nth(index+1)
    const before=await current.boundingBox(),normal=await style(current)
    await current.focus()
    await p.keyboard.press("Tab")
    await prev.hover()
    await p.waitForTimeout(150)
    assert.ok(await next.evaluate(n=>n.matches(":focus-visible")))
    const a=await prev.boundingBox(),b=await next.boundingBox()
    const gaps=[before.y-a.y-a.height,b.y-before.y-before.height]
    const shot=async label=>p.screenshot({path:out+"/"+label+"-"+state+"-"+mode+width+".png",clip:{x:width-(state==="open"?240:100),y:Math.max(0,a.y-15),width:state==="open"?240:100,height:b.y+b.height-a.y+30}})
    await shot("adjacent")
    const noMark=link=>link.evaluate(el=>getComputedStyle(el,"::before").content==="none")
    const plain=async link=>assert.deepEqual((await style(link)).slice(2),["none","none","0px"])
    const white=async()=>assert.equal(await current.locator("svg").evaluate(el=>getComputedStyle(el).color),"rgb(255, 255, 255)")
    assert.deepEqual(gaps,[6,6])
    assert.equal(await bar.locator("a[aria-current=page]").count(),1)
    assert.equal(await noMark(next),true)
    assert.equal(await noMark(prev),true)
    assert.notEqual((await style(prev))[0],(await style(next))[0])
    await plain(prev)
    await plain(next)
    await white()
    const focusColor=(await style(next))[0]
    await p.keyboard.press("Shift+Tab")
    assert.notEqual((await style(next))[0],focusColor)
    await current.hover()
    await p.waitForTimeout(150)
    await shot("current")
    assert.ok(await current.evaluate(el=>el.matches(":focus-visible")))
    assert.equal(await noMark(current),true)
    await white()
    await plain(current)
    assert.notEqual((await style(current))[0],normal[0])
    assert.equal((await style(current))[1],normal[1])
    console.log("PASS",width,mode,state,gaps)
    assert.deepEqual(await current.boundingBox(),before)
   }
  }
  await p.close()
 }
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
