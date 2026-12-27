// Mutating test. Only use a disposable, isolated copy of the seeded pilot.
const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
const fs=require("node:fs")
async function run(){
 const baseURL=process.argv[2]
 assert.equal(new URL(baseURL).hostname,"127.0.0.1")
 assert.equal(process.env.DISPOSABLE_ADMIN_TEST,"1")
 const out=fs.mkdtempSync("bin/desk-")
 console.log(out)
 const browser=await chromium.launch({executablePath:process.env.CARVANAK_TEST_CHROME})
 try{
 const context=await browser.newContext({baseURL,storageState:process.argv[3]})
 context.setDefaultTimeout(7500)
 const page=async(width=1440)=>{
   const p=await context.newPage()
   require("./ui/evidence.cjs")(p)
   p.on("pageerror",e=>console.error(e.message))
   p.on("response",r=>{if(r.status()>=400)console.error(new URL(r.url()).pathname,r.status())})
   await p.setViewportSize({width,height:900})
   return p
 }
 const shot=async(p,id)=>{
  await p.evaluate(()=>document.fonts.ready)
  await p.waitForTimeout(280)
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id)
  await p.screenshot({path:out+"/"+id+".jpg"})
 }
 const room=async p=>{
  await p.goto("/admin#support")
  if(!await p.locator(".history").isVisible())await p.locator(".inbox aside button").first().click()
  await p.locator(".history article").first().waitFor()
 }
 const p=await page()
 const storage=async tab=>{
  await tab.goto("/admin#library")
  await tab.waitForFunction(()=>Number(document.querySelector("#library .media-space")?.dataset.bytes)>0)
  return Number(await tab.locator("#library .media-space").getAttribute("data-bytes"))
 }
 const admin=async data=>{
  const res=await context.request.post("/admin/api/team",{headers:{"X-Carvanak":"1"},data})
  assert.equal(res.status(),204,await res.text())
 }
 const directory=async()=>await (await context.request.get("/admin/api/team")).json()
 const seed=Date.now()
 const staff=async (scope,active)=>{
  const name=scope+seed+active
  await admin({role:{name,scopes:[scope]}})
  const roleId=(await directory()).roles.find(x=>x.name===name).id
  await admin({member:{email:name+"@example.org",roleId,active},password:require("node:crypto").randomUUID()})
  return (await directory()).members.find(x=>x.roleId===roleId)
 }
 const writer=await staff("ticketing.write",true)
 const reader=await staff("ticketing.read",true)
 const inactive=await staff("ticketing.write",false)
 const before=await storage(p)
 await room(p)
 const pick=require("./ui/pick.cjs")
 const route=async(action,delegate=false)=>{
   const response=p.waitForResponse(r=>r.url().endsWith("/tickets/"+action))
   const fresh=p.waitForResponse(r=>r.url().includes("/tickets/find?"))
   await p.locator(delegate?"[data-delegate]":action==="resolve"?"[data-resolve]":action==="triage"?"[data-triage]":"[data-assign]").click()
   await p.locator(".confirm-submit").click()
   assert.equal((await response).status(),204)
   return (await (await fresh).json()).ticket
 }
 await p.locator("[data-routing]").click()
 const choices=p.locator(".delegate select")
 await choices.waitFor({state:"attached"})
 await pick(choices,writer.id)
 for(const denied of [reader,inactive])assert.equal(await choices.locator('option[value="'+denied.id+'"]').count(),0)
 for(const width of [390,1440]){
   await p.setViewportSize({width,height:900})
   await p.screenshot({path:out+"/routing"+width+".png"})
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 }
 const delegated=await route("assign",true)
 assert.equal(delegated.assigneeId,writer.id)
 assert.ok(!delegated.assigneeName.includes("@"))
 await admin({member:{...writer,active:false}})
 for(const denied of [reader,inactive,writer]){
  const rejected=await context.request.post("/v1/api/tickets/assign",{headers:{"X-Carvanak":"1"},data:{id:delegated.id,assigneeId:denied.id}})
  assert.equal(rejected.status(),403)
 }
 console.log("PASS direct delegation, inactive, read-only and stale selection denied")
 await p.locator("[data-routing]").click()
 await route("release")
 await p.locator("[data-routing]").click()
 const assigned=await route("assign")
 assert.ok(assigned.assigneeId)
 await p.locator("[data-routing]").click()
 await pick(p.locator(".ticket-routing select[name=priority]"),"High")
 await pick(p.locator(".ticket-routing select[name=category]"),"Billing")
 const updated=await route("triage")
 assert.equal(updated.priority,"High")
 assert.equal(updated.category,"Billing")
 await p.locator("[data-routing]").click()
 assert.ok(!(await route("release")).assigneeId)
 await p.locator("[data-routing]").click()
 assert.equal((await route("resolve")).status,"Resolved")
 await p.locator(".chat-head").getByRole("button",{name:"بازگشایی"}).click()
 await p.locator(".confirm-submit").click()
 await p.locator(".chat-head").getByRole("button",{name:"بستن تیکت"}).waitFor()
 console.log("PASS assign, triage, release, resolve and reopen")
 await p.locator(".write-bar textarea").fill("آزمون بازیابی دو پیوست")
 await p.locator(".inbox input[multiple]").setInputFiles([7,1100000].map((n,i)=>({name:"part"+i+".txt",mimeType:"text/plain",buffer:Buffer.alloc(n,65+i)})))
 await p.route("**/tickets/upload?**",r=>r.request().url().includes("offset=1048576")?r.abort():r.continue())
 const broken=p.waitForRequest(r=>r.url().includes("offset=1048576"))
 await p.locator(".send-message").click()
 await broken
 await p.close()
 const next=await page(390)
 await room(next)
 await next.locator(".inbox .resume-media button").first().click()
 assert.equal(await next.locator(".queued-files button").count(),2)
 await shot(next,"draft390")
 const offsets=[]
 next.on("request",r=>{if(r.url().includes("part=append"))offsets.push(new URL(r.url()).searchParams.get("offset"))})
 const reply=next.waitForResponse(r=>r.url().endsWith("/tickets/reply"))
 await next.locator(".send-message").click()
 assert.equal((await reply).status(),200)
 assert.deepEqual(offsets,["1048576"])
 const msg=next.locator(".history article").last()
 await msg.getByText("آزمون بازیابی دو پیوست").waitFor()
 assert.equal(await msg.locator("a").count(),2)
 for(const [i,size] of [7,1100000].entries()){
  const res=await next.request.get(await msg.locator("a").nth(i).getAttribute("href"))
  assert.equal((await res.body()).length,size)
 }
 await next.reload()
 await next.locator(".inbox aside button").first().click()
 await next.locator(".write-bar textarea").waitFor()
 assert.equal(await next.locator(".resume-media").count(),0)
 for(const label of ["بستن تیکت","بازگشایی"]){
  const btn=next.locator(".chat-head").getByRole("button",{name:label})
  await btn.click()
  await next.locator(".confirm-submit").click()
  await btn.waitFor({state:"detached"})
 }
 console.log("PASS ticket resumed second attachment, downloaded both, closed and reopened")
 assert.equal(await storage(next),before+1100007)
 console.log("PASS private storage accounting")
 await next.close()
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
