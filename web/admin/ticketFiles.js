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
