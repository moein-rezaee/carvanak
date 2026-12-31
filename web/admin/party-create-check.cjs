const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");

module.exports = async function check({
  owner,
  post,
  users,
  customers,
  refs,
  shop,
  online,
  dir,
}) {
  const theme = shop ? "dark" : "light";
  const phone = online ? "09123456781" : "09123456782";
  const email = (online ? "linked" : "local") + "@example.org";
  let selected;
  for (const module of ["users", "customer"]) {
    const user = module === "users";
    await owner.goto("/admin#" + module);
    await owner.evaluate(
      (mode) => localStorage.setItem("admin-theme", mode),
      theme,
    );
    await owner.reload();
    await owner.locator(".dt-head button[data-tone=success]").first().click();
    const dialog = owner.getByRole("dialog");
    const field = (label, value) =>
      dialog.getByLabel(label, { exact: true }).fill(value);
    await field("نام", "شیرین");
    await field("نام خانوادگی", "پارسا");
    if (user) {
      await field("سمت شغلی","پشتیبان");
      await field("ایمیل", email);
      await field("شماره همراه", phone);
      await dialog.getByRole("combobox").click();
      await owner.getByRole("option").first().click();
      const pass = randomUUID();
      await field("رمز جدید", pass);
      await field("تکرار رمز", pass);
    }
    if (online) {
      const pick = dialog.getByText("شخص موجود", { exact: true });
      await pick.waitFor();
      if (!user) {
        await pick.click();
        await dialog.getByLabel("جست‌وجوی نام رسمی").fill("شیرین");
        await owner.getByRole("option",{name:/شیرین پارسا/}).first().click();
        assert.equal(await dialog.getByText("اتصال به شخص").count(), 0);
      }
    }
    if(online && !user) await dialog.getByText("شیرین پارسا",{exact:true}).waitFor();
    await owner.screenshot({
      path: dir + "/create-" + module + "-" + theme + "-" + online + ".png",
    });
    const path = user ? users : "/v1/api/RealCustomer";
    const [response] = await Promise.all([
      owner.waitForResponse(
        (r) => r.url().endsWith(path) && r.request().method() === "POST",
      ),
      dialog
        .locator("button[type=submit]")
        .count()
        .then((n) =>
          n
            ? dialog.locator("button[type=submit]").click()
            : dialog.getByText("ذخیره", { exact: true }).click(),
        ),
    ]);
    assert.equal(response.status(), user ? 204 : 201, module);
    console.log("created", module);
    const request = response.request();
    assert.equal(request.headers()["x-carvanak-party"], selected || "auto");
    if(user) assert.equal(request.postDataJSON().jobTitle,"پشتیبان");
    const again = await owner.request.post(path, {
      headers: {
        "X-Carvanak": "1",
        "X-Carvanak-Party": selected || "auto",
        "Idempotency-Key": request.headers()["idempotency-key"],
      },
      data: request.postDataJSON(),
    });
    console.log("retry", module, again.status());
    assert.equal(again.status(), 204);
    assert.equal(again.headers()["idempotency-replayed"], "true");
    const id = again.headers()["x-record-id"];
    const data = await post(refs + module, { ids: [id], profile: true });
    assert.equal(data.profile.source, online ? "party" : "local");
    if (online) {
      if (selected) assert.equal(data.profile.id, selected);
      selected = data.profile.id;
    }
    const changed = await owner.request.post(path, {
      headers: {
        "X-Carvanak": "1",
        "X-Carvanak-Party": request.headers()["x-carvanak-party"],
        "Idempotency-Key": request.headers()["idempotency-key"],
      },
      data: { ...request.postDataJSON(), firstName: "مریم" },
    });
    assert.equal(changed.status(), 409);
    console.log("single save", module, theme, online);
  }
  if(online){
    await owner.locator(".dt-head button[data-tone=success]").first().click();
    const modal=owner.getByRole("dialog");
    await modal.getByRole("tab",{name:"مستقل"}).click();
    await modal.getByLabel("نام",{exact:true}).fill("مستقل");
    const result=owner.waitForResponse(r=>r.url().endsWith("/RealCustomer") && r.request().method()==="POST");
    await modal.getByText("ذخیره",{exact:true}).click();
    const response=await result;
    assert.equal(response.status(),201);
    assert.equal(response.request().headers()["x-carvanak-party"],undefined);
    const items=(await (await owner.request.get(customers+"?search="+encodeURIComponent("مستقل"))).json()).items;
    assert.equal(items.length,1);
    const {id}=items[0];
    assert.equal((await post(refs+"customer",{ids:[id],profile:true})).profile.source,"local");
  }
  if(online){
    await owner.goto("/admin#users");
    await owner.reload();
    for(const [index,mode] of ["مستقل","شخص موجود"].entries()){
      await owner.locator(".dt-head button[data-tone=success]").first().click();
      const dialog=owner.getByRole("dialog");
      const field=label=>dialog.getByLabel(label,{exact:true});
      await dialog.getByRole("tab",{name:mode}).click();
      if(index){
        await field("جست‌وجوی نام رسمی").fill("شیرین");
        await owner.getByRole("option",{name:/شیرین پارسا/}).first().click();
        await dialog.getByText("شیرین پارسا",{exact:true}).waitFor();
        await owner.waitForFunction(()=>document.querySelector('[autocomplete="given-name"]')?.value==="شیرین");
        assert.equal(await field("نام خانوادگی").inputValue(),"پارسا");
        assert.equal(await field("ایمیل").inputValue(),"");
      }else{
        await field("نام").fill("سعید");
        await field("نام خانوادگی").fill("نجفی");
      }
      const address="member-"+index+"@example.org";
      await field("ایمیل").fill(address);
      await field("شماره همراه").fill("0912345680"+index);
      await dialog.getByRole("combobox").click();
      await owner.getByRole("option").first().click();
      const pass=randomUUID();
      await field("رمز جدید").fill(pass);
      await field("تکرار رمز").fill(pass);
      const pending=owner.waitForResponse(r=>r.url().endsWith(users)&&r.request().method()==="POST");
      await dialog.getByText("ذخیره",{exact:true}).click();
      const res=await pending;
      assert.equal(res.status(),204);
      assert.equal(res.request().headers()["x-carvanak-party"],index?selected:undefined);
      await dialog.waitFor({state:"hidden"});
    }
  }
  const legal = "/v1/api/LegalCustomer";
  const key = randomUUID();
  const send = (partyId) =>
    owner.request.post(legal, {
      headers: {
        "X-Carvanak": "1",
        "X-Carvanak-Party": partyId,
        "Idempotency-Key": key,
      },
      data: { companyName: online ? "شرکت بهار" : "شرکت پاییز" },
    });
  assert.equal(
    (await send(selected || randomUUID())).status(),
    online ? 409 : 503,
  );
  const company = await send("auto");
  assert.equal(company.status(), 201);
  const record = await company.json();
  const result = await post(refs + "customer", {
    ids: [record.id],
    profile: true,
  });
  assert.equal(result.profile.kind, "organization");
  assert.equal(result.profile.source, online ? "party" : "local");
};
