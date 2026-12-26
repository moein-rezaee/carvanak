import './operations.css'
import {normalize} from './ui/normalize.js'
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
 if(res.ok){location.assign(path.includes('products')||path==='/logout'?'/':'/admin');return}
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
createApp({setup(){
 const slots = mountPages(pages,t)
 return ()=>[...slots.before.map(render=>render()),admin&&(!pages.has('products')||!canAdd)?null:h('form',{class:admin?'create-product':'access-form',onSubmit:submit},[
 h('small',setup?'CARVANAK   /   01':name),
 h('h1',admin?t('افزودن کالا','New product'):setup?t('فروشگاه‌تان را بسازید','Create your store'):t('ورود مدیر','Admin sign in')),
 ...setup?[
 select(t('زبان','Language'),'Lang',[['fa','فارسی'],['en','English']],lang.value,v=>{lang.value=document.documentElement.lang=v;document.documentElement.dir=v==='fa'?'rtl':'ltr'}),
 input(t('نام فروشگاه','Store name'),'Name'),
 h('div',{class:'pair'},[select(t('نوع فروشگاه','Store type'),'Kind',[['physical',t('کالای فیزیکی','Physical goods')]],'physical',()=>{}),select(t('واحد نمایش','Display currency'),'Unit',[['IRT',t('تومان','Toman')],['IRR',t('ریال','Rial')]],prices.value,v=>prices.value=v)]),
 input(t('کد نصب از فایل setup.key','Setup code from setup.key'),'Code','password',{dir:'ltr',autocomplete:'off'})
 ]:[],
 ...admin?[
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
 if(search){
   const links=Array.from(bar.querySelectorAll('a'))
   const message=document.createElement("span")
   message.className="search-empty"
   message.setAttribute("role","status")
   bar.append(message)
   const filter=()=>{
     const term=normalize(search.value)
     for(const a of links)a.hidden=!normalize(a.textContent+" "+a.hash+(a.hash==="#support"?" تیکت":"")).includes(term)
     message.textContent=links.some(a=>!a.hidden)?"":t("بخشی پیدا نشد","No matching section")
   }
   const clear=()=>{search.value="";filter()}
   search.addEventListener("input",filter)
   search.addEventListener("keydown",event=>{
     if(event.isComposing)return
     if(event.key==="Escape")clear()
     if(event.key==="Enter")links.find(a=>!a.hidden)?.click()
   })
   for(const a of links)a.addEventListener("click",()=>{
     clear()
     if(location.hash===a.hash)revealPage()
   })
 }
 const logout=document.createElement("button")
 logout.className="sign-out"
 logout.textContent=t("خروج","Sign out")
 logout.onclick=async()=>{logout.disabled=true;await send("/logout",{});logout.disabled=false}
 top.append(logout)
 const icons:Record<string,string>={overview:'layout-dashboard',orders:'shopping-bag',inventory:'boxes',products:'package',customers:'users',team:'users',payments:'credit-card',invoices:'clipboard-list',messages:'bell',coupons:'ticket-percent',baskets:'shopping-cart',library:'folder-open',taxonomy:'tags',support:'messages-square',ratings:'star',popular:'heart',locations:'map-pin',reviews:'messages-square',themes:'store'}
 for(const a of bar.querySelectorAll('a')){
 const id=a.hash.slice(1)
 a.insertAdjacentHTML('afterbegin','<svg aria-hidden="true"><use href="/assets/navigation.svg#'+(icons[id]||'layers')+'"/></svg>')
 }
 top.prepend(document.querySelector('.admin-search')!)
 const dark=document.createElement('button')
 dark.type='button'
 dark.setAttribute('aria-label',t('تغییر روشنایی','Toggle theme'))
 function theme(on:boolean){
 document.body.classList.toggle('dark',on)
 dark.setAttribute('aria-pressed',String(on))
 dark.innerHTML='<svg aria-hidden="true"><use href="/assets/navigation.svg#'+(on?'sun':'moon')+'"/></svg>'
 }
 dark.onclick=()=>{theme(!document.body.classList.contains('dark'));localStorage.setItem('admin-theme',document.body.classList.contains('dark')?'dark':'light')}
 theme(localStorage.getItem('admin-theme')==='dark')
 top.append(dark)
 createApp(Overview,{pages,t}).mount('#overview')
 function mark(){
 const id=location.hash||'#overview'
 const target=document.getElementById(id.slice(1))
 const focused=!!target && target.parentElement?.id==='app'
 document.body.classList.toggle('focused',focused)
 document.body.classList.toggle('catalog-editor',focused && id==='#products')
 if(focused)window.scrollTo(0,0)
 for(const a of bar.querySelectorAll('a')){if(a.hash===id){a.setAttribute('aria-current','page');if(bar.scrollWidth>bar.clientWidth){
     const x=a.getBoundingClientRect(),y=bar.getBoundingClientRect()
     bar.scrollLeft+=x.left+x.width/2-y.left-y.width/2
   }else bar.scrollTop=a.offsetTop-bar.clientHeight/2}else a.removeAttribute('aria-current')}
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
   document.body.classList.remove("focused","catalog-editor")
   document.querySelector(".workbar [aria-current]")?.removeAttribute("aria-current")
   document.querySelector('.workbar [href="#overview"]')?.setAttribute("aria-current","page")
   panel.scrollIntoView({block:"nearest"})
 },true)
}
