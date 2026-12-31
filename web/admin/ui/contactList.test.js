import test from "node:test";
import assert from "node:assert/strict";
import { validMobile, validPhone, changeContact, contactError, contactLimit, contactGroups } from "./contactList.js";
import { profilePatch } from "./partyProfile.js";

for (const [key, {primary}] of Object.entries(contactGroups)) {
  test(key + " keeps one primary across edits, replacement, removal and empty state", () => {
    let model = Object.freeze({loginPhone:"unchanged", extra:42});
    const apply = (...args) => {model = changeContact(model,key,...args)};
    apply("add","a"); apply("add","b"); apply("add","c");
    assert.equal(model[primary],"a");
    apply("select","b"); apply("remove","c"); apply("select","absent");
    apply("edit","b",{id:"x",description:"new"});
    assert.equal(model[primary],"b");
    assert.equal(model[key][1].id,"b");
    apply("remove","b"); assert.equal(model[primary],"a");
    apply("remove","a"); assert.equal(model[primary],null);
    assert.deepEqual(model[key],[]);
    assert.equal(model.loginPhone,"unchanged");
    for(let i=0;i<=contactLimit;i++) apply("add",String(i));
    assert.equal(model[key].length,contactLimit);
  });
}
test("independent collections, localized digits, validation and serialization",()=>{
  const base={phones:[{id:"p",number:"۰۹۱۲۳۴۵۶۷۸۹"}],primaryPhoneId:"p"};
  const m=changeContact(base,"addresses","add","a");
  assert.equal(m.primaryPhoneId,"p");
  assert.equal(m.phones,base.phones);
  assert.ok(contactError("number","09123456789",m.phones,"other"));
  assert.equal(contactError("number","+١٢٣٤٥٦",m.phones,"p"),"");
  assert.ok(contactError("number","12x",[]));
  assert.ok(contactError("address","   "));
  assert.ok(contactError("address","abc\u202e"));
  assert.equal(contactError("address","خانه‌های شمالی"),"");
  assert.ok(contactError("postalCode","١٢٣"));
  assert.equal(profilePatch(m,true).phones[0].number,"09123456789");
  assert.equal(profilePatch(changeContact(m,"phones","remove","p"),true).primaryPhoneId,null);
});

test("contact rules preserve provider limits and customer number equivalence",()=>{
  assert.ok(validMobile("۰۹۱۲۲۲۲۲۲۲۲"));
  assert.ok(!validMobile("02166600000"));
  assert.ok(validPhone("+1234567890123456"));
  assert.ok(!validPhone("+1234567890123456",15));
  const rows=[{id:"a",number:"۰۹۱۲۲۲۲۲۲۲۲"}];
  assert.ok(contactError("number","+989122222222",rows,"b",{phoneMax:15}));
  assert.equal(contactError("number","+989122222222",rows,"a",{phoneMax:15}),"");
});
