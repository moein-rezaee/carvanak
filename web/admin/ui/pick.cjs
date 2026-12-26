// Exercise the visible combo instead of bypassing it through the form binding.
module.exports=async function pick(select,choice){
 const index=await select.evaluate((el,c)=>Array.from(el.options).findIndex((o,i)=>typeof c==="object"?c.index===i||c.label===o.label:c===o.value),choice)
 if(index<0)throw Error("Missing option "+JSON.stringify(choice))
 const wrapper=select.locator('xpath=ancestor::span[@class="choice"][1]')
 if(!await wrapper.count())return select.selectOption(choice)
 const input=wrapper.getByRole("combobox")
 await input.click()
 await wrapper.getByRole("option").nth(index).click()
}
