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
      await field("ایمیل", email);
      await field("شماره همراه", phone);
      await dialog.getByRole("combobox").click();
      await owner.getByRole("option").first().click();
      const pass = randomUUID();
      await field("رمز جدید", pass);
      await field("تکرار رمز", pass);
    }
    if (online) {
      const pick = dialog.getByText("انتخاب شخص موجود", { exact: true });
      await pick.waitFor();
      if (!user) {
        await pick.click();
        await dialog
          .locator(".party-line")
          .filter({ hasText: "شیرین پارسا" })
          .getByText("انتخاب", { exact: true })
          .click();
        assert.equal(await dialog.getByText("اتصال به شخص").count(), 0);
      }
    }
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
