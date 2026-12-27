// Run only against an isolated test session. Success revokes the session.
const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
const fs=require("node:fs")
async function run(){
 const baseURL=process.argv[2],storageState=process.argv[3]
 assert.equal(new URL(baseURL).hostname,"127.0.0.1")
 assert.equal(process.env.DISPOSABLE_ADMIN_TEST,"1")
 const out=fs.mkdtempSync("bin/logout-")
 console.log(out)
 const browser=await chromium.launch({executablePath:process.env.CARVANAK_TEST_CHROME})
 try{
 const p=await browser.newPage({baseURL,storageState})
 p.setDefaultTimeout(5000)
 const button=p.locator(".workbar .sign-out"),toggle=p.locator(".nav-toggle"),theme=p.locator("body>header button[aria-pressed]").first()
 await p.goto("/admin#overview")
 await p.locator(".metrics").waitFor()
 for(const width of [1440,1100]){
  await p.setViewportSize({width,height:900})
  for(const mode of ["light","dark"]){
   if(await theme.getAttribute("aria-pressed")!==String(mode==="dark"))await theme.click()
   for(const size of ["open","mini"]){
    await p.mouse.move(400,200)
    await p.waitForTimeout(300)
    const suffix=size+"-"+mode+width+".png"
    await button.screenshot({path:out+"/idle-"+suffix})
    await button.hover()
    await button.screenshot({path:out+"/hover-"+suffix})
    await p.keyboard.press("Shift+Tab")
    await button.focus()
    await button.screenshot({path:out+"/focus-"+suffix})
    await toggle.click()
   }
  }
 }
 if(process.argv[4]==="baseline")return
 await p.route("**/logout",r=>r.fulfill({status:503}),{times:1})
 await button.click()
 await p.locator(".logout-error").waitFor()
 assert.ok(await button.isEnabled())
 const res=p.waitForResponse(r=>r.url().endsWith("/logout"))
 await button.click()
 assert.equal((await res).status(),204)
 await p.waitForURL(baseURL+"/admin")
 await p.locator("input[type=password]").first().waitFor()
 const old=await browser.newContext({baseURL,storageState})
 assert.ok([401,403].includes((await old.request.get("/admin/api/me")).status()))
 console.log("PASS retry, admin login, revoked cookie")
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
