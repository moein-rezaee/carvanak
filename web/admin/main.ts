import {adminHints} from "./ui/adminHints"
import StaffCard from "./StaffCard.vue"
import './operations.css'
import {workspace} from './ui/workspace'
import ModuleGrid from './ModuleGrid.vue'
import {mountPages} from './pages'
import {createApp,h,ref} from 'vue'
const {mode,unit,name}=document.body.dataset
const setup=mode==='setup',admin=mode==='admin'
const lang=ref(document.documentElement.lang)
const t=(fa:string,en:string)=>lang.value==='fa'?fa:en
const error=ref(''), busy=ref(false)
const item=()=>({Color:'',Size:'',Price:0,Stock:0})
const rows=ref([item()])
const prices=ref(unit||'IRT')
function input(label:string,key:string,type='text',extra={}){
 return h('label',[label,h('input',{name:key,type,required:true,...extra})])
}
async function send(path:string,body:object){
 busy.value=true;error.value=''
 try{
 const res=await fetch(path,{method:'POST',headers:{'Content-Type':'application/json','X-Carvanak':'1'},body:JSON.stringify(body)})
 if(res.ok){
 if(path.includes('products')){
   rows.value=[item()]
   document.querySelector<HTMLFormElement>('.create-product')?.reset()
   window.dispatchEvent(new Event('product-created'))
   location.hash='products'
 }else location.assign('/admin')
 return
 }
 if(admin&&res.status===401){location.reload();return}
 error.value=res.status===429?t('کمی صبر کنید و دوباره تلاش کنید.','Please wait and retry.'):admin?t('قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.','Check price, stock and duplicate variants.'):t('اطلاعات ورود یا کد نصب را بررسی کنید.','Check your credentials or setup code.')
 }catch{error.value=t('اتصال برقرار نشد.','Connection failed.')}finally{busy.value=false}
}
function submit(e:Event){
 e.preventDefault()
 const form=new FormData(e.target as HTMLFormElement)
 if(admin){
 const Items=rows.value.map((_,i)=>({Color:form.get('color'+i),Size:form.get('size'+i),Stock:Number(form.get('stock'+i)),Price:Number(form.get('price'+i))*(prices.value==='IRT'?10:1)}))
 return send('/api/v1/products',{Name:form.get('Name'),Items})
 }
 send(setup?'/setup':'/login',Object.fromEntries(form))
}
function select(label:string,key:string,options:string[][],val:string,change:(v:string)=>void){
 return h('label',[label,h('select',{name:key,value:val,onChange:(e:any)=>change(e.target.value)},options.map(([value,text])=>h('option',{value},text)))])
}
const money=()=>prices.value==='IRT'?t('تومان','Toman'):t('ریال','Rial')
const search=document.querySelector<HTMLInputElement>("#workspace-search")
const pages = new Set(document.getElementById('app')?.dataset.pages?.trim().split(/\s+/))
const grants=document.getElementById("app")?.dataset.grants?.split(" ")||[]
const canAdd=grants.includes("owner")||grants.includes("catalog.write")
function mountRegistry(root:HTMLElement, source=root){
 const modules=[...source.querySelectorAll("article")]
 const titles=new Map(modules.map(m=>[m.id,m.querySelector("h2")!.textContent]))
 const records=modules.map(m=>{
   const links=[...m.querySelectorAll("a")].map(a=>({href:a.getAttribute("href")!,text:a.textContent}))
   const controls=links.filter(a=>a.href.startsWith("/admin#"))
   const references=links.filter(a=>!controls.includes(a))
   return {id:m.id,name:titles.get(m.id),guide:m.querySelector("p")!.textContent,
     requires:m.dataset.requires?.trim().split(/\s+/).filter(Boolean).map(id=>titles.get(id)||id).join("، ")||"—",
     pages:controls.map(a=>a.text).join(" "),docs:references.map(a=>a.text).join(" "),controls,references}
 })
 createApp(ModuleGrid,{rows:records,t}).mount(root)
}
if(mode==="guides")mountRegistry(document.querySelector<HTMLElement>(".module-index")!)
else createApp({setup(){
 const slots = mountPages(pages,t)
 return ()=>[...slots.before.map(render=>render()),admin&&(!pages.has('products')||!canAdd)?null:h('form',{id:admin?'products-new':undefined,class:admin?'create-product':'access-form',onSubmit:submit},[
 h('small',setup?'CARVANAK   /   01':name),
 h('h1',admin?t('افزودن کالا','New product'):setup?t('فروشگاه‌تان را بسازید','Create your store'):t('ورود مدیر','Admin sign in')),
 ...setup?[
 select(t('زبان','Language'),'Lang',[['fa','فارسی'],['en','English']],lang.value,v=>{lang.value=document.documentElement.lang=v;document.documentElement.dir=v==='fa'?'rtl':'ltr'}),
 input(t('نام فروشگاه','Store name'),'Name'),
 h('div',{class:'pair'},[select(t('نوع فروشگاه','Store type'),'Kind',[['physical',t('کالای فیزیکی','Physical goods')]],'physical',()=>{}),select(t('واحد نمایش','Display currency'),'Unit',[['IRT',t('تومان','Toman')],['IRR',t('ریال','Rial')]],prices.value,v=>prices.value=v)]),
 input(t('کد نصب از فایل setup.key','Setup code from setup.key'),'Code','password',{dir:'ltr',autocomplete:'off'})
 ]:[],
 ...admin?[
 h('a',{href:'#products'},t('بازگشت به کالاها','Back to products')),
 input(t('نام کالا','Product name'),'Name'),
 ...rows.value.map((r,i)=>h('fieldset',{key:i},[
 h('legend',t('قلم ','Item ')+(i+1)),
 h('div',{class:'pair'},[input(t('رنگ','Color'),'color'+i,'text',{required:false}),input(t('سایز','Size'),'size'+i,'text',{required:false})]),
 h('div',{class:'pair'},[input(t('قیمت','Price')+' ('+money()+')','price'+i,'number',{min:1}),input(t('موجودی','Stock'),'stock'+i,'number',{min:0})]) ])),
 h('button',{type:'button',class:'link',disabled:rows.value.length>=100,onClick:()=>rows.value.push(item())},t('+ افزودن تنوع','+ Add variant')),
 rows.value.length>1?h('button',{type:'button',class:'link',onClick:()=>rows.value.pop()},t('حذف آخرین تنوع','Remove last variant')):null
 ]:[input(t('ایمیل مدیر','Admin email'),'Email','email',{dir:'ltr',autocomplete:'username'}),input(setup?t('رمز عبور (حداقل ۱۲ نویسه)','Password (12+ characters)'):t('رمز عبور','Password'),'Password','password',{minlength:12,dir:'ltr',autocomplete:setup?'new-password':'current-password'})],
 error.value?h('span',{role:'alert'},error.value):null,
 h('button',{disabled:busy.value},busy.value?'…':admin?t('انتشار کالا','Publish product'):setup?t('ساخت فروشگاه','Create store'):t('ورود','Sign in')),

]),...slots.after.map(render=>render())]}}).mount('#app')

