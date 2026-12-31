// Only project editable fields. Keep protected or unknown fields intact on the server.
export function profilePatch(source, person) {
  const keys=person?["firstName","lastName","nationalId","birthDate"]:["companyName","organizationId","incorporationDate","registrationNumber"];
  const digits=s=>s.replace(/[۰-۹٠-٩]/g,c=>String(c.charCodeAt(0)&15));
  const result={};
  for(const key of [...keys,"contactEmail","economicCode","primaryPhoneId","primaryAddressId"]){
    if(!(key in source))continue;
    const value=source[key]?.trim();
    result[key]=value ? (/Id$|Code$|Number$/.test(key)?digits(value):value) : null;
  }
  if(source.phones)result.phones=source.phones.map(({id,number})=>({id,number:digits(number.trim())}));
  if(source.addresses)result.addresses=source.addresses.map(({id,address,postalCode})=>({id,address:address.trim(),postalCode:digits(postalCode?.trim()||"")}));
  return result;
}
