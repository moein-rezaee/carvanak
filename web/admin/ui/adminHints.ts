// One floating label, outside scroll containers and sticky grid columns.
export function adminHints(){
 const tip=document.createElement("div")
 tip.className="admin-hint"
 tip.setAttribute("aria-hidden","true")
 tip.hidden=true
 document.body.append(tip)
 let active:HTMLElement|null=null
 let timer:number
 function hide(){
  clearTimeout(timer)
  tip.hidden=true
  if(active?.dataset.hintTitle){active.title=active.dataset.hintTitle;delete active.dataset.hintTitle}
  active=null
 }
 function show(e:Event){
  const el=(e.target as Element)?.closest<HTMLElement>("button[aria-label],a[aria-label],summary[aria-label],.workbar a[title]")
  if(!el||active===el||!el.querySelector("svg")||el.closest("dialog"))return
  if(e.type==="focusin"&&!el.matches(":focus-visible"))return
  const label=el.getAttribute("aria-label")||el.title
  const rail=el.closest(".nav-small .workbar")
  if(!label||(!rail&&(el.closest(".workbar")||el.innerText.trim())))return
  hide()
  active=el
  if(el.title){el.dataset.hintTitle=el.title;el.removeAttribute("title")}
  timer=window.setTimeout(()=>{
   if(!el.isConnected)return hide()
   tip.textContent=label
   tip.hidden=false
   const r=el.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight
   let x=r.left+(r.width-w)/2,y=r.top-h-8
   if(rail){
    const edge=rail.getBoundingClientRect()
    x=rail.matches(":dir(rtl)")?edge.left-w-8:edge.right+8
    const header=document.querySelector("body > header")?.getBoundingClientRect()
    y=Math.max(r.top+(r.height-h)/2,(header?.bottom ?? 0)+4)
   }else if(el.closest(".workbar")){
    x=r.left>w+8?r.left-w-8:r.right+8
    y=r.top+(r.height-h)/2
   }else if(y<6)y=r.bottom+8
   tip.style.left=Math.max(6,Math.min(x,innerWidth-w-6))+"px"
   tip.style.top=Math.max(6,Math.min(y,innerHeight-h-6))+"px"
  },280)
 }
 document.addEventListener("pointerover",e=>{if(e.pointerType==="mouse")show(e)})
 document.addEventListener("focusin",show)
 for(const name of ["pointerout","focusout"])document.addEventListener(name,e=>{
  if(active&&!active.contains((e as FocusEvent).relatedTarget as Node|null))hide()
 })
 document.addEventListener("keydown",e=>{if(e.key==="Escape")hide()})
 document.addEventListener("input",hide,true)
 document.addEventListener("scroll",hide,true)
 document.addEventListener("click",hide,true)
 window.addEventListener("resize",hide)
}
