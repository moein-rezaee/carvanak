import {normalize} from "./normalize"

export function workspaceSearch(input:HTMLInputElement, links:HTMLAnchorElement[], t:(fa:string,en:string)=>string) {
  const box=input.closest<HTMLElement>(".admin-search")!
  const panel=document.createElement("div")
  const list=document.createElement("div")
  const empty=document.createElement("div")
  panel.className="workspace-results"
  panel.hidden=true
  list.id="workspace-options"
  list.setAttribute("role","listbox")
  list.setAttribute("aria-label",t("بخش‌های مدیریت","Workspaces"))
  empty.className="search-empty"
  empty.setAttribute("role","status")
  panel.append(list,empty)
  box.append(panel)
  input.setAttribute("role","combobox")
  input.setAttribute("aria-autocomplete","list")
  input.setAttribute("aria-expanded","false")
  input.setAttribute("aria-controls",list.id)

  // Only index links already authorized for this session, before badges and icons are added.
  const entries=links.map(link=>{
    const title=link.textContent!.trim()
    const group=link.closest("details")?.querySelector("summary")?.firstChild?.textContent || ""
    const aliases=link.hash==="#support"?"تیکت ticket":link.hash==="#payments"?"کیف پول wallet":""
    return {link,title,group,terms:[title,group,link.hash.slice(1),aliases].map(normalize)}
  })
  let active=-1
  let matches:typeof entries=[]
  function close() {
    active=-1
    panel.hidden=true
    input.removeAttribute("aria-activedescendant")
    input.setAttribute("aria-expanded","false")
  }
  function clear() {
    input.value=""
    close()
  }
  function select(index:number) {
    if(!matches.length)return
    list.children[active]?.setAttribute("aria-selected","false")
    active=(index+matches.length)%matches.length
    const option=list.children[active]
    option.setAttribute("aria-selected","true")
    input.setAttribute("aria-activedescendant",option.id)
    option.scrollIntoView({block:"nearest"})
  }
  function open(index:number) {
    const target=matches[index]?.link
    if(!target)return
    clear()
    target.click()
    input.blur()
  }
  function update() {
    const q=normalize(input.value)
    if(!q)return close()
    matches=entries.filter(item=>item.terms.some(term=>term.includes(q)))
      .sort((a,b)=>Number(b.terms[0].includes(q))-Number(a.terms[0].includes(q)))
    list.replaceChildren()
    active=-1
    input.removeAttribute("aria-activedescendant")
    matches.forEach(({title,group},index)=>{
      const option=document.createElement("div")
      option.id="workspace-option-"+index
      option.setAttribute("role","option")
      option.setAttribute("aria-selected","false")
      option.textContent=title
      if(group){
        const hint=document.createElement("small")
        hint.textContent=group
        option.append(hint)
      }
      option.onclick=()=>open(index)
      list.append(option)
    })
    empty.hidden=matches.length>0
    empty.textContent=matches.length?"":t("بخشی پیدا نشد. نام کوتاه‌تری بنویسید.","No match. Try a shorter name.")
    panel.hidden=false
    panel.scrollTop=0
    input.setAttribute("aria-expanded","true")
    select(0)
  }
  panel.onmousedown=e=>e.preventDefault()
  input.addEventListener("input",update)
  input.addEventListener("focus",update)
  input.addEventListener("blur",close)
  input.addEventListener("keydown",event=>{
    if(event.isComposing)return
    if(event.key==="Escape"){event.preventDefault();clear();return}
    if(panel.hidden)return
    if(event.key==="Enter"){event.preventDefault();open(active)}
    if(event.key==="ArrowDown"||event.key==="ArrowUp"){
      event.preventDefault()
      select(active+(event.key==="ArrowDown"?1:-1))
    }
  })
  for(const link of links)link.addEventListener("click",clear)
}
