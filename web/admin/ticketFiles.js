import {send} from "./operations"
export async function uploadAttachments(base,id,files){
 const attachments=[]
 for(const file of files){
  const query=new URLSearchParams({id,name:file.name})
  const asset=await send(base+"/tickets/upload?"+query,"post",file)
  attachments.push("media:"+asset.id)
 }
 return attachments
}
export function attached(message){
 return (message.attachments||[message.attachment]).filter(key=>key?.startsWith("media:"))
}
