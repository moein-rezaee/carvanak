const assert=require("node:assert/strict")
const {randomUUID}=require("node:crypto")
module.exports=async({browser,base,credentials,dir})=>{
 const p=await browser.newPage({baseURL:base,viewport:{width:1440,height:900}})
 const errors=[]
 p.on("pageerror",e=>errors.push(e.message))
 p.setDefaultTimeout(6500)
 const roles="/admin/api/modules/accessmanager/roles",users="/admin/api/modules/users/members"
 const call=async(page,path,status,method="GET",data)=>{
 const r=await page.request.fetch(path,{method,data,headers:{"X-Carvanak":"1","Content-Type":"application/json"}})
 assert.equal(r.status(),status,method+" "+path+" got "+r.status())
 if(status===200)return r.json()
 }
 const shot=async(name)=>{await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({path:dir+"/"+name+".png"})}
 const button=(name)=>p.getByRole("button",{name,exact:true})
 const install=async id=>{
 await p.goto("/admin#plugins")
 await p.locator('input[type=file]').setInputFiles((process.env.CARVANAK_TEST_PACKAGES||"bin")+"/"+id+".zip")
 await Promise.all([p.waitForEvent("load",{timeout:30000}),button("تأیید").click()])
 await p.locator('aside a[href="#'+id+'"]').waitFor()
 }
 try{
 await call(p,"/login",204,"POST",credentials)
 await install("users");await install("accessmanager")
 await p.goto("/admin#accessmanager")
 await button("افزودن نقش").click()
 await p.getByLabel("نام نقش").fill("اپراتور")
 await p.locator(".role-keys .lab-choice").filter({hasText:"مشاهده"}).click()
 await button("ذخیره").click()
 await button("اپراتور").waitFor()
 const read="plugin.users.read",profile="plugin.users.profile"
 const row=(await call(p,roles,200)).roles[0]
 assert.deepEqual(row.scopes,[read])
 const rolePath=roles+"/"+row.id
 for(const scopes of [[],[read,read],["owner"],["plugin.users.unknown"]])await call(p,roles,400,"POST",{name:"نامعتبر",scopes})
 await call(p,roles,409,"POST",{name:row.name,scopes:[read]})
 const email="operator@example.org",password=randomUUID()
 await call(p,users,204,"POST",{email,password,confirmation:password,firstName:"مینا",lastName:"کریمی",phone:"09122223344",nextRole:row.id})
 await call(p,rolePath,409,"DELETE")
 assert.equal((await call(p,roles,200)).roles[0].members,1)
 for(const theme of ["light","dark"]){
 await p.evaluate(m=>localStorage.setItem("admin-theme",m),theme)
 await p.reload()
 await button("اپراتور").waitFor();await shot("roles-"+theme)
 await button("ویرایش نقش اپراتور").click()
 await p.locator(".role-keys").waitFor();const tops=await p.locator(".role-keys [role=checkbox]").evaluateAll(nodes=>nodes.map(el=>el.getBoundingClientRect().top))
 assert.ok(tops.length>=3 && Math.abs(tops[0]-tops[2])<1 && tops[1]>tops[0])
 await shot("matrix-"+theme)
 const aligned=await p.locator(".role-keys").evaluate(grid=>{
  grid.dir="ltr"
  const [a,b,c]=Array.from(grid.querySelectorAll('[role=checkbox]'),el=>el.getBoundingClientRect())
  grid.removeAttribute("dir")
  return Math.abs(a.top-c.top)<1 && a.left<c.left && b.top>a.top
 })
 assert.ok(aligned)
 await button("انصراف").click()
 const doc=await call(p,"/admin/docs/accessmanager/openapi.json?reference="+theme,200)
 assert.equal(Object.keys(doc.paths).length,2)
 }
 const staff=await browser.newPage({baseURL:base})
 await call(staff,"/login",204,"POST",{email,password})
 await staff.goto("/admin#users")
 await staff.locator("main h1").waitFor()
 assert.equal(await staff.locator('aside a[href="#accessmanager"]').count(),0)
 assert.equal(await staff.locator('aside a[href="#users"]').count(),1)
 await call(staff,roles,403);await call(staff,roles,403,"POST",{name:"X",scopes:[read]})
 await call(staff,"/admin/docs/accessmanager/openapi.json",403)
 await call(staff,users,200)
 await call(staff,users,403,"POST",{})
 const spec=await call(staff,"/admin/docs/users/openapi.json",200)
 assert.equal(spec.paths[users].post,undefined)
 await call(staff,users+"/owner",403,"PATCH",{name:"X",phone:""})
 await call(p,rolePath,204,"PUT",{name:"ویرایشگر",scopes:[read,profile]})
 await call(staff,users+"/owner",403,"PATCH",{name:"X",phone:""})
 await call(p,rolePath,204,"PUT",{name:"اپراتور",scopes:[read]})
 assert.equal((await call(staff,"/admin/docs/users/openapi.json",200)).paths[users+"/{id}"].patch,undefined)
 await call(p,roles,204,"POST",{name:"موقت",scopes:[read]})
 const temp=(await call(p,roles,200)).roles.find(r=>r.name==="موقت")
 const operator=(await call(p,users,200)).rows.find(r=>r.email===email)
 const assign=async(roleId,nextRole)=>call(p,users+"/"+operator.id+"/role",204,"POST",{roleId,status:"active",nextRole})
 await assign(row.id,temp.id)
 await call(staff,users,401)
 await call(staff,"/login",204,"POST",{email,password})
 await call(p,rolePath,204,"PUT",{name:"اپراتور",scopes:[read,profile]})
 await call(staff,users,200)
 assert.equal((await call(staff,"/admin/docs/users/openapi.json",200)).paths[users+"/{id}"].patch,undefined)
 await assign(temp.id,row.id)
 await call(staff,users,401)
 await call(staff,"/login",204,"POST",{email,password})
 await call(p,roles+"/"+temp.id,204,"DELETE")
 const other="second@example.org"
 await call(p,users,204,"POST",{email:other,password,confirmation:password,firstName:"مریم",lastName:"محمدی",phone:"09122223345",nextRole:row.id})
 const target=(await call(p,users,200)).rows.find(r=>r.email===other)
 const patch={roleId:row.id,status:"active",name:"مریم رضایی",phone:"09122223345"}
 await call(staff,users+"/"+operator.id,403,"PATCH",patch)
 await call(staff,users+"/"+target.id,204,"PATCH",patch)
 await call(p,rolePath,204,"PUT",{name:"اپراتور",scopes:[read]})
 await call(staff,users+"/"+target.id,403,"PATCH",patch)
 await p.goto("/admin#plugins")
 for(const action of ["disable","uninstall"]){
 await p.locator('[data-package="accessmanager"] [data-command="'+action+'"]').click()
 await Promise.all([p.waitForEvent("load"),button("تأیید").click()])
 await call(p,roles,404);await call(staff,users,200)
 }
 await install("accessmanager")
 assert.equal((await call(p,roles,200)).roles[0].id,row.id)
 await staff.close()
 assert.deepEqual(errors,[])
 console.log("PASS access lifecycle, role matrix, Users, revocation and both themes")
 }catch(e){await shot("failure");console.log(errors);throw e}
}
