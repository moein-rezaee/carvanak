const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
const fs=require("node:fs")
async function run(){
 const baseURL=process.argv[2]
 assert.equal(new URL(baseURL).hostname,"127.0.0.1")
 const out=fs.mkdtempSync("bin/header-")
 console.log(out)
 const browser=await chromium.launch({executablePath:process.env.CARVANAK_TEST_CHROME})
 try{
 for(const width of (process.env.DESKTOP_ONLY ? [1440,1100] : [1440,390])){
  const p=await browser.newPage({baseURL,storageState:process.argv[3],hasTouch:true,viewport:{width,height:900}})
  p.setDefaultTimeout(5000)
  await p.goto("/admin#overview")
  await p.locator(".metrics").waitFor()
  const input=p.locator("#workspace-search")
  const toggle=p.locator("body>header button[aria-pressed]").first()
  for(const mode of ["light","dark"]){
   if(await toggle.getAttribute("aria-pressed")!==String(mode==="dark"))await toggle.click()
   await p.evaluate(()=>document.fonts.ready)
   await p.waitForTimeout(300)
   assert.equal(await toggle.getAttribute("aria-pressed"),String(mode==="dark"))
   const shot=async(name,height)=>p.screenshot({path:out+"/"+name+"-"+mode+width+".png",clip:{x:0,y:0,width,height}})
   await shot("header",width===390?130:80)
   const measurements=await input.evaluate(el=>{
    const box=el.closest("label"),head=el.closest("header")
    const a=box.getBoundingClientRect(),b=head.getBoundingClientRect()
    const lum=color=>color.match(/[\d.]+/g).slice(0,3).reduce((s,c,i)=>{
     const n=c/255
     return s+[.2126,.7152,.0722][i]*(n<=.04045?n/12.92:((n+.055)/1.055)**2.4)
    },0)
    const x=lum(getComputedStyle(el,"::placeholder").color),y=lum(getComputedStyle(box).backgroundColor)
    return {contrast:(Math.max(x,y)+.05)/(Math.min(x,y)+.05),top:a.top-b.top,bottom:b.bottom-a.bottom-parseFloat(getComputedStyle(head).borderBottomWidth),left:a.left-b.left,right:b.right-a.right}
   })
   if(width>1050)for(const edge of ["top","right","bottom"])assert.equal(measurements[edge],10)
   console.log(width,mode,measurements)
   if(width>1050){
    await input.evaluate(el=>el.blur())
    await p.mouse.move(0,0)
    for(const state of ["rest","hover","focus"]){
     if(state==="hover")await input.hover()
     if(state==="focus")await input.focus()
     assert.ok(await input.evaluate(el=>[el,el.closest("label"),el.closest(".admin-search")].every(node=>{
      const s=getComputedStyle(node)
      return s.borderWidth==="0px"&&s.outlineStyle==="none"&&s.boxShadow==="none"
     })),state)
    }
   }
   const rect=await input.boundingBox()
   await input.fill("هیچ‌بخشی‌نیست")
   await p.locator(".search-empty").waitFor()
   await input.press("Enter")
   assert.ok(p.url().endsWith("#overview"))
   await input.press("Escape")
   await input.fill("م")
   const first=await input.getAttribute("aria-activedescendant")
   await input.press("ArrowDown")
   assert.notEqual(await input.getAttribute("aria-activedescendant"),first)
   await input.press("ArrowUp")
   assert.equal(await input.getAttribute("aria-activedescendant"),first)
   await input.fill("تيكت")
   assert.deepEqual(await input.boundingBox(),rect)
   assert.equal(await p.locator(".nav-drawer[open]").count(),0)
   await shot("results",width===390?275:180)
   if(width===390)await p.locator("#workspace-options [role=option]").first().tap()
   else await input.press("Enter")
   await p.locator("#support[open]").waitFor()
   assert.equal(await input.inputValue(),"")
   await p.goto("/admin#overview")
   assert.ok(measurements.contrast>=4.5)
   for(const gap of [measurements.right,measurements.bottom,width===390?measurements.left:measurements.top])assert.ok(Math.abs(gap-10)<=1)
   await p.waitForTimeout(100)
  }
  await p.close()
 }
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
