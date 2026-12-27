import {workspaceSearch} from "./workspaceSearch"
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
       heading.addEventListener("click",()=>{saved[branch.dataset.group!]=!branch.open;save()})
     }
     nested.get(mod)!.append(a)
   }
   for(const a of items)remaining.delete(a)
   d.open=saved[en]??sections.length===0
   saved[en]=d.open
   s.addEventListener("click",()=>{saved[en]=!d.open;save()})
   sections.push(d);bar.append(d)
 }
 workspaceSearch(search,links,t)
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
