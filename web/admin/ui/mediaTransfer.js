import {uploadRetry} from "./uploadRetry"

// One recoverable transfer per manager and destination. Save before sending.
export async function cache(key,value){
 const db=await new Promise((resolve,reject)=>{
  const req=indexedDB.open("carvanak-admin-transfers",1)
  req.onupgradeneeded=()=>req.result.createObjectStore("pending")
  req.onsuccess=()=>resolve(req.result)
  req.onerror=()=>reject(req.error)
 })
 try{
  return await new Promise((resolve,reject)=>{
   const tx=db.transaction("pending",value===undefined?"readonly":"readwrite")
   const store=tx.objectStore("pending")
   const req=value===undefined?store.get(key):value===null?store.delete(key):store.put(value,key)
   tx.oncomplete=()=>resolve(req.result)
   tx.onabort=()=>reject(tx.error)
  })
 }finally{db.close()}
}
export async function pendingTransfer(picker,ticket){
 const me=await fetch("/admin/api/me",{cache:"no-store"})
 const scope=me.headers.get("X-Admin-Scope")
 if(!me.ok||!scope)throw Error()
 const key=scope+(ticket?"/ticket/"+ticket:picker?"/image":"/library")
 const pending=await cache(key)
 if(pending&&Date.now()-pending.at>86400000){await cache(key,null);return {key}}
 return {key,pending}
}
export async function saveTransfer(key,file,params){
 const job={file,params,at:Date.now(),id:crypto.randomUUID()}
 await cache(key,job)
 return job
}
export async function transfer(key,job,request,progress,cancel=false){
 const {file,params,id}=job
 const part=(part,offset=0,body)=>request("?"+new URLSearchParams({...params,upload:id,total:String(file.size),part,offset:String(offset)}),"POST",body)
 if(cancel){await part("cancel");if(key)await cache(key,null);return}
 let {offset}=await uploadRetry(()=>part("status"))
 progress(offset)
 while(offset<file.size){
  const chunk=file.slice(offset,offset+1048576)
  const next=await uploadRetry(()=>part("append",offset,chunk))
  if(next.offset!==offset+chunk.size)throw Error()
  offset=next.offset
  progress(offset)
 }
 const asset=await part("finish")
 if(key)await cache(key,null)
 return asset
}
