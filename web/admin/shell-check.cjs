const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
const fs=require("node:fs")
async function check(){
 const dir=fs.mkdtempSync("bin/shell-")
 console.log(dir)
 const browser=await chromium.launch({executablePath:process.env.CARVANAK_TEST_CHROME})
 try{
 const page=await browser.newPage({baseURL:process.argv[2],storageState:process.argv[3],colorScheme:"dark"})
 page.setDefaultTimeout(7000)
 for(const width of [1440,390]){
  await page.setViewportSize({width,height:900})
  await page.goto("/admin#reference-ticketing")
  const toggle=page.locator("body>header button[aria-pressed]").first()
  for(const mode of ["light","dark","light"]){
   if(await toggle.getAttribute("aria-pressed")!==String(mode==="dark"))await toggle.click()
   const frame=page.frameLocator('#reference iframe[src*="mode='+mode+'"]')
   await frame.locator("."+mode+"-mode").first().waitFor({state:"attached"})
   await frame.getByText("Introduction",{exact:true}).first().waitFor({state:"attached"})
   const anchor=frame.locator('a[href*=close]').first()
   if(await anchor.isVisible())await anchor.click()
   else await anchor.evaluate(link=>link.click())
   const sample=frame.locator(".request-card").first()
   await sample.scrollIntoViewIfNeeded()
   await sample.locator("pre,code,.cm-line").first().waitFor()
   await page.waitForTimeout(320)
   const colors=await sample.evaluate(el=>{
     const ctx=document.createElement("canvas").getContext("2d")
     const rgb=color=>{
       ctx.clearRect(0,0,1,1)
       ctx.fillStyle=color
       ctx.fillRect(0,0,1,1)
       return [...ctx.getImageData(0,0,1,1).data]
     }
     const theme=node=>rgb(getComputedStyle(node).backgroundColor)
     const line=el.querySelector("pre,code,.cm-line")
     const stack=[]
     for(let current=line;current&&current!==el;current=current.parentElement)
       if(theme(current)[3]>200)stack.push(theme(current))
     return {panel:theme(el),stack,text:rgb(getComputedStyle(line).color)}
   })
   console.log("Request",colors)
   const isLight=c=>c[0]>150
   assert.equal(isLight(colors.panel),mode==="light")
   for(const c of colors.stack)assert.equal(isLight(c),mode==="light")
   assert.equal(isLight(colors.text),mode==="dark")
   await page.mouse.move(1,1)
   await page.screenshot({path:dir+"/"+width+mode+".jpg"})
   assert.equal(await frame.locator("body").evaluate(b=>getComputedStyle(b).colorScheme),mode)
   await page.mouse.move(1,1)
   console.log("PASS Scalar",width,mode)
  }
  const input=page.locator("header #workspace-search")
  await input.focus()
  const [header,search]=await input.evaluate(el=>{
    const rect=node=>{const {x,y,width,height}=node.getBoundingClientRect();return [x,y,width,height-parseFloat(getComputedStyle(node).borderBottomWidth)]}
    return [rect(el.closest("header")),rect(el.closest("label")),getComputedStyle(el).boxShadow]
  })
  console.log("header",header,search)
  const gap=header[0]+header[2]-search[0]-search[2]
  assert.ok(Math.abs(gap-10)<=1)
  assert.ok(Math.abs(header[1]+header[3]-search[1]-search[3]-gap)<=1)
  if(width>1050)assert.ok(Math.abs(search[1]-header[1]-gap)<=1)
  else assert.ok(Math.abs(search[0]-header[0]-gap)<=1)
  assert.equal(await input.evaluate(el=>getComputedStyle(el).boxShadow),"none")
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 }
 }finally{await browser.close()}
}
check().catch(e=>{console.error(e);process.exitCode=1})
