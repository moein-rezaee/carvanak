export async function places(kind:string,signal?:AbortSignal){
 const rows=[]
 for(let page=1;;page++){
  const res=await fetch("/v1/api/"+kind+"/Paged?pageSize=100&pageNumber="+page,{headers:{"X-Carvanak":"1"},signal})
  if(!res.ok)throw Error()
  const data=await res.json()
  rows.push(...data.items)
  if(rows.length>=data.totalCount||!data.items.length)return rows
 }
}
export function parentOption(row:any){
 return {value:row.id,label:[row.name,row.country?.name].filter(Boolean).join(" · ")}
}
