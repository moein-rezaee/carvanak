// Retry transfers only. Never replay a message, installation or other command.
export async function uploadRetry(transfer){
 for(let attempt=0;;attempt++){
  try{return await transfer()}
  catch(error){
   const status=error?.status??error
   if(attempt>=2||(!(error instanceof TypeError)&&![408,502,503,504].includes(status)))throw error
   await new Promise(resolve=>setTimeout(resolve,500*2**attempt))
  }
 }
}
