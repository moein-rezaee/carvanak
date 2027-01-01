import {contactDigits,changeContact,contactLimit} from "../../ui/contactList.js";

export function localContacts(item) {
  const phones=(item.phones||[]).map(({id,number,type,description})=>({id,number,type:type==null?"":String(type),description:description||""}));
  const addresses=(item.addresses||[]).map(({id,address,postalCode,city,title,description,latitude,longitude})=>({
    id,address,postalCode:postalCode||"",title:title||"",description:description||"",latitude:latitude??"",longitude:longitude??"",
    cityId:city?.id||"",city:city?.name||"",province:city?.province?.name||"",provinceId:city?.province?.id||"",
    countryId:city?.province?.country?.id||"",country:city?.province?.country?.name||"",
    manual:!city?.id && !!(city?.name||city?.province?.name),
  }));
  return {phones,addresses,
    primaryPhoneId:item.phones?.find(p=>p.isPrimary)?.id||phones[0]?.id,
    primaryAddressId:item.addresses?.find(a=>a.isMain)?.id||addresses[0]?.id,
    billingId:item.addresses?.find(a=>a.isBilling)?.id||addresses[0]?.id};
}
function decimal(value){
  if(typeof value==="number")return value;
  const raw=contactDigits(value).replace("٫",".");
  if(!raw)return null;
  return /^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(raw)?Number(raw):NaN;
}
export function locationError(item){
  if(!item.manual && (item.countryId||item.provinceId||item.province||item.city) && !item.cityId)return "geoIncomplete";
  const lat=decimal(item.latitude),lon=decimal(item.longitude);
  if((lat==null)!==(lon==null)||!(Math.abs(lat)<=90&&Math.abs(lon)<=180))return "coordinateError";
  return "";
}
export function customerSnapshot(data,key,normalize=false){
  return data[key].map(item=>key==="phones"?
    {id:item.id,phoneDetails:{type:item.type==null||item.type===""?null:Number(item.type),description:item.description||""},number:normalize?contactDigits(item.number):item.number,primary:item.id===data.primaryPhoneId}:
    {id:item.id,addressDetails:{title:item.title||"",description:item.description||"",cityId:item.manual?"":item.cityId||"",
        latitude:decimal(item.latitude),longitude:decimal(item.longitude)},
      ...(item.manual?{cityText:item.city||"",provinceText:item.province||""}:{}),address:normalize?item.address.trim():item.address,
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