function revealPage() {
  const anchor = location.hash.slice(1)
  if (!admin || !pages.has(anchor)) return
  const page = document.getElementById(anchor)
  if (page instanceof HTMLDetailsElement) page.open = true
  page?.scrollIntoView({block:'start'})
}
if (admin) {
  revealPage()
  window.addEventListener('hashchange', revealPage)
}

import Overview from "./Overview.vue"
if(admin){
 const bar=document.querySelector<HTMLElement>('.workbar')!
 const top=document.querySelector('body>header')!
 const home=document.createElement('a')
 home.href='#overview'
 home.textContent=t('پیشخوان','Overview')
 bar.prepend(home)
 const directory=top.querySelector<HTMLAnchorElement>('a[href="#registry"]')
 const docsLink=top.querySelector<HTMLAnchorElement>('a[href="#reference-integration"]')
 if(directory)bar.append(directory)
 if(docsLink)bar.append(docsLink)
 top.querySelector(".brand svg")?.remove()
 const popular=bar.querySelector<HTMLAnchorElement>('a[href="#popular"]')
 if(popular&&pages.has("products"))popular.remove()
 adminHints()
 const markLink=workspace(bar,search!,t,"carvanak.nav.v1")
 const card=document.createElement("div");card.className="staff-card";bar.prepend(card);createApp(StaffCard,{t,owner:grants.includes("owner")}).mount(card)
 const drawer=document.createElement("dialog")
 drawer.className="nav-drawer"
 drawer.id="management-drawer"
 bar.id ||= "management-links"
 drawer.setAttribute("aria-label",t("منوی مدیریت","Management menu"))
 const toggle=document.createElement("button")
 toggle.type="button";toggle.className="nav-toggle"
 toggle.setAttribute("aria-label",t("منوی مدیریت","Management menu"))
 toggle.innerHTML='<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>'
 const mobile=matchMedia("(max-width:1050px)")
 const close=document.createElement("button")
 close.type="button"
 close.innerHTML='<svg aria-hidden="true"><use href="/assets/navigation.svg#x"/></svg>';close.setAttribute("aria-label",t("بستن منو","Close menu"))
 close.onclick=()=>drawer.close()
 drawer.append(close)
 const placeholder=document.createComment("workspace")
 bar.before(placeholder);document.body.append(drawer);top.querySelector(".brand")!.replaceWith(toggle)
 let collapsed=false
 function syncMenu(){
   document.body.classList.toggle("nav-small",!mobile.matches && collapsed)
   toggle.setAttribute("aria-controls",mobile.matches?drawer.id:bar.id)
   toggle.setAttribute("aria-expanded",String(mobile.matches?drawer.open:!collapsed))
   toggle.setAttribute("aria-label",mobile.matches?t("باز کردن منو","Open menu"):
     collapsed?t("گسترش منو","Expand menu"):t("جمع کردن منو","Collapse menu"))
 }
 function position(){
   drawer.close()
   if(mobile.matches){top.prepend(toggle);drawer.append(bar);card.prepend(close)}
   else {close.remove();placeholder.after(bar);card.prepend(toggle)}
   syncMenu()
 }
 position();mobile.addEventListener("change",position)
 toggle.onclick=()=>{
   if(mobile.matches){drawer.showModal();close.focus()}
   else collapsed=!collapsed
   syncMenu()
 }
 drawer.onclose=()=>{syncMenu();if(mobile.matches&&!drawer.open)toggle.focus({preventScroll:true})}
 drawer.onclick=e=>{if(e.target===drawer)drawer.close()}
 for(const a of bar.querySelectorAll("a")){
    a.setAttribute("aria-label",a.textContent?.trim()||"")
    a.addEventListener("click",()=>{drawer.close();if(location.hash===a.hash)revealPage()})
 }
 const logout=document.createElement("button")
 logout.className="sign-out"
 logout.textContent=t("خروج","Sign out")
 const logoutError=document.createElement("span")
 logoutError.className="logout-error"
 logoutError.setAttribute("role","alert")
 logoutError.hidden=true
 logout.onclick=async()=>{
  logout.disabled=true
  logoutError.hidden=true
  try{
   const response=await fetch("/logout",{method:"POST",headers:{"Content-Type":"application/json","X-Carvanak":"1"},body:"{}"})
   if(response.status===204){location.replace("/admin");return}
  }catch{ /* Keep the current view available for retry. */ }
  logout.disabled=false
  logoutError.textContent=t("خروج انجام نشد. دوباره تلاش کنید.","Sign out failed. Try again.")
  logoutError.hidden=false
 }
 function icon(el:HTMLElement,name:string,label:string){
    el.title=label;el.setAttribute('aria-label',label)
    el.classList.add('head-icon')
    el.innerHTML='<svg aria-hidden="true"><use href="/assets/navigation.svg#'+name+'"/></svg>'
 }
 icon(logout,"log-out",logout.textContent!)
 const shop=top.querySelector<HTMLElement>('a[href="/"]:not(.brand)')
 if(shop)icon(shop,"globe",shop.textContent!)
 if(pages.has("messages")){
   const bell=document.createElement("a")
   bell.href="#messages";icon(bell,"bell",t("اعلان‌ها","Notifications"))
   top.append(bell)
   const queue=document.createElement("details")
   queue.className="head-queue"
   const summary=document.createElement("summary")
   icon(summary,"bell",t("اعلان‌ها و موارد در انتظار بررسی","Notifications and pending reviews"))
   const list=document.createElement("div")
   list.append(bell);bell.textContent=t("مدیریت اعلان‌ها","Manage notifications");bell.className=""
   queue.append(summary,list);top.append(queue)
   const badge=document.createElement("small")
   summary.append(badge)
   const receipts="/admin/api/me/notices"
   const seen=new Set<string>()
   const groups=new Map<string,{link:HTMLAnchorElement,title:string,keys:string[]}>()
   const render=()=>{
     let total=0
     for(const {link,title,keys} of groups.values()){
       const n=keys.filter(k=>!seen.has(k)).length
       total+=n
       link.classList.toggle("pending",n>0)
       link.textContent=title+" · "+keys.length.toLocaleString(lang.value)+(n?" · "+n.toLocaleString(lang.value)+t(" جدید"," new"):keys.length?t(" · خوانده شده"," · Read"):"")
     }
     badge.hidden=!total
     badge.textContent=total.toLocaleString(lang.value)
     summary.setAttribute("aria-label",t("اعلان‌های خوانده‌نشده ","Unread notifications ")+badge.textContent)
   }
   render()
   fetch(receipts,{cache:"no-store"}).then(r=>r.ok?r.json():[]).then(keys=>{for(const k of keys)seen.add(k);render()}).catch(()=>{})
   for(const [key,path,title] of [["reviews","/checkout/api/moderation",t("دیدگاه‌ها","Reviews")],["ratings","/checkout/api/ratings/pending",t("امتیازها","Ratings")]]){
     if(!pages.has(key))continue
     const link=document.createElement("a");link.href="#"+key;list.append(link)
     const group={link,title,keys:[] as string[]}
     groups.set(key,group)
     let seq=0
     async function refresh(){
       const n=++seq
       const r=await fetch(path,{cache:"no-store"})
       if(!r.ok)return
       const data=await r.json()
       if(n!==seq)return
       group.keys=(data.reviews||data).map((v:{id:string})=>key+"/"+v.id)
       render()
     }
     link.onclick=async()=>{
       const keys=group.keys.filter(k=>!seen.has(k))
       if(!keys.length)return
       try{
         const r=await fetch(receipts,{method:"PUT",headers:{"X-Carvanak":"1","Content-Type":"application/json"},body:JSON.stringify({keys})})
         if(r.ok){keys.forEach(k=>seen.add(k));render()}
       }catch{}
     }
     const sync=()=>refresh().catch(()=>{})
     sync()
     queue.addEventListener("toggle",()=>{if(queue.open)sync()})
     window.addEventListener(key+"-count",sync)
   }
   list.onclick=()=>queue.open=false
   document.addEventListener("pointerdown",e=>{if(!queue.contains(e.target as Node))queue.open=false})
   queue.onkeydown=e=>{if(e.key==="Escape"){queue.open=false;summary.focus()}}
 }
 logout.append(document.createTextNode(t("خروج","Sign out")));bar.append(logout,logoutError)
 const icons:Record<string,string>={overview:'layout-dashboard',orders:'shopping-bag',inventory:'boxes',products:'package',customers:'users',team:'users',payments:'credit-card',invoices:'clipboard-list',messages:'bell',coupons:'ticket-percent',baskets:'shopping-cart',library:'folder-open',taxonomy:'tags',support:'messages-square',ratings:'star',popular:'heart',locations:'map-pin',provinces:'layers',cities:'store',reviews:'messages-square',themes:'store'}
 for(const a of bar.querySelectorAll('a')){
 const id=a.hash.slice(1)
 a.insertAdjacentHTML('afterbegin','<svg aria-hidden="true"><use href="/assets/navigation.svg#'+(icons[id]||'layers')+'"/></svg>')
 }
 const box=document.querySelector<HTMLElement>('.admin-search')!
 box.querySelector('label')!.insertAdjacentHTML('afterbegin','<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>')
 if(mobile.matches)toggle.after(box);else top.prepend(box)
 const wordmark=document.createElement("strong")
 wordmark.className="admin-wordmark"
 wordmark.textContent=t("کاروانک","Carvanak")
 box.before(wordmark)
 const dark=document.createElement('button')
 dark.type='button'
 dark.setAttribute('aria-label',t('تغییر روشنایی','Toggle theme'))
 function theme(on:boolean){
 document.body.classList.toggle('dark',on)
 dark.setAttribute('aria-pressed',String(on))
 document.querySelectorAll<HTMLIFrameElement>('iframe[src*="?panel=1"]').forEach(frame=>{const url=new URL(frame.src);url.searchParams.set("mode",on?"dark":"light");frame.src=url.href})
 dark.innerHTML='<svg aria-hidden="true"><use href="/assets/navigation.svg#'+(on?'sun':'moon')+'"/></svg>'
 }
 dark.onclick=()=>{theme(!document.body.classList.contains('dark'));localStorage.setItem('admin-theme',document.body.classList.contains('dark')?'dark':'light')}
 theme(localStorage.getItem('admin-theme')==='dark')
 top.append(dark)
 createApp(Overview,{pages,t}).mount('#overview')
 document.addEventListener("click",async event=>{
   const a=(event.target as Element).closest<HTMLAnchorElement>('a[href$="/openapi.json"]')
   if(!a||!a.href.startsWith(location.origin+"/admin/docs/"))return
   event.preventDefault()
   try{await navigator.clipboard.writeText(a.href);a.dataset.copied="true";setTimeout(()=>delete a.dataset.copied,2000)}
   catch{window.prompt(t("کپی نشانی","Copy address"),a.href)}
 })
 const app=document.getElementById("app")!
 const registry=document.createElement("section")
 registry.className="module-index"
 registry.id="registry"
 const reference=document.createElement("section")
 reference.id="reference"
 const tools=document.createElement("nav")
 tools.className="page-tools"
 const owner=grants.includes("owner")
 if(owner)app.append(registry,reference)
 app.before(tools)
 function link(text:string,href:string){
   const el=document.createElement("a");el.href=href;el.textContent=text;tools.append(el)
 }
 registry.addEventListener("click",event=>{
   const a=(event.target as Element).closest("a")
   if(a && /^[/]admin[/]docs[/][a-z]+$/.test(a.pathname)&&!event.ctrlKey&&!event.metaKey){
     event.preventDefault();location.hash="reference-"+a.pathname.split("/").pop()
   }
 })
 async function loadRegistry(){
   if(registry.hasChildNodes())return
   registry.textContent=t("در حال دریافت…","Loading…")
   try{
     const res=await fetch("/admin/modules")
     if(!res.ok)throw Error()
     const source=new DOMParser().parseFromString(await res.text(),"text/html").querySelector<HTMLElement>(".module-index")
     if(!source)throw Error()
     mountRegistry(registry,source)
   }catch{registry.textContent=t("دریافت ماژول‌ها ناموفق بود.","Could not load modules.")}
 }
 function mark(){
   const key=location.hash.slice(1)
   const doc=owner&&/^reference-[a-z]+$/.test(key)?key.slice(10):""
   const id=doc?"reference":["ratings","reviews"].includes(key.split("?")[0])?key.split("?")[0]:key.startsWith("products-edit-")?"products":key
   const target=[...app.children].find(el=>el.id===id&&id)
   for(const el of app.children)el.classList.toggle("current-page",el===target)
   document.body.classList.toggle("focused",!!target)
   tools.replaceChildren();reference.replaceChildren()
   const anchor=id==="products-new"?"products":id
   const nav=[...bar.querySelectorAll("a")].find(a=>a.hash==="#"+anchor)
   const mod=nav?.dataset.module
   if(target){
     link(t("پیشخوان","Overview"),"#overview")
     if(nav)link(nav.textContent||"",nav.hash)
     if(owner&&mod){
       link("Scalar","#reference-"+mod)
       link("OpenAPI","/admin/docs/"+mod+"/openapi.json")
     }
     if(id==="registry")loadRegistry()
     if(doc){
       link(t("ماژول‌ها","Modules"),"#registry")
       link("OpenAPI","/admin/docs/"+doc+"/openapi.json")
       const frame=document.createElement("iframe")
       frame.title="Scalar · "+doc;frame.src="/admin/docs/"+doc+"?panel=1&mode="+(document.body.classList.contains("dark")?"dark":"light")
       reference.append(frame)
     }
   }
   window.scrollTo(0,0)
   markLink(target?"#"+anchor:"#overview")
 }
 mark()
 window.addEventListener('hashchange',mark)
}

// Closing a deep-linked editor returns to the module directory without
// destroying other mounted drafts or adding a redundant history entry.
if (admin) {
 document.getElementById("app")?.addEventListener("toggle", event => {
   const panel=event.target
   if (!(panel instanceof HTMLDetailsElement) || panel.open ||
       panel.parentElement?.id!=="app" || location.hash !== "#"+panel.id) return
   history.replaceState(null,"",location.pathname+location.search)
   window.dispatchEvent(new Event("hashchange"))
   document.querySelector(".workbar [aria-current]")?.removeAttribute("aria-current")
   document.querySelector('.workbar [href="#overview"]')?.setAttribute("aria-current","page")
   panel.scrollIntoView({block:"nearest"})
 },true)
}
