import {normalize} from "./normalize"
type Translate=(fa:string,en:string)=>string
const groups=[
 ["فروش و مالی","Sales","orders baskets invoices payments"],
 ["کالا و انبار","Catalog","products taxonomy inventory library"],
 ["ارتباط با مشتری","Customers","customers support messages reviews ratings"],
 ["موقعیت‌ها","Locations","locations provinces cities"],
 ["بازاریابی","Marketing","coupons referrals popular"],
 ["ویترین و محتوا","Storefront","navigation content themes"],
 ["مدیریت و اتصال","Administration","team connections licenses registry reference-integration"],
]
export function workspace(bar:HTMLElement,search:HTMLInputElement,t:Translate,key:string){
 const links=[...bar.querySelectorAll("a")]
 const sections:HTMLDetailsElement[]=[]
 const remaining=new Set(links.filter(a=>a.hash!=="#overview"))
 let saved:Record<string,boolean>={}
 try{saved=JSON.parse(localStorage.getItem(key)||"{}")||{}}catch{}
 function save(){try{localStorage.setItem(key,JSON.stringify(saved))}catch{}}
 const update=()=>{
   const q=normalize(search.value)
   for(const a of links) a.hidden=!normalize(a.textContent+" "+a.hash+(a.hash==="#support"?" تیکت":"")+" "+(a.closest("details")?.querySelector("summary")?.textContent||"")).includes(q)
   for(const d of sections){
     d.hidden=!d.querySelector("a:not([hidden])")
     d.open=q?!d.hidden:!!saved[d.dataset.group!]||!!d.querySelector("[aria-current]")
   }
   status.textContent=links.some(a=>!a.hidden)?"":t("بخشی پیدا نشد","No matching section")
 }
 for(const [fa,en,keys] of [...groups,["سایر","Other",""]]){
   const items=[...remaining].filter(a=>!keys||keys.split(" ").includes(a.hash.slice(1)))
   if(!items.length)continue
   const d=document.createElement("details"),s=document.createElement("summary")
   d.dataset.group=en
   s.textContent=t(fa,en)
   const count=document.createElement("small")
   count.className="nav-count"
   count.textContent=items.length.toLocaleString(document.documentElement.lang)
   s.append(count)
   d.append(s)
   const nested=new Map<string,HTMLDetailsElement>()
   const names:Record<string,string>={catalog:t("کاتالوگ","Catalog"),customer:t("مشتریان","Customers"),identity:t("هویت","Identity"),content:t("محتوا","Content")}
   for(const a of items){
     const mod=a.dataset.module||""
     if(en==="Locations"||!names[mod]||items.filter(b=>b.dataset.module===mod).length<2){d.append(a);continue}
     if(!nested.has(mod)){
       const branch=document.createElement("details"),heading=document.createElement("summary")
       branch.dataset.group=en+"-"+mod
       const name=document.createElement("span")
       name.textContent=names[mod];name.className="branch-title";heading.append(name)
       branch.append(heading);d.append(branch);nested.set(mod,branch)
       sections.push(branch)
       branch.open=saved[branch.dataset.group]??true
       saved[branch.dataset.group]=branch.open
       heading.addEventListener("click",()=>{if(!search.value){saved[branch.dataset.group!]=!branch.open;save()}})
     }
     nested.get(mod)!.append(a)
   }
   for(const a of items)remaining.delete(a)
   d.open=saved[en]??sections.length===0
   saved[en]=d.open
   s.addEventListener("click",()=>{if(!normalize(search.value)){saved[en]=!d.open;save()}})
   sections.push(d);bar.append(d)
 }
 const status=document.createElement("span")
 status.className="search-empty";status.setAttribute("role","status");bar.append(status)
 const clear=()=>{search.value="";update()}
 search.addEventListener("input",update)
 search.addEventListener("keydown",event=>{
   if(event.isComposing)return
   if(event.key==="Escape")clear()
   if(event.key==="Enter")bar.querySelector<HTMLAnchorElement>("a:not([hidden])")?.click()
 })
 for(const a of links)a.addEventListener("click",clear)
 return function mark(hash:string){
   for(const a of links){
     if(a.hash===hash){
       a.setAttribute("aria-current","page")
       const d=a.closest("details")
       if(d){d.open=true;const parent=d.parentElement?.closest("details");if(parent)parent.open=true}
       if(bar.clientHeight)bar.scrollTop+=a.getBoundingClientRect().top-bar.getBoundingClientRect().top-bar.clientHeight/2
     }else a.removeAttribute("aria-current")
   }
 }
}
