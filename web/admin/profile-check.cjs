// Only use an isolated copy. The test edits the signed-in operator's profile.
const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
const fs=require("node:fs")
async function run(){
 const baseURL=process.argv[2]
 assert.equal(new URL(baseURL).hostname,"127.0.0.1")
 assert.equal(process.env.DISPOSABLE_ADMIN_TEST,"1")
 const out=fs.mkdtempSync("bin/profile-")
 console.log(out)
 const browser=await chromium.launch({executablePath:process.env.CARVANAK_TEST_CHROME})
 try{
 const p=await browser.newPage({baseURL,storageState:process.argv[3]})
 p.setDefaultTimeout(5000)
 const card=p.locator(".account-nav"),profile=card.locator(".profile-button"),form=card.locator("form")
 const toggle=p.locator(".nav-toggle"),theme=p.locator("body>header button[aria-pressed]").first()
 const name="آوا رضایی",phone="۰۹۱۲۰۰۰۰۰۰۰"
 await p.goto("/admin#overview")
 await p.locator(".metrics").waitFor()
 const photo=await p.evaluate(()=>{
  const canvas=document.createElement("canvas")
  canvas.width=canvas.height=96
  const c=canvas.getContext("2d")
  c.fillStyle="#106a79";c.fillRect(0,0,96,96)
  c.fillStyle="#eefaff";c.beginPath();c.arc(48,35,18,0,7);c.arc(48,94,34,0,7);c.fill()
  return canvas.toDataURL().split(",")[1]
 })
 const save=async()=>{
  const response=p.waitForResponse(r=>r.url().endsWith("/admin/api/me")&&r.request().method()==="PUT")
  await form.locator(":scope > button").click()
  assert.equal((await response).status(),204)
  await form.waitFor({state:"hidden"})
 }
 await profile.click()
 await form.locator("input[autocomplete=name]").fill(name)
 await form.locator("input[type=tel]").fill(phone)
 if(await form.locator("img").count())await form.locator(".portrait-editor button").last().click()
 await save()
 for(const hasPhoto of [false,true]){
  if(hasPhoto){
   await profile.click()
   await form.locator("input[type=file]").setInputFiles({name:"test.png",mimeType:"image/png",buffer:Buffer.from(photo,"base64")})
   await form.locator("img").waitFor()
   await save()
  }
  await p.reload()
  await p.getByRole("button",{name:new RegExp(name)}).waitFor()
  assert.equal(await p.locator(".account-nav + .sign-out").count(),1)
  if(hasPhoto)await profile.locator("img").evaluate(img=>img.decode())
  for(const width of [1440,1100]){
   await p.setViewportSize({width,height:900})
   for(const mode of ["light","dark"]){
    if(await theme.getAttribute("aria-pressed")!==String(mode==="dark"))await theme.click()
    await p.waitForTimeout(300)
    const suffix=(hasPhoto?"photo":"empty")+"-"+mode+width+".png"
    await card.screenshot({path:out+"/card-"+suffix})
    await p.locator("body>header").screenshot({path:out+"/header-"+suffix})
    assert.ok(await p.locator(".admin-wordmark").evaluate(el=>el.previousElementSibling.matches(".nav-toggle") && el.offsetWidth>0))
    await profile.click()
    assert.equal(await form.locator("input[type=tel]").inputValue(),"09120000000")
    assert.match(await form.locator("input[type=email][readonly]").inputValue(),/@/)
    await card.locator("dialog").screenshot({path:out+"/edit-"+suffix})
    await p.keyboard.press("Escape")
    await toggle.click()
    await p.waitForTimeout(250)
    await card.screenshot({path:out+"/mini-"+suffix})
    await profile.focus();await p.keyboard.press("Enter");await form.waitFor();await p.keyboard.press("Escape")
    await toggle.click()
    console.log("captured",suffix)
   }
  }
 }
 await profile.click()
 await form.locator(".portrait-editor button").last().click()
 await save()
 await p.reload()
 await p.getByRole("button",{name:new RegExp(name)}).waitFor()
 assert.equal(await profile.locator("img").count(),0)
 console.log("PASS save, reload, delete")
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
