const assert = require("node:assert/strict")
module.exports = async (p,dir) => {
 const dialog=p.locator(".lab-dialog")
 const click=name=>p.getByRole("button",{name,exact:true}).click()
 const field=name=>dialog.getByLabel(name,{exact:true})
 const tab=name=>p.getByRole("tab",{name,exact:true}).click()
 const submit=async(method,status)=>{
  const response=p.waitForResponse(r=>r.url().includes("/api/CustomerCategory") && r.request().method()===method)
  await click(method==="DELETE"?"حذف":"ذخیره")
  const r=await response
  console.log("Category",method,r.status()); assert.equal(r.status(),status)
  await dialog.waitFor({state:"hidden"})
 }
 for(const theme of ["light","dark"]){
  await p.evaluate(m=>localStorage.setItem("admin-theme",m),theme)
  await p.reload()
  await tab("دسته‌بندی‌ها")
  await click("افزودن دسته")
  await click("ذخیره")
  await dialog.getByText("این فیلد را تکمیل کنید.").waitFor()
  await field("عنوان دسته").fill("آزمایشی")
  await field("کد دسته").fill("-1")
  await click("ذخیره")
  await dialog.getByText("کد باید عدد صحیح نامنفی باشد.").waitFor()
  await field("کد دسته").fill("۱۰")
  await p.waitForTimeout(300)
  await p.screenshot({path:dir+"/category-form-"+theme+".png"})
  await submit("POST",201)
  await click("ویرایش دسته آزمایشی")
  await field("عنوان دسته").fill("همکاران")
  await submit("PUT",204)
  await p.getByText("همکاران",{exact:true}).first().waitFor()
  const search=p.getByLabel("جست‌وجو در دسته‌بندی مشتریان").first()
  await search.fill("ناموجود")
  await p.getByText("همکاران",{exact:true}).first().waitFor({state:"hidden"})
  await search.fill("۱۰")
  await p.getByText("همکاران",{exact:true}).first().waitFor()
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await p.screenshot({path:dir+"/categories-"+theme+".png"})
  if(theme==="light"){
   await click("حذف دسته همکاران")
   await submit("DELETE",204)
   await p.getByText("همکاران",{exact:true}).first().waitFor({state:"hidden"})
  }
 }
 await tab("مشتریان")
}
