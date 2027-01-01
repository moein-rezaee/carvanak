import {checkResponse} from "../../ui/panelErrors.js";

export async function readDirectory(path,signal){
  const response=await fetch(path,{signal,cache:"no-store"});
  await checkResponse(response);
  return response.json();
}

// Scope caches to an open form. Never share shop records between sessions.
export function addressDirectory(){
  const pending=new Map();
  return (kind,id="")=>{
    const path={Country:"Country",Province:"Province/ByCountry/",City:"City/ByProvince/"}[kind]+encodeURIComponent(id);
    if(!pending.has(path)) pending.set(path,readDirectory("/v1/api/"+path)
      .then(rows=>rows.map(row=>({value:row.id,label:row.name})))
      .catch(error=>{pending.delete(path);throw error}));
    return pending.get(path);
  };
}
