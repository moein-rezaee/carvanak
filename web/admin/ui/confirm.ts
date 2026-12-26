import {createApp,h} from "vue"
import Overlay from "./Overlay.vue"
import Button from "./Button.vue"

export function ask(message:string, destructive=true):Promise<boolean>{
 const fa=document.documentElement.lang==="fa"
 const trigger=document.activeElement
 const host=document.createElement("div")
 document.body.append(host)
 return new Promise(resolve=>{
   let done=false
   function finish(answer:boolean){
     if(done)return
     done=true
     window.removeEventListener("hashchange",cancel)
     app.unmount()
     host.remove()
     if(trigger instanceof HTMLElement)trigger.focus()
     resolve(answer)
   }
   const cancel=()=>finish(false)
   const app=createApp({render:()=>h(Overlay,{
     title:destructive?(fa?"تأیید حذف":"Confirm deletion"):(fa?"تأیید تغییرات":"Confirm changes"),
     modelValue:true,"onUpdate:modelValue":cancel,class:"confirm-action"
   },()=>[h("p",{dir:"auto"},message),h("div",{class:"confirm-buttons"},[
     h(Button,{variant:"outline",onClick:cancel},()=>fa?"انصراف":"Cancel"),
     h(Button,{tone:destructive?"danger":"primary",class:"confirm-submit",onClick:()=>finish(true)},()=>fa?"تأیید":"Confirm")
   ])])})
   window.addEventListener("hashchange",cancel)
   app.mount(host)
 })
}
