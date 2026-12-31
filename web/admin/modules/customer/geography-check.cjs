const assert = require("node:assert/strict")
module.exports = async (p,dir) => {
 const dialog=p.locator(".lab-dialog")
 const click=name=>p.getByRole("button",{name,exact:true}).click()
 const field=name=>dialog.getByLabel(name,{exact:true})
 const tab=name=>p.getByRole("tab",{name,exact:true}).click()
 const choose=async(label,name)=>{
   await field(label).click()
   await field(label).fill(name.slice(0,2))
   await p.getByRole("option",{name,exact:true}).click()
 }
 const submit=async(kind,method,status)=>{
   const response=p.waitForResponse(r=>r.url().includes("/api/"+kind) && r.request().method()===method)
   await click(method==="DELETE"?"حذف":"ذخیره")
   const r=await response
   console.log(kind,method,r.status())
   assert.equal(r.status(),status)
   if(status===400){
     assert.equal((await r.json()).errorCode,"location_in_use")
     await dialog.getByRole("button",{name:"بستن"}).click()
   }
   await dialog.waitFor({state:"hidden"})
 }
 const shot=async label=>{
   await p.waitForTimeout(300)
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   await p.screenshot({path:dir+"/geo-"+label+".png"})
 }
 for(const theme of ["light","dark"]){
  await p.evaluate(m=>localStorage.setItem("admin-theme",m),theme)
  await p.setViewportSize({width:1440,height:940})
  await p.reload()
  await tab("جغرافیا")
  const extra=await p.request.post("/v1/api/Country",{headers:{"X-Carvanak":"1"},data:{name:"کانادا",isoCode:"CA"}})
  assert.equal(extra.status(),201)
  const {id}=await extra.json()
  const levels=[["Country","کشور","کشورها","ایران"],["Province","استان","استان‌ها","تهران"],["City","شهر","شهرها","ری"]]
  for(const [kind,title,plural,name] of levels){
    await tab(plural)
    await click("افزودن "+title)
    if(kind==="Country"){
      await click("ذخیره")
      await dialog.getByText("این فیلد را تکمیل کنید.").waitFor()
      await field("کد ISO کشور").fill("1!")
      await click("ذخیره")
      await dialog.getByText("کد کشور باید دو یا سه حرف انگلیسی باشد.").waitFor()
      await field("کد ISO کشور").fill("ir")
    }else{
      await choose("کشور","ایران")
      if(kind==="City"){
        await choose("استان","تهران")
        await choose("کشور","کانادا")
        await dialog.getByText("برای این کشور ابتدا یک استان ثبت کنید.").waitFor()
        assert.equal(await field("استان").inputValue(),"")
        await choose("کشور","ایران")
        await choose("استان","تهران")
      }
      else await field("کد استان").fill("01")
    }
    await field("نام "+title).fill(name+" نمونه")
    await shot(theme+"-"+kind+"-form")
    await submit(kind,"POST",201)
    await click("ویرایش "+title+" "+name+" نمونه")
    if(kind!=="Country") assert(await field("کشور").evaluate(el=>el.readOnly))
    await field("نام "+title).fill(name)
    await submit(kind,"PUT",204)
    await p.getByRole("button",{name:"ویرایش "+title+" "+name,exact:true}).waitFor()
    const search=p.getByLabel("جست‌وجو در "+plural).first()
    await search.fill("ناموجود")
    await p.getByText(name,{exact:true}).first().waitFor({state:"hidden"})
    await search.fill(name)
    await p.getByText(name,{exact:true}).first().waitFor()
    await shot(theme+"-"+kind+"-table")
  }
  assert.equal((await p.request.delete("/v1/api/Country/"+id,{headers:{"X-Carvanak":"1"}})).status(),204)
  for(const [i,[kind,title,plural,name]] of [levels[0],levels[1],...levels.slice().reverse()].entries()){
    await tab(plural)
    await click("حذف "+title+" "+name)
    await submit(kind,"DELETE",i<2?400:204)
  }
 }
 await tab("مشتریان")
}
