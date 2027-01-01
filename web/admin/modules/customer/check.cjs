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
 for(const id of ["users","accessmanager","customer","party"]){
 await p.goto("/admin#plugins")
 await p.locator('input[type=file]').setInputFiles(process.env.CARVANAK_TEST_PACKAGES+"/"+id+".zip")
 await Promise.all([p.waitForEvent("load",{timeout:30000}),p.getByRole("button",{name:"تأیید",exact:true}).click()])
 if(id!=='party') await p.locator('aside a[href="#'+id+'"]').waitFor()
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
 await require("./geography-check.cjs")(p,dir)
 await require("./categories-check.cjs")(p,dir)
 await require("./forms-check.cjs")(p,dir)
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
 assert.equal(await staff.getByRole("button",{name:/افزودن مشتری|ویرایش مشتری/}).count(),0)
 const grant=async scopes=>{
  assert.equal((await p.request.put(roles+"/"+role.id,{headers,data:{name,scopes:["plugin.customer.customer-getpaged",...scopes]}})).status(),204)
  await login()
  await staff.reload()
  await staff.getByText("آرزو رضایی").first().waitFor()
 }
 const geo=async()=>staff.getByRole("tab",{name:"جغرافیا",exact:true}).click()
 await geo()
 assert.equal(await staff.getByRole("tab",{name:"کشورها"}).count(),0)
 assert.equal(await staff.getByRole("button",{name:"افزودن استان"}).count(),0)
 await grant(["plugin.customer.country-getpaged","plugin.customer.province-create"])
 await geo()
 await staff.getByRole("tab",{name:"کشورها"}).waitFor()
 assert.equal(await staff.getByRole("button",{name:"افزودن کشور"}).count(),0)
 await staff.getByRole("tab",{name:"استان‌ها"}).click()
 await staff.getByRole("button",{name:"افزودن استان"}).click()
 await staff.locator(".lab-dialog").getByLabel("کشور",{exact:true}).click()
 await staff.getByRole("option",{name:"ایران",exact:true}).click()
 await staff.getByRole("button",{name:"بستن",exact:true}).click()
 await staff.getByRole("tab",{name:"شهرها"}).click()
 assert.equal(await staff.getByRole("button",{name:"افزودن شهر"}).count(),0)
 const directory="/v1/api/CustomerCategory"
 const category=(await (await p.request.get(directory)).json()).find(x=>x.title==="همکاران")
 const linked=await p.request.delete(directory+"/"+category.id,{headers})
 assert.equal(linked.status(),409)
 assert.equal((await linked.json()).errorCode,"category_in_use")
 for(const action of ["create","update","delete"]){
  await grant(["plugin.customer.category-"+action])
  await staff.getByRole("tab",{name:"دسته‌بندی‌ها"}).click()
  await staff.getByText("همکاران",{exact:true}).first().waitFor()
  for(const [key,label] of [["create","افزودن دسته"],["update","ویرایش دسته همکاران"],["delete","حذف دسته همکاران"]]){
   assert.equal(await staff.getByRole("button",{name:label,exact:true}).count(),Number(key===action))
  }
  assert.equal((await staff.request.delete(directory+"/"+category.id,{headers})).status(),action==="delete"?409:403)
 }
 const sample=async term=>(await (await staff.request.get(path+"?search="+encodeURIComponent(term))).json()).items[0]
 const individual=await sample("آرزو")
 const company=await sample("شرکت نمونه")
 for(const [allow,deny,record,blocked] of [["RealCustomer","LegalCustomer",individual,company],["LegalCustomer","RealCustomer",company,individual]]){
  await grant(["plugin.customer."+allow.toLowerCase()+"-create","plugin.customer."+allow.toLowerCase()+"-update"])
  const person=allow==="RealCustomer"
  await staff.getByRole("button",{name:"افزودن مشتری"}).click()
  const modal=staff.locator(".lab-dialog")
  await modal.getByLabel(person?"نام":"نام شرکت",{exact:true}).waitFor()
  assert.equal(await modal.getByLabel("نوع مشتری").count(),0)
  await modal.getByRole("button",{name:"بستن"}).click()
  const form=person?{firstName:"شبنم"}:{companyName:"شرکت تست مجوز"}
  const other=person?{companyName:"ممنوع"}:{firstName:"ممنوع"}
  const write=(method,kind,suffix,data)=>staff.request.fetch("/v1/api/"+kind+suffix,{method,headers,data})
  assert.equal((await write("POST",allow,"",{...form,contacts:{phones:{before:[],after:[]}}})).status(),403)
  assert.equal((await write("POST",allow,"",form)).status(),201)
  assert.equal((await write("POST",deny,"",other)).status(),403)
  assert.equal((await write("PUT",allow,"/"+record.id,person?{firstName:"آرزو",lastName:"رضایی"}:{companyName:"شرکت نمونه"})).status(),204)
  assert.equal((await write("PUT",deny,"/"+blocked.id,other)).status(),403)
 }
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
 const uuid=require("node:crypto").randomUUID
 const partyId=uuid(),ph=uuid(),ad=uuid()
 await post("/api/v1/extensions/party/create",{id:partyId,kind:"person",officialName:"آرزو حقیقی",profile:{phones:[{id:ph,number:"09124445566"}],primaryPhoneId:ph,addresses:[{id:ad,address:"مقصد نمونه",postalCode:"1234567890"}],primaryAddressId:ad}},200)
 const member=(await (await p.request.get("/admin/api/modules/users/members")).json()).rows.find(x=>x.email===email)
 const refs="/api/v1/plugins/references/"
 for(const [module,id] of [["users",member.id],["customer",individual.id]]){
   for(const query of ["","?reference=dark","?reference=light"]){
     const spec=await (await p.request.get("/admin/docs/"+module+"/openapi.json"+query)).json()
     const links=spec.paths[refs+module]
     assert.equal(links.post.summary,"ReadLinks")
     assert.equal(links.put.summary,"ChangeLink")
     for(const op of [links.post,links.put]){
       assert(op.responses[200].content["application/json"].example)
       for(const status of [400,401,403,404,409,503])assert(op.responses[status].content["application/problem+json"].example.messageFa)
     }
   }
   const data={id,partyId,requestId:uuid(),expectedVersion:0}
   const send=async (page,body)=>page.request.put(refs+module,{headers,data:body})
   assert([401,403].includes((await send(staff,data)).status()))
   const result=await send(p,data)
   assert.equal(result.status(),200,await result.text())
   assert.equal((await send(p,data)).status(),200)
   assert.equal((await send(p,{...data,requestId:uuid()})).status(),409)
   if(module==="customer")assert.equal((await send(p,{...data,id:company.id,requestId:uuid()})).status(),409)
   for(const theme of ["light","dark"]){
     await p.evaluate(m=>localStorage.setItem("admin-theme",m),theme)
     await p.goto("/admin#"+module)
     await p.reload()
     if(module==="customer") await p.getByLabel("جست‌وجو در فهرست مشتریان").first().fill("آرزو")
     await p.getByText(/· متصل/).first().waitFor()
     await p.getByRole("button",{name:module==="users"?/^ویرایش(?!.*مالک)/:/ویرایش.*آرزو/}).first().click()
     await p.locator(".party-reference").getByText("آرزو حقیقی").waitFor()
     const picker=async (label,option)=>{
       await click("انتخاب "+label+" از اشخاص")
       await p.getByRole("combobox",{name:"انتخاب "+label+" از اشخاص"}).click()
       await p.getByRole("option",{name:option}).first().click()
     }
     const phone=p.locator(".lab-dialog input[type=tel]").first()
     if(module==="users")assert.equal(await phone.inputValue(),"09122223344")
     else assert.equal(await phone.count(),0)
     await picker("تلفن","09124445566")
     assert.equal(await phone.inputValue(),"09124445566")
     if(module==="customer"){
       await picker("نشانی","مقصد نمونه")
       assert.equal(await p.getByLabel("نشانی ۱",{exact:true}).inputValue(),"مقصد نمونه")
     }
     await p.waitForTimeout(300)
     await p.screenshot({path:dir+"/party-"+module+"-"+theme+".png"})
   }
   await p.getByRole("button",{name:"قطع پیوند"}).click()
   await p.getByLabel("جست‌وجوی نام رسمی").fill("آرزو حقیقی")
   await p.getByRole("option",{name:/آرزو حقیقی/}).first().click()
   await click("اتصال به شخص")
   await p.locator(".party-reference").getByText("آرزو حقیقی",{exact:true}).waitFor()
   const saved=p.waitForResponse(r=>r.request().method()===(module==="customer"?"PUT":"PATCH")&&r.url().endsWith("/"+id))
   await click("ذخیره")
   assert.equal((await saved).status(),204)
   await p.locator(".lab-dialog").waitFor({state:"hidden"})
 }
 const toggle=async action=>{
   const api="/api/v1/plugins"
   const state=await (await p.request.get(api)).json()
   await post(api,{action,id:"party",version:state.packages.find(r=>r.id==="party").version,revision:state.revision},200)
 }
 await toggle("disable")
 for(const module of ["customer","users"]){
   await p.goto("/admin#"+module)
   await p.reload()
   if(module==="customer")await p.getByLabel("جست‌وجو در فهرست مشتریان").first().fill("آرزو")
   await p.getByRole("button",{name:module==="users"?/^ویرایش(?!.*مالک)/:/ویرایش.*آرزو/}).first().click()
   const phone=p.locator(".lab-dialog input[type=tel]").first()
   await phone.waitFor()
   assert.equal(await phone.inputValue(),"09124445566")
   assert.equal(await p.getByText("انتخاب تلفن از اشخاص").count(),0)
   if(module==="customer")assert.equal(await p.getByLabel("نشانی ۱",{exact:true}).inputValue(),"مقصد نمونه")
   await phone.fill("09124445567")
   await click("ذخیره")
   await p.locator(".lab-dialog").waitFor({state:"hidden"})
 }
 await toggle("enable")
 const remote=await (await p.request.post("/api/v1/extensions/party/read",{headers,data:{id:partyId}})).json()
 assert.equal(remote.profile.phones[0].number,"09124445566")
 assert.equal((await (await p.request.get("/admin/api/modules/users/members")).json()).rows.find(x=>x.email===email).phone,"09124445567")
 const updated=await (await p.request.get(path+"?search="+encodeURIComponent("آرزو"))).json()
 assert.equal(updated.items[0].phones[0].number,"09124445567")
 assert.deepEqual(errors,[])
 console.log("Customer panel acceptance passed")
 }catch(e){console.error((await p.locator("body").innerText()).slice(0,800));throw e}
}
