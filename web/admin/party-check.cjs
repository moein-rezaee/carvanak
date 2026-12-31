const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const fs = require("node:fs");
const plugins = "/api/v1/plugins";
const users = "/admin/api/modules/users/members";
const roles = "/admin/api/modules/accessmanager/roles";
const customers = "/v1/api/Customer/Paged";
const party = "/api/v1/extensions/party/";
const refs = plugins + "/references/";
const headers = {"X-Carvanak":"1"};

async function call(page, url, method="GET", data, expected=200) {
  const response = await page.request.fetch(url,{headers,method,data});
  assert.equal(response.status(),expected,method+" "+url+" returned "+response.status());
  if(expected===200 || expected===201) return response.json();
}

module.exports = async ({browser,launch,credentials,dir}) => {
  const shared = randomUUID();
  let foreign;
  for (const shop of [0,1]) {
    const baseURL = await launch(shop);
    const owner = await browser.newPage({baseURL,viewport:{width:1440,height:940}});
    const staff = await browser.newPage({baseURL});
    const errors = [];
    owner.on("pageerror",e=>errors.push(e.message));
    owner.setDefaultTimeout(9000);
    const post = (url,data,status)=>call(owner,url,"POST",data,status);
    const install = async id => {
      const {revision}=await call(owner,plugins);
      const result=await owner.request.post(plugins+"/zip",{
        headers:{...headers,"X-Plugin-Revision":String(revision),"Content-Type":"application/zip"},
        data:fs.readFileSync(process.env.CARVANAK_TEST_PACKAGES+"/"+id+".zip")
      });
      assert.equal(result.status(),200,id);
    };
    await post("/login",credentials,204);
    const first = shop ? "customer" : "users";
    await install(first);
    await call(owner,shop?customers:users);
    await call(owner,shop?users:customers,"GET",undefined,404);
    await install(shop?"users":"customer");
    await install("accessmanager");
    await post(roles,{name:"ناظر",scopes:["plugin.users.read","plugin.customer.customer-getpaged"]},204);
    const role=(await call(owner,roles)).roles[0];
    const email="staff@example.org",password=randomUUID(),phone="09122223344";
    await post(users,{email,password,confirmation:password,firstName:"مینا",lastName:"کریمی",phone,nextRole:role.id},204);
    const member=(await call(owner,users)).rows.find(row=>row.email===email);
    const customer=await post("/v1/api/RealCustomer",{firstName:"سارا",lastName:"رضایی",phoneNumber:phone},201);
    const records={users:member.id,customer:customer.id};
    const officialName=shop?"مرجع دوم":"مرجع اول";
    const change=id=>({id,partyId:shared,expectedVersion:0,requestId:randomUUID()});
    const toggle=async action=>{
      const state=await call(owner,plugins);
      await post(plugins,{id:"party",action,revision:state.revision,version:state.installed.party.version});
    };
    await call(staff,"/login","POST",{email,password},204);
    for(const phase of ["absent","active","disabled","restored"]){
      console.log("shop",shop+1,phase);
      const createCompany = page => page.request.post("/v1/api/LegalCustomer", {
        headers:{...headers,"X-Carvanak-Party":"auto","Idempotency-Key":randomUUID()},
        data:{companyName:"شرکت نمونه"}
      });
      assert.equal((await createCompany(staff)).status(),403);
      if(phase==="absent"){
        const res=await createCompany(owner);
        assert.equal(res.status(),201);
        const info=await post(refs+"customer",{ids:[(await res.json()).id],profile:true});
        assert.equal(info.profile.source,"local");
      }
      if(phase==="active"){
        await install("party");
        await post(party+"read",{id:shared},404);
        for(const suffix of ["","?reference=dark","?reference=light"]){
          const spec=await call(owner,"/admin/docs/party/openapi.json"+suffix);
          for(const [operation,method] of Object.entries({list:"post",read:"post",create:"post",update:"put",links:"post",delete:"delete"})){
            const op=spec.paths[party+operation][method];
            assert(op.responses[200].content["application/json"].example);
            for(const code of [400,401,403,404,409,503]){
              const entry=op.responses[code];
              const problem=entry.$ref?spec.components.responses[entry.$ref.split("/").pop()]:entry;
              assert(problem.content["application/problem+json"].example.messageFa);
            }
          }
        }
        await post(party+"create",{id:shared,kind:"person",officialName});
        for(const [module,id] of Object.entries(records)){
          if(foreign){
            await call(foreign.owner,baseURL+refs+module,"POST",{ids:[id]},401);
            await call(owner,refs+module,"PUT",change(foreign.records[module]),409);
          }
          await call(owner,refs+module,"PUT",change(id));
        }
      }
      if(phase==="disabled") await toggle("disable");
      if(phase==="restored") await toggle("enable");
      const online=phase==="active"||phase==="restored";
      if(online){
        await call(staff,party+"list","POST",{},403);
        await call(staff,party+"links","POST",{id:shared},403);
        await call(staff,party+"delete","DELETE",{id:shared,expectedVersion:1},403);
        const result=await post(party+"list",{search:"مرجع",kind:"person"});
        assert.deepEqual(result.items.map(x=>x.officialName),[officialName]);
        assert.equal((await post(party+"links",{id:shared})).count,2);
        await call(owner,party+"delete","DELETE",{id:shared,expectedVersion:1},409);
      }
      if(online) assert.equal((await post(party+"read",{id:shared})).officialName,officialName);
      if(phase==="restored")await require("./modules/party/check.cjs")({owner,staff,call,shared,officialName,role,roles,dir,shop});
      const name=({absent:"مینا",active:"پگاه",disabled:"رها",restored:"نسترن"})[phase];
      await call(owner,users+"/"+member.id,"PATCH",{roleId:role.id,status:"active",name:name+" کریمی",phone},204);
      await call(owner,"/v1/api/RealCustomer/"+customer.id,"PUT",{firstName:name,lastName:"رضایی"},204);
      assert((await call(staff,users)).rows.some(row=>row.id===member.id&&row.name===name+" کریمی"));
      assert((await call(staff,customers)).items.some(row=>row.id===customer.id&&row.firstName===name));
      await call(staff,users+"/"+member.id,"PATCH",{roleId:role.id,status:"active",name:"تغییر غیرمجاز",phone},403);
      await call(staff,"/v1/api/RealCustomer/"+customer.id,"PUT",{firstName:"غیرمجاز"},403);
      for(const [module,id] of Object.entries(records)){
        const url=refs+module;
        const data=await post(url,{ids:[id],profile:true});
        assert.equal(data.provider,online?"party":"local");
        assert.equal(data.profile.source,data.provider);
        assert.equal(data.profile.degraded,phase==="disabled");
        assert.equal(data.profile.id,online?shared:id);
        assert.equal(data.profile.officialName,online?officialName:name+(module==="users"?" کریمی":" رضایی"));
        await call(owner,url,"POST",{ids:[],profile:true},400);
        await call(staff,url,"POST",{ids:[id],profile:true},403);
        assert.equal(data.available,online);
        assert.deepEqual(data.references,phase==="absent"?[]:[{id,partyId:shared,version:phase==="restored"&&module==="users"?3:1}]);
        if(!online) await call(owner,url,"PUT",{...change(id),expectedVersion:data.references.length},503);
        for(const method of ["POST","PUT"]) await call(staff,url,method,method==="POST"?{ids:[id]}:change(id),403);
        const spec="/admin/docs/"+module+"/openapi.json";
        assert.equal((await call(staff,spec)).paths[url],undefined);
        assert((await call(owner,spec)).paths[url].put);
        for(const theme of ["light","dark"]){
          await owner.goto("/admin#"+module);
          await owner.evaluate(mode=>localStorage.setItem("admin-theme",mode),theme);
          await owner.reload();
          await owner.getByRole("button",{name:module==="users"?/^ویرایش نمایه$/:/ویرایش.*رضایی/}).first().click();
          const modal=owner.locator(".lab-dialog");
          await modal.waitFor();
          if(online) await modal.getByText(officialName,{exact:true}).waitFor();
          if(phase==="disabled") await modal.getByText(/پیوند حفظ شده/).waitFor();
          if(phase==="absent") assert.equal(await modal.locator(".party-reference").count(),0);
          await owner.evaluate(()=>document.fonts.ready);
          await owner.waitForTimeout(300);
          assert(await owner.evaluate(mode=>document.body.classList.contains("dark")===(mode==="dark") && document.documentElement.scrollWidth<=innerWidth,theme));
          await owner.screenshot({path:dir+"/isolation-"+shop+"-"+module+"-"+phase+"-"+theme+".png"});
          if (phase==="disabled" && theme==="dark") {
            const field=module==="users"?"نام و نام خانوادگی":"نام";
            await modal.getByLabel(field,{exact:true}).fill(module==="users"?"سحر کریمی":"سحر");
            const saved=owner.waitForResponse(r=>r.url().endsWith("/"+id)&&r.request().method()===(module==="users"?"PATCH":"PUT"));
            await modal.getByRole("button",{name:"ذخیره",exact:true}).click();
            assert.equal((await saved).status(),204);
            await modal.waitFor({state:"hidden"});
            assert.deepEqual((await post(url,{ids:[id]})).references,data.references);
          } else await owner.keyboard.press("Escape");
        }
      }
    }
    // Also simulate a transport failure while the signed provider remains enabled.
    for(const [module,id] of Object.entries(records)){
      const path=refs+module;
      await owner.route("**"+path,route=>route.abort("failed"));
      await owner.goto("/admin#"+module);
      await owner.reload();
      await owner.getByText(/وضعیت پیوند نامشخص/).first().waitFor();
      await owner.getByRole("button",{name:module==="users"?/^ویرایش نمایه$/:/ویرایش.*رضایی/}).first().click();
      const modal=owner.locator(".lab-dialog");
      await modal.waitFor();
      assert.equal(await modal.locator(".party-reference").count(),0);
      await owner.keyboard.press("Escape");
      await owner.unroute("**"+path);
      assert.equal((await post(path,{ids:[id]})).references[0].partyId,shared);
    }
    for(const online of [true,false]){
      if(!online)await toggle("disable");
      await require("./party-create-check.cjs")({owner,post,users,customers,refs,shop,online,dir});
    }
    await toggle("enable");
    assert.deepEqual(errors,[]);
    await staff.close();
    if(foreign) await foreign.owner.close();
    foreign={owner,records};
  }
  await foreign.owner.close();
  console.log("Party independence passed");
};
