import {send} from "./operations"
import {uploadRetry} from "./ui/uploadRetry"
const completed=new WeakMap()
export async function uploadAttachments(base,id,files){
 const attachments=[]
 for(const file of files){
  const prior=completed.get(file)
  if(prior?.ticket===id){attachments.push(prior.key);continue}
  const query=new URLSearchParams({id,name:file.name})
  const asset=await uploadRetry(()=>send(base+"/tickets/upload?"+query,"post",file))
  const key="media:"+asset.id
  completed.set(file,{ticket:id,key})
  attachments.push(key)
 }
 return attachments
}
export function attached(message){
 return (message.attachments||[message.attachment]).filter(key=>key?.startsWith("media:"))
}

import {cache,pendingTransfer,transfer} from "./ui/mediaTransfer"
const transfers=new WeakMap()
const requester=base=>(query,method,blob)=>send(base+"/tickets/upload"+query,method,blob?new File([blob],"chunk"):undefined)

export async function recoverTicket(id){
 const {key,pending}=await pendingTransfer(false,id)
 if(!pending)return
 for(const job of pending.jobs)transfers.set(job.file,job)
 return {key,...pending}
}
export async function discardTicket(base,draft){
 await cache(draft.key,null)
 await Promise.allSettled(draft.jobs.filter(j=>!j.asset).map(job=>transfer(null,job,requester(base),()=>{},true)))
}
export async function sendTicketFiles(base,id,files,text,progress){
 const {key}=await pendingTransfer(false,id)
 const jobs=files.map(file=>{
  const previous=transfers.get(file)
  if(previous?.params.id===id)return previous
  const job={file,params:{id,name:file.name},id:crypto.randomUUID()}
  transfers.set(file,job)
  return job
 })
 const save=()=>cache(key,{at:Date.now(),jobs,text})
 await save()
 const total=jobs.reduce((sum,j)=>sum+j.file.size,0)
 let done=0
 for(const job of jobs){
  if(!job.asset){
   const f=await transfer(null,job,requester(base),n=>progress(done+n,total))
   job.asset="media:"+f.id
   await save()
  }
  done+=job.file.size
 }
 return {attachments:jobs.map(j=>j.asset),clear:()=>cache(key,null)}
}
