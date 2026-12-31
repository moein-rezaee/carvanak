import {contactDigits,changeContact,contactLimit} from "../../ui/contactList.js";

export function localContacts(item) {
  const phones=(item.phones||[]).map(({id,number})=>({id,number}));
  const addresses=(item.addresses||[]).map(({id,address,postalCode,city})=>({id,address,postalCode:postalCode||"",cityId:city?.id,city:city?.name||"",province:city?.province?.name||""}));
  return {phones,addresses,
    primaryPhoneId:item.phones?.find(p=>p.isPrimary)?.id||phones[0]?.id,
    primaryAddressId:item.addresses?.find(a=>a.isMain)?.id||addresses[0]?.id,
    billingId:item.addresses?.find(a=>a.isBilling)?.id||addresses[0]?.id};
}
export function customerSnapshot(data,key,normalize=false){
  return data[key].map(item=>key==="phones"?
    {id:item.id,number:normalize?contactDigits(item.number):item.number,primary:item.id===data.primaryPhoneId}:
    {id:item.id,...(item.cityId?{}:{cityText:item.city||"",provinceText:item.province||""}),address:normalize?item.address.trim():item.address,
      postalCode:normalize?contactDigits(item.postalCode):item.postalCode,
      primary:item.id===data.primaryAddressId,billing:item.id===(data.billingId||data.addresses[0]?.id)});
}
export function contactPatch(old,data){
  const changes={};
  for(const key of ["phones","addresses"]){
    const before=customerSnapshot(old,key),after=customerSnapshot(data,key,true);
    if(JSON.stringify(before)!==JSON.stringify(after))changes[key]={before,after};
  }
  return Object.keys(changes).length?changes:undefined;
}
export function copyContact(data,key,source){
  if(data[key].length>=contactLimit)return data;
  const id=crypto.randomUUID();
  return changeContact(changeContact(data,key,"add",id),key,"edit",id,source);
}
