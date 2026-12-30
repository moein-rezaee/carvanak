const assert = require("node:assert/strict")
module.exports = async ({browser,base,credentials,dir}) => {
 const p=await browser.newPage({baseURL:base,viewport:{width:1440,height:900}})
 const errors=[]
 p.on("pageerror",e=>{errors.push(e.message);console.error(e.message)})
 p.setDefaultTimeout(7500)
 const post=async(path,data,status)=>{
 const r=await p.request.post(path,{data,headers:{"X-Carvanak":"1"}})
 assert.equal(r.status(),status,await r.text())
 }
 try{
 await post("/login",credentials,204)
 for(const id of ["users","accessmanager","customer"]){
 await p.goto("/admin#plugins")
 await p.locator('input[type=file]').setInputFiles(process.env.CARVANAK_TEST_PACKAGES+"/"+id+".zip")
 await Promise.all([p.waitForEvent("load",{timeout:30000}),p.getByRole("button",{name:"تأیید",exact:true}).click()])
 await p.locator('aside a[href="#'+id+'"]').waitFor()
 }
 await p.locator('aside a[href="#customer"]').click()
 await p.getByText("فهرست مشتریان",{exact:true}).first().waitFor()
 for(let i=0;i<12;i++)await post("/v1/api/RealCustomer",{firstName:["سارا","رضا","آرزو","مریم","رویا","آزاده","آوا","بهروز","امیر","پگاه","نادر","ندا"][i],lastName:"رضایی",phoneNumber:"091212345"+String(i).padStart(2,"0"),email:"sample"+i+"@example.org"},201)
 await post("/v1/api/LegalCustomer",{companyName:"شرکت نمونه"},201)
 for(const theme of ["light","dark"]){
 await p.evaluate(m=>localStorage.setItem("admin-theme",m),theme)
 await p.reload()
 await p.getByText("آرزو رضایی").first().waitFor()
 for(const width of [1440,1100]){
 await p.setViewportSize({width,height:900})
 await p.evaluate(()=>document.fonts.ready)
 await p.waitForTimeout(300)
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await p.screenshot({path:dir+"/customers-"+theme+"-"+width+".png"})
 }}
 const click=name=>p.getByRole("button",{name,exact:true}).click()
 await click("بعدی")
 await p.getByText("آرزو رضایی").first().waitFor({state:"hidden"})
 await click("فیلتر")
 await p.locator("[role=dialog] [role=combobox]:visible").click()
 await p.getByRole("option",{name:"حقوقی"}).click()
 await p.keyboard.press("Escape")
 await click("اعمال فیلتر")
 await p.getByText("شرکت نمونه",{exact:true}).first().waitFor()
 await p.getByRole("button",{name:/^فیلتر/}).first().click()
 await click("پاک کردن همه")
 await p.getByText("آرزو رضایی").first().waitFor()
 await p.getByLabel("جست‌وجو در فهرست مشتریان").first().fill("۰۹۱۲۱۲۳۴۵۰۰")
 await p.getByText("09121234500",{exact:true}).first().waitFor()
 await p.getByText("رضا رضایی",{exact:true}).first().waitFor({state:"hidden"})
 await p.getByLabel("جست‌وجو در فهرست مشتریان").first().fill("شرکت")
 await p.getByText("شرکت نمونه",{exact:true}).first().waitFor()
 const roles="/admin/api/modules/accessmanager/roles", path="/v1/api/Customer/Paged"
 const email="staff@example.org", password=require("node:crypto").randomUUID()
 const name="مشاهده مشتریان"
 await post(roles,{name,scopes:["plugin.customer.customer-getpaged"]},204)
 const role=(await (await p.request.get(roles)).json()).roles[0]
 await post("/admin/api/modules/users/members",{email,password,confirmation:password,firstName:"مینا",lastName:"کریمی",phone:"09122223344",nextRole:role.id},204)
 const staff=await browser.newPage({baseURL:base})
 staff.setDefaultTimeout(7500)
 const headers={"X-Carvanak":"1"}
 const login=async()=>assert.equal((await staff.request.post("/login",{headers,data:{email,password}})).status(),204)
 await login()
 assert.equal((await staff.request.get(path)).status(),200)
 assert.equal((await staff.request.post("/v1/api/RealCustomer",{headers,data:{firstName:"تست"}})).status(),403)
 await staff.goto("/admin#customer")
 await staff.getByText("آرزو رضایی").first().waitFor()
 assert.equal((await p.request.put(roles+"/"+role.id,{headers,data:{name,scopes:["plugin.customer.customer-getbyid"]}})).status(),204)
 assert([401,403].includes((await staff.request.get(path)).status()))
 await login()
 assert.equal((await staff.request.get(path)).status(),403)
 await staff.goto("/admin")
 await staff.locator("aside").waitFor()
 assert.equal(await staff.locator('aside a[href="#customer"]').count(),0)
 await p.locator("aside").getByText("مدیریت مشتریان",{exact:true}).waitFor()
 await p.setViewportSize({width:1600,height:1000})
 for(const theme of ["light","dark"]){
 await p.evaluate(m=>localStorage.setItem("admin-theme",m),theme)
 await p.goto("/admin#customer")
 await p.reload()
 await click("مستندات توسعه")
 const docs=p.frameLocator('iframe[title="مستندات توسعه"]')
 await docs.getByText("Individuals",{exact:true}).first().waitFor({state:"attached",timeout:15000})
 await p.waitForTimeout(600)
 await p.screenshot({path:dir+"/customer-docs-"+theme+".png"})
 }
 assert.deepEqual(errors,[])
 console.log("Customer panel acceptance passed")
 }catch(e){console.error((await p.locator("body").innerText()).slice(0,800));throw e}
}
