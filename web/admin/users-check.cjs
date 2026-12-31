const fs = require("node:fs"),
  path = require("node:path"),
  net = require("node:net");
const { spawn } = require("node:child_process"),
  { once } = require("node:events");
const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict");
async function run() {
  const { dir, dispose } = require("./test-shop.cjs")();
  let app, browser;
  console.log(dir);
  async function stop() {
    if (app?.pid && app.exitCode === null && !app.signalCode) {
      const exit = once(app, "exit");
      app.kill();
      await exit;
    }
  }
  try {
    const socket = net.createServer().listen(0, "127.0.0.1");
    await once(socket, "listening");
    const addr = "127.0.0.1:" + socket.address().port;
    socket.close();
    await once(socket, "close");
    async function start(modules) {
      app = spawn(
        process.argv[2],
        ["-addr", addr, "-panel", "v1", "-modules", modules, "-data", dir],
        {
          stdio: ["ignore", "ignore", "inherit"],
          env: { PATH: process.env.PATH, HOME: process.env.HOME },
        },
      );
      for (let i = 0; i < 100; i++) {
        if (app.exitCode !== null) throw Error("server failed");
        try {
          await fetch("http://" + addr + "/admin", { redirect: "manual" });
          return;
        } catch {
          await new Promise((r) => setTimeout(r, 60));
        }
      }
      throw Error("server timeout");
    }
    await start("users,notification");
    browser = await chromium.launch({
      executablePath: process.env.CARVANAK_TEST_CHROME,
    });
    const p = await browser.newPage({
      baseURL: "http://" + addr,
      viewport: { width: 1440, height: 900 },
    });
    p.setDefaultTimeout(7500);
    await p.goto("/setup");
    for (const [k, v] of Object.entries({
      Name: "پایلوت آزمایشی",
      Email: "owner@example.org",
      Password: require("node:crypto").randomUUID(),
      Code: fs.readFileSync(dir + "/setup.key", "utf8").trim(),
    }))
      await p.locator("[name=" + k + "]").fill(v);
    await p.locator("button[type=submit]").click();
    await p.waitForURL("**/admin");

    const api = "/admin/api/modules/users/members";
    const guest = await browser.newPage({ baseURL: "http://" + addr });
    guest.setDefaultTimeout(5000);
    async function checkProblem(response, status, code) {
      assert.equal(response.status(), status);
      assert.match(
        response.headers()["content-type"],
        /^application\/problem\+json/,
      );
      const body = await response.json();
      assert.equal(body.status, status);
      assert.equal(body.errorCode, code);
      assert.match(body.messageFa, /[آ-ی]/);
      assert.equal(body.detail, body.messageFa);
      assert.equal(response.headers()["content-language"], "fa");
      assert.match(response.headers().vary, /accept-language/i);
      assert.equal(body.instance, new URL(response.url()).pathname);
      assert.ok(body.title && body.detail && body.type && body.traceId);
    }
    await checkProblem(await guest.request.get(api), 401, "unauthorized");
    await checkProblem(
      await p.request.get(api + "/4c48cfa7-87a9-4be7-9c73-4e16bd8a9b12"),
      404,
      "not_found",
    );
    const headers = { "X-Carvanak": "1" };
    const spec = await (
      await p.request.get("/admin/docs/users/openapi.json")
    ).json();
    const policy = {
      "list-members": "plugin.users.read",
      "panel-member-details": "plugin.users.read",
      "profile-panel-member": "plugin.users.profile",
      "suspend-panel-member": "plugin.users.suspend",
      "create-panel-member": "plugin.users.create",
      "approve-panel-member": "plugin.users.approve",
      "activate-panel-member": "plugin.users.activate",
      "role-panel-member": "plugin.users.assign-role",
      "password-panel-member": "plugin.users.reset-password",
      "assignable-roles": "owner",
    };
    function checkPermission(op) {
      assert.ok(Object.hasOwn(policy, op.operationId), op.operationId);
      assert.equal(op["x-permission"], policy[op.operationId]);
    }
    async function checkDenied(status, code) {
      let count = 0;
      for (const [url, operations] of Object.entries(spec.paths)) {
        for (const [method, operation] of Object.entries(operations)) {
          checkPermission(operation);
          const response = await guest.request.fetch(
            url.replace("{id}", "owner"),
            {
              method: method.toUpperCase(),
              headers,
              ...(method === "get" ? {} : { data: {} }),
            },
          );
          await checkProblem(response, status, code);
          count++;
        }
      }
      assert.equal(count, 10);
    }
    await checkDenied(401, "unauthorized");
    const password = require("node:crypto").randomUUID();
    await p.goto("/admin#users");
    await p.locator(".dt tbody .member-name").first().waitFor();
    await p.locator(".dt-foot .lab-pages").waitFor();
    assert.deepEqual(
      await p.locator(".dt-foot > span[aria-live]").evaluate((el) => {
        const s = getComputedStyle(el);
        return [s.fontSize, s.wordSpacing];
      }),
      ["14px", "3px"],
    );
    assert.equal(await p.locator(".lab-pages button:disabled").count(), 4);
    await p
      .locator(".users-directory .dt-head button[data-tone=success]")
      .waitFor();
    assert.equal(await p.locator(".dt-head small").count(), 0);
    await p.screenshot({ path: dir + "/single.png" });
    for (const theme of ["light", "dark"]) {
      await p.evaluate((m) => localStorage.setItem("admin-theme", m), theme);
      await p.reload();
      await p.locator(".dt tbody .member-name").first().waitFor();
      await p.locator(".dt-head button[data-tone=success]").click();
      const tip = p.locator(".role-help[data-tone=info]");
      await tip.locator("svg").waitFor();
      await p.waitForFunction(
        () => document.querySelector(".role-help svg").getBBox().width > 0,
      );
      await p.waitForTimeout(250);
      await p.screenshot({ path: dir + "/help-" + theme + ".png" });
      await tip.getByRole("button", { name: "بستن پیام" }).click();
      await tip.waitFor({ state: "hidden" });
      await p.keyboard.press("Escape");
    }
    await p.goto("/admin");
    const names = [
      "مینا",
      "آوا",
      "نادر",
      "مهدی",
      "مریم",
      "علی",
      "سارا",
      "احسان",
      "شادی",
      "شیما",
      "امیر",
      "مجید",
    ];
    for (const [i, firstName] of names.entries()) {
      const res = await guest.request.post("/admin/signup", {
        headers,
        data: {
          firstName,
          lastName: "رضایی",
          phone: "091212345" + (10 + i),
          email: "staff" + (10 + i) + "@example.org",
          password,
          confirmPassword: password,
        },
      });
      assert.ok(res.ok(), String(res.status()));
    }
    const team = "/admin/api/team";
    const { members } = await (await p.request.get(team)).json();
    for (const [i, active] of [
      [0, true],
      [1, true],
      [1, false],
    ]) {
      assert.equal(
        (
          await p.request.post(team, {
            headers,
            data: { member: { ...members[i], active } },
          })
        ).status(),
        204,
      );
    }
    for (const mode of ["light", "dark"]) {
      await guest.goto("/admin");
      await guest.evaluate((m) => localStorage.setItem("admin-theme", m), mode);
      await guest.reload();
      await guest.locator("[name=email]").fill("owner@example.org");
      await guest.locator("[name=password]").fill("invalid-password");
      await guest.locator("button[type=submit]").click();
      const notice = guest.locator(".lab-toast:visible");
      await notice.getByText("ایمیل یا رمز عبور درست نیست.").waitFor();
      await guest.screenshot({ path: dir + "/login-error-" + mode + ".png" });
      await notice.locator("button").click();
      await guest.goto("/admin/signup");
      await guest.locator("button[type=submit]").click();
      await notice.getByText("نام را وارد کنید.").waitFor();
      await guest.screenshot({ path: dir + "/signup-error-" + mode + ".png" });
      await guest.waitForTimeout(1100);
    }
    await guest.goto("/admin");
    await guest.locator("[name=email]").fill(members[0].email);
    await guest.locator("[name=password]").fill(password);
    await guest.locator("button[type=submit]").click();
    await guest.locator(".ck-path").waitFor();
    assert.equal(await guest.locator('a[href="#users"]').count(), 0);
    assert.equal((await guest.request.get(api)).status(), 403);
    const list = async (q = "") => {
      const r = await p.request.get(api + q);
      assert.equal(r.status(), 200);
      return r.json();
    };
    await checkDenied(403, "forbidden");
    for (const query of [
      "page=1&page=2",
      "size=10&size=25",
      "sort=name&sort=-name",
      "status=active&status=active",
      "role=",
      "search=" + "آ".repeat(257),
      "unknown=1",
    ]) {
      await checkProblem(
        await p.request.get(api + "?" + query),
        400,
        "validation_error",
      );
    }
    await checkProblem(
      await p.request.patch(api + "/owner", {
        headers: { ...headers, "Content-Type": "application/json" },
        data: '{"name":"A","name":"B","phone":""}',
      }),
      400,
      "validation_error",
    );
    const initial = await list();
    assert.equal(initial.rows[0].id, "owner");
    assert.equal((await list("?role=مالک")).rows[0].id, "owner");
    const me = "/admin/api/me";
    const guard = { ...headers, "X-Carvanak-Owner": "1" };
    assert.equal(
      (
        await guest.request.put(me, { headers: guard, data: { name: "Other" } })
      ).status(),
      403,
    );
    for (const extra of [
      { role: "admin" },
      { active: false },
      { remove: true },
    ])
      assert.equal(
        (await p.request.put(me, { headers: guard, data: extra })).status(),
        400,
      );
    for (const active of [true, false])
      assert.equal(
        (
          await p.request.post(team, {
            headers,
            data: { member: { ...members[0], id: "owner", active } },
          })
        ).status(),
        400,
      );
    assert.ok(
      [404, 405].includes(
        (await p.request.delete(api + "/owner", { headers })).status(),
      ),
    );
    let data = initial;
    assert.equal(data.total, 13);
    assert.equal(data.rows.length, 10);
    assert.deepEqual(Object.keys(data.rows[0]).sort(), [
      "email",
      "id",
      "name",
      "phone",
      "role",
      "status",
    ]);
    assert.equal((await list("?status=disabled")).total, 1);
    assert.equal((await list("?status=active")).total, 2);
    assert.equal((await list("?status=pending")).total, 10);
    assert.equal((await list("?role=missing")).total, 0);
    assert.equal((await list("?search=۰۹۱۲۱۲۳۴۵۱۰")).total, 1);
    assert.equal(
      (await list("?sort=-email")).rows[0].email,
      "staff21@example.org",
    );
    await checkProblem(
      await p.request.get(api + "?sort=other"),
      400,
      "validation_error",
    );
    const photo = await require("sharp")({
      create: { width: 96, height: 96, channels: 3, background: "#6584ad" },
    })
      .jpeg()
      .toBuffer();
    assert.equal(
      (
        await p.request.put(me, {
          headers: guard,
          data: { name: "", portrait: photo.toString("base64") },
        })
      ).status(),
      204,
    );
    assert.ok((await list()).rows[0].thumbnail);
    const call = (ctx, { id, action, ...data }) =>
      ctx.request.fetch(
        api + "/" + id + (action === "profile" ? "" : "/" + action),
        {
          method: action === "profile" ? "PATCH" : "POST",
          headers: guard,
          data,
        },
      );
    assert.equal(
      (
        await call(p, { id: "owner", action: "profile", portrait: "" })
      ).status(),
      204,
    );
    assert.ok(!(await list()).rows[0].thumbnail);
    assert.equal(
      (
        await p.request.put(me, {
          headers: guard,
          data: { name: "", portrait: photo.toString("base64") },
        })
      ).status(),
      204,
    );
    assert.equal(
      (
        await call(p, {
          id: "owner",
          action: "profile",
          name: "مالک",
          phone: "",
          nextStatus: "disabled",
        })
      ).status(),
      400,
    );
    const awaiting = initial.rows.find((r) => r.status === "pending");
    assert.equal(
      (
        await call(p, {
          id: awaiting.id,
          roleId: awaiting.roleId,
          status: "pending",
          action: "profile",
          name: "عضو",
          phone: "",
          nextStatus: "active",
        })
      ).status(),
      400,
    );
    const staff = initial.rows.find(
      (r) => r.status === "active" && r.id !== "owner",
    );
    const command = {
      action: "suspend",
      id: staff.id,
      roleId: staff.roleId,
      status: staff.status,
    };
    await checkProblem(await call(guest, command), 403, "forbidden");
    assert.equal((await call(p, { ...command, id: "owner" })).status(), 400);
    assert.equal(
      (
        await call(p, {
          ...command,
          action: "profile",
          name: staff.name,
          phone: staff.phone,
        })
      ).status(),
      204,
    );
    assert.equal(
      (
        await call(p, {
          ...command,
          action: "password",
          password,
          confirmation: "invalid",
        })
      ).status(),
      400,
    );
    for (const name of ["اپراتور", "پشتیبان"]) {
      assert.equal(
        (
          await p.request.post(team, {
            headers,
            data: { role: { name, scopes: ["notification.read"] } },
          })
        ).status(),
        204,
      );
    }
    const roleOptions = await (
      await p.request.get("/admin/api/modules/users/assignable-roles")
    ).json();
    assert.equal(roleOptions.length, 2);
    const [one, two] = roleOptions.map((o) => o.value);
    const input = {
      firstName: "مینا",
      lastName: "کریمی",
      phone: "09122223344",
      email: "newuser@example.org",
      nextRole: one,
      password,
      confirmation: password,
    };
    for (const bad of [
      { phone: "091" },
      { firstName: "123" },
      { firstName: "a".repeat(90), lastName: "b" },
      { password: "a".repeat(11), confirmation: "a".repeat(11) },
      { password: "آ".repeat(129), confirmation: "آ".repeat(129) },
      { lastName: "" },
      { email: "bad" },
      { confirmation: "a" },
      { nextRole: staff.roleId },
      { active: true },
    ]) {
      assert.equal(
        (
          await p.request.post(api, { headers, data: { ...input, ...bad } })
        ).status(),
        400,
      );
    }
    for (const mode of ["light", "dark"]) {
      await p.evaluate((m) => localStorage.setItem("admin-theme", m), mode);
      await p.goto("/admin");
      await p.locator('aside a[href="#users"]').click();
      await p.route("**/logout", (r) => r.fulfill({ status: 503 }), {
        times: 1,
      });
      await p.locator(".sign-out").click();
      await p
        .locator(".lab-toast")
        .getByText("خروج انجام نشد. دوباره تلاش کنید.")
        .waitFor();
      await p.locator(".lab-toast button").click();
      const table = p.locator(".dt");
      await table.getByText("staff10@example.org").first().waitFor();
      assert.equal(
        await p.locator("body.dark").count(),
        Number(mode === "dark"),
      );
      await table
        .locator(".member-name img")
        .first()
        .evaluate(async (img) => {
          await img.decode();
          if (img.naturalWidth !== 64) throw Error("thumbnail");
        });
      assert.equal(
        await table
          .locator("tbody tr")
          .first()
          .locator(".record-actions button")
          .count(),
        1,
      );
      await p
        .locator(".users-directory .dt-head button[data-tone=success]")
        .click();
      const create = p.getByRole("dialog");
      await create.getByLabel("نام", { exact: true }).fill("مینا");
      await create.getByLabel("نام خانوادگی", { exact: true }).fill("کریمی");
      await create.getByLabel("ایمیل", { exact: true }).fill(input.email);
      await create.getByLabel("شماره همراه", { exact: true }).fill(input.phone);
      await create.getByRole("combobox").click();
      await p.getByRole("option").first().click();
      await create.getByLabel("رمز جدید", { exact: true }).fill(password);
      await create.getByLabel("تکرار رمز", { exact: true }).fill(password);
      await create
        .getByLabel("تکرار رمز", { exact: true })
        .fill(password + "x");
      await create.locator("button[type=submit]").click();
      await p
        .locator(".lab-toast:visible")
        .getByText("رمز و تکرار آن یکسان نیستند.")
        .waitFor();
      await p.locator(".lab-toast:visible button").click();
      await create.getByLabel("تکرار رمز", { exact: true }).fill(password);
      await p.screenshot({ path: dir + "/create-" + mode + ".png" });
      await p.route(
        "**/admin/api/modules/users/members",
        async (route) => {
          const reply = await p.request.get(
            api + "/4c48cfa7-87a9-4be7-9c73-4e16bd8a9b12",
          );
          await route.fulfill({ response: reply });
        },
        { times: 1 },
      );
      await create.getByRole("button", { name: "ذخیره" }).click();
      const toast = p.locator(".lab-toast:visible");
      await toast.getByText("این کاربر در فروشگاه فعلی پیدا نشد.").waitFor();
      await p.screenshot({ path: dir + "/toast-" + mode + ".png" });
      await toast.locator("button").click();
      await toast.waitFor({ state: "hidden" });
      await p.keyboard.press("Escape");
      await create.waitFor({ state: "hidden" });
      const nameLink = table.getByRole("button", {
        name: /مشاهدهٔ نمایه.*staff10/,
      });
      await nameLink.hover();
      await p.waitForTimeout(200);
      const inset = await nameLink.evaluate((el) => {
        const box = el.getBoundingClientRect(),
          label = el.querySelector("bdi").getBoundingClientRect();
        return [
          label.left - box.left,
          box.right - label.right,
          label.top - box.top,
          box.bottom - label.bottom,
        ];
      });
      assert.ok(
        inset.every((n) => n >= 2.9) &&
          Math.abs(inset[0] - inset[1]) < 1 &&
          Math.abs(inset[2] - inset[3]) < 1 &&
          inset[2] <= 4,
        JSON.stringify(inset),
      );
      await p.screenshot({ path: dir + "/hover-" + mode + ".png" });
      await nameLink.click();
      await create.getByText("نمایه کاربر", { exact: true }).waitFor();
      await create.getByText("staff10@example.org").waitFor();
      await create
        .getByText(members.find((r) => r.email === "staff10@example.org").id, {
          exact: true,
        })
        .waitFor();
      assert.equal(await create.locator("form button").count(), 0);
      const close = create.getByRole("button", { name: "بستن" });
      await close.waitFor();
      const summary = create.locator(".profile-summary");
      const [avatar, identity, status] = await summary.evaluate((el) =>
        Array.from(el.children, (node) =>
          node.getBoundingClientRect().toJSON(),
        ),
      );
      assert.equal(avatar.width, 44);
      assert.ok(avatar.left > identity.right && identity.left > status.right);
      assert.ok(Math.abs(avatar.y - identity.y) < 2);
      assert.ok(Math.abs(avatar.y + 22 - status.y - status.height / 2) < 2);
      await p.screenshot({ path: dir + "/details-" + mode + ".png" });
      if (mode === "light") await close.click();
      else await p.keyboard.press("Escape");
      await create.waitFor({ state: "hidden" });
      await p.locator(".grid-filter").click();
      await p.locator(".lab-filter [role=combobox]").last().click();
      await p.getByRole("option").first().waitFor();
      await p.waitForTimeout(300);
      assert.equal(
        await p
          .getByRole("option")
          .first()
          .evaluate((el) => getComputedStyle(el).direction),
        "rtl",
      );
      await p.screenshot({ path: dir + "/filter-" + mode + ".png" });
      await p.keyboard.press("Escape");
      await p.keyboard.press("Escape");
      await p.locator(".lab-filter").waitFor({ state: "hidden" });
      assert.equal(
        await table.evaluate(
          (n) =>
            n.getBoundingClientRect().top -
            document.querySelector(".page-path").getBoundingClientRect().bottom,
        ),
        16,
      );
      await table.getByRole("button", { name: "نمایش", exact: true }).click();
      const layout = p.getByRole("dialog", { name: "تنظیمات نمایش" });
      await layout.waitFor();
      await layout.getByRole("checkbox", { name: "ایمیل" }).click();
      await table
        .locator("tbody tr")
        .first()
        .getByText("owner@example.org")
        .waitFor({ state: "hidden" });
      await layout
        .getByRole("button", { name: "پایین بردن نام و نام خانوادگی" })
        .click();
      await layout.getByText("بازنشانی نمایش").click();
      await p.waitForTimeout(300);
      await p.screenshot({ path: dir + "/display-" + mode + ".png" });
      await layout.getByRole("button", { name: "بستن", exact: true }).click();
      await layout.waitFor({ state: "hidden" });
      await table.getByText("owner@example.org").first().waitFor();
      assert.equal(await p.locator("main h1").innerText(), "ماژول کاربران");
      const scalar = p.getByRole("button", { name: "مستندات توسعه" });
      const edge = () =>
        scalar.evaluate((el) => {
          const s = getComputedStyle(el);
          return [
            s.borderWidth,
            s.borderColor,
            s.boxShadow,
            s.outlineStyle,
            el.offsetHeight,
            el.offsetWidth,
          ];
        });
      const initial = await edge();
      await scalar.hover();
      await p.waitForTimeout(200);
      assert.deepEqual(await edge(), initial);
      await p.keyboard.press("Tab");
      await scalar.focus();
      assert.equal((await edge())[3], "none");
      await scalar.click();
      await p
        .locator(".page-path")
        .getByText("مستندات توسعه", { exact: true })
        .waitFor();
      assert.equal(await p.locator("main h1").innerText(), "ماژول کاربران");
      const contract = await (
        await p.request.get("/admin/docs/users/openapi.json")
      ).json();
      const entries = Object.values(contract.paths).flatMap((methods) =>
        Object.values(methods),
      );
      assert.equal(entries.length, 10);
      assert.deepEqual(contract.security, [{ session: [] }]);
      assert.equal(contract.components.securitySchemes.session.in, "cookie");
      assert.equal(
        contract.components.securitySchemes.session.name,
        "carvanak",
      );
      const docs = p.frameLocator('iframe[title="مستندات توسعه"]');
      await docs
        .getByRole("link", { name: /Standalone · JWT Bearer/ })
        .first()
        .waitFor();
      await docs
        .getByRole("link", { name: /Service to service · OAuth 2.0/ })
        .first()
        .waitFor();
      const checkCrumb = (text) =>
        p
          .locator('.page-path [aria-current="page"]')
          .filter({ hasText: text })
          .waitFor();
      await checkCrumb("رابط پنل");
      const identityLink = docs
        .getByRole("link", { name: /Identity · Authentication/ })
        .first();
      async function checkGuideLink() {
        await identityLink.waitFor();
        assert.equal(
          await docs
            .getByText(
              /LOGIN_JSON|grant_type=client_credentials|H2M · Session with curl/,
            )
            .count(),
          0,
        );
      }
      await checkGuideLink();
      async function checkStatus(label, status, expected) {
        await docs
          .getByText(label, { exact: true })
          .first()
          .evaluate((n) => n.click());
        const op = docs
          .locator(".section")
          .filter({ has: docs.getByText(label, { exact: true }) })
          .filter({ has: docs.locator(".response-card") })
          .first();
        const card = op.locator(".response-card").first();
        await card.scrollIntoViewIfNeeded();
        await card.locator(".tab").filter({ hasText: status }).first().click();
        await card
          .locator(".http-status-summary")
          .filter({ hasText: expected })
          .waitFor();
        await card.screenshot({
          path: dir + "/" + label + "-" + mode + ".png",
        });
      }
      await checkStatus("EditProfile", "204", "HTTP 204 No Content");
      await identityLink.click();
      await checkCrumb("راهنمای احراز هویت");
      const authPage = docs;
      await authPage
        .getByText("Login", { exact: true })
        .first()
        .waitFor({ state: "attached", timeout: 8000 });
      await authPage
        .getByText("Logout", { exact: true })
        .first()
        .waitFor({ state: "attached" });
      await authPage
        .getByText("SignUp", { exact: true })
        .first()
        .waitFor({ state: "attached" });
      await authPage
        .getByText("Service authentication", { exact: true })
        .first()
        .waitFor();
      await authPage
        .locator("pre:visible,code:visible")
        .filter({ hasText: "LOGIN_JSON" })
        .first()
        .waitFor();
      await authPage
        .getByText(/M2M · OAuth 2.0 Client Credentials/)
        .filter({ visible: true })
        .first()
        .waitFor();
      await authPage
        .locator("pre:visible,code:visible")
        .filter({ hasText: "grant_type=client_credentials" })
        .first()
        .waitFor();
      await p.screenshot({ path: dir + "/identity-" + mode + ".png" });
      await checkStatus("Login", "401", "HTTP 401");
      await docs
        .getByRole("link", { name: "Users API", exact: true })
        .first()
        .click();
      await checkCrumb("رابط پنل");
      await identityLink.click();
      await checkCrumb("راهنمای احراز هویت");
      await p
        .locator(".page-path")
        .getByRole("link", { name: "مستندات توسعه" })
        .click();
      await checkCrumb("رابط پنل");
      for (const [name, proof] of [
        [/Standalone · JWT Bearer/, /JWT Bearer [+]/i],
        [/Service to service · OAuth 2.0/, /OAuth 2.0 Client Credentials [+]/i],
      ]) {
        const link = docs.getByRole("link", { name }).first();
        const target = await link.getAttribute("target");
        if (target === "_blank") {
          const [tab] = await Promise.all([
            p.waitForEvent("popup"),
            link.click(),
          ]);
          await tab.getByText(proof).first().waitFor({ timeout: 12000 });
          await tab.close();
        } else {
          await link.click();
          await docs.getByText(proof).first().waitFor({ timeout: 12000 });
          await docs
            .getByRole("link", { name: /Panel · Session/ })
            .first()
            .click();
          await docs
            .getByText(/Authentication uses/)
            .first()
            .waitFor();
        }
      }
      const selector = docs
        .locator(".document-selector button:visible")
        .first();
      for (const [view, label, heading] of [
        ["service", "Standalone API", "JWT Bearer +"],
        ["iam", "Service to service", "OAuth 2.0 Client Credentials +"],
        ["panel", "Panel API", "Authentication uses"],
      ]) {
        await docs
          .locator(
            ".document-selector button:visible, .t-doc__header button:visible",
          )
          .first()
          .waitFor();
        if (!(await selector.isVisible()))
          await docs
            .getByRole("button", { name: /Open Menu/i })
            .first()
            .click();
        await selector.click();
        await docs.getByRole("option", { name: label }).click();
        const closeMenu = docs.getByRole("button", { name: /Close Menu/i });
        if (await closeMenu.isVisible()) await closeMenu.click();

        await docs
          .getByText(new RegExp("^" + heading.replace("+", "[+]")))
          .first()
          .waitFor({ timeout: 12000 });
        await docs
          .getByText(
            "✓ " +
              {
                panel: "Panel · Session",
                service: "Standalone · JWT Bearer",
                iam: "Service to service · OAuth 2.0",
              }[view],
            { exact: true },
          )
          .first()
          .waitFor({ state: "attached", timeout: 5000 });
        await checkCrumb(
          {
            panel: "رابط پنل",
            service: "سرویس مستقل",
            iam: "ارتباط بین سرویس‌ها",
          }[view],
        );
        await checkGuideLink();
        if (view !== "panel") {
          const response = await p.request.get(
            "/admin/docs/users/openapi.json?view=" + view,
          );
          const data = await response.json();
          const ops = Object.values(data.paths).flatMap((methods) =>
            Object.values(methods),
          );
          assert.equal(ops.length, 10);
          assert.ok(
            ops.every(
              (o) =>
                o.security[0].delegation &&
                o.security[0][view === "iam" ? "oauth2" : "serviceToken"],
            ),
          );
          assert.equal(
            Object.keys(data.paths).every((x) =>
              x.startsWith("/internal/iam/"),
            ),
            view === "iam",
          );
          await docs
            .getByText(/Read-only reference/)
            .first()
            .waitFor();
          await p.waitForTimeout(500);
          assert.equal(await docs.locator("input:visible").count(), 0);
          assert.equal(
            await docs.getByRole("button", { name: /Test Request/i }).count(),
            0,
          );
          await p.screenshot({
            path: dir + "/view-" + view + "-" + mode + ".png",
          });
        }
      }
      const reference = await (
        await p.request.get("/admin/docs/users/openapi.json?reference=" + mode)
      ).json();
      const labels = Object.values(reference.paths).flatMap(Object.values);
      assert.equal(labels.length, entries.length);
      assert.equal(new Set(labels.flatMap((o) => o.tags)).size, 3);
      for (const op of labels) {
        assert.match(op.summary, /^[A-Z][a-z]+[A-Z][a-z]+$/);
        checkPermission(op);
        await docs
          .getByText(op.summary, { exact: true })
          .first()
          .waitFor({ state: "attached" });
      }
      await p.waitForTimeout(600);
      assert.equal(
        await docs
          .locator(".introduction-section")
          .first()
          .evaluate((n) => getComputedStyle(n).paddingTop),
        "24px",
      );
      assert.equal(
        await p
          .locator("main iframe")
          .evaluate(
            (n) =>
              n.getBoundingClientRect().top -
              document.querySelector(".page-path").getBoundingClientRect()
                .bottom,
          ),
        16,
      );
      await docs
        .getByText(/Authentication uses the current panel session/)
        .first()
        .waitFor();
      await p.screenshot({ path: dir + "/start-" + mode + ".png" });
      await docs
        .locator(".tag-section-container")
        .first()
        .evaluate((n) => n.scrollIntoView());
      await p.waitForTimeout(500);
      const offsets = await docs
        .locator(".references-rendered .section-content")
        .evaluateAll((nodes) =>
          nodes
            .filter((n) => n.offsetWidth)
            .map((n) => n.getBoundingClientRect().left),
        );
      assert.ok(
        offsets.length > 1 && Math.max(...offsets) - Math.min(...offsets) < 1,
        JSON.stringify(offsets),
      );
      await docs
        .locator(".tag-section-container")
        .first()
        .evaluate((n) => n.scrollIntoView());
      await p.waitForTimeout(500);
      await p.screenshot({ path: dir + "/rows-" + mode + ".png" });
      await docs
        .getByText(api, { exact: true })
        .filter({ visible: true })
        .first()
        .click();
      const tab = docs
        .getByText("400", { exact: true })
        .filter({ visible: true })
        .first();
      await tab.click();
      await docs
        .getByText(/اطلاعات واردشده معتبر نیست/)
        .filter({ visible: true })
        .first()
        .waitFor();
      await docs
        .getByText("Example", { exact: true })
        .filter({ visible: true })
        .first()
        .click();
      await docs
        .getByText(/validation_error/)
        .filter({ visible: true })
        .first()
        .waitFor();
      await p.screenshot({ path: dir + "/problem-" + mode + ".png" });
      await docs
        .getByRole("button", { name: /Test Request/i })
        .first()
        .click();
      const [response] = await Promise.all([
        p.waitForResponse((r) => new URL(r.url()).pathname === api),
        docs.getByRole("button", { name: /^Send/i }).first().click(),
      ]);
      assert.equal(response.status(), 200);
      assert.ok((await response.json()).rows.length);
      await p.screenshot({ path: dir + "/scalar-" + mode + ".png" });
      await p.goto("/admin#users");
      await table.getByText("staff10@example.org").first().waitFor();
      await table.getByRole("button", { name: "ویرایش نمایهٔ مالک" }).click();
      const dialog = p.getByRole("dialog");
      await dialog.getByText("نمایه کاربر", { exact: true }).waitFor();
      assert.equal(
        await table
          .locator(".record-actions button")
          .first()
          .getAttribute("data-tone"),
        "warning",
      );
      assert.equal(
        await dialog.locator(".remove-photo").getAttribute("data-tone"),
        "danger",
      );
      const ownerSwitch = dialog.getByRole("switch");
      await p.screenshot({ path: dir + "/switch-" + mode + ".png" });
      assert.ok(await ownerSwitch.isDisabled());
      assert.equal(await ownerSwitch.getAttribute("aria-checked"), "true");
      assert.ok(
        await ownerSwitch.evaluate((el) => {
          const text = document.createRange();
          text.selectNodeContents(
            [...el.parentElement.childNodes].find(
              (n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim(),
            ),
          );
          return (
            text.getBoundingClientRect().left >=
            el.getBoundingClientRect().right - 0.5
          );
        }),
      );
      assert.equal(await ownerSwitch.evaluate((el) => el.offsetWidth), 36);
      const before = await dialog
        .locator(".profile-summary img")
        .getAttribute("src");
      await dialog.locator("input[type=file]").setInputFiles({
        name: "replacement.jpg",
        mimeType: "image/jpeg",
        buffer: photo,
      });
      await p.waitForFunction(
        (old) => document.querySelector(".profile-summary img")?.src !== old,
        before,
      );
      assert.equal(await dialog.locator(".profile-summary img").count(), 1);
      if (mode === "dark") {
        await dialog.getByRole("button", { name: "حذف تصویر" }).click();
        await p.getByRole("dialog", { name: "تصویر نمایه حذف شود؟" }).getByRole("button", { name: "حذف", exact: true }).click();
        await p.locator(".remove-photo").waitFor({ state: "hidden" });
        assert.ok(!(await list()).rows[0].thumbnail);
      }
      await dialog
        .getByLabel("نام و نام خانوادگی")
        .fill(mode === "light" ? "نگار محمدی" : "نگار احمدی");
      await dialog.getByLabel("شمارهٔ تماس").fill("۰۹۱۲۳۴۵۶۷۸۹");
      assert.ok(
        await dialog.getByLabel("ایمیل ورود").evaluate((el) => el.readOnly),
      );
      await p.waitForTimeout(300);
      await p.screenshot({ path: dir + "/profile-" + mode + ".png" });
      await dialog.getByRole("button", { name: "ذخیره" }).click();
      await dialog.waitFor({ state: "hidden" });
      await table
        .getByText(mode === "light" ? "نگار محمدی" : "نگار احمدی")
        .waitFor();
      data = await list();
      assert.equal(data.rows[0].phone, "09123456789");
      assert.equal(data.rows[0].email, "owner@example.org");
      for (const width of [1920, 1440, 1100]) {
        await p.setViewportSize({ width, height: 900 });
        const frameWidth = await p
          .locator(".layout")
          .evaluate((el) => el.getBoundingClientRect().width);
        assert.ok(
          Math.abs(frameWidth - Math.min(width * 0.94, 1440)) < 1,
          String(frameWidth),
        );
        await p.waitForTimeout(300);
        assert.ok(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
        await p.screenshot({
          path: dir + "/users-" + mode + width + ".png",
          fullPage: true,
        });
      }
      await table.getByLabel("بعدی", { exact: true }).click();
      await table.getByText("staff21@example.org").first().waitFor();
      const search = table.locator("input").first();
      await search.fill("مینا");
      await table.getByText("staff10@example.org").first().waitFor();
      await search.fill("absent");
      await table.locator("tbody tr").first().waitFor({ state: "hidden" });
      await search.fill("");
      await table.getByText("staff10@example.org").first().waitFor();
    }

    await p.locator(".grid-filter").click();
    await p.locator(".lab-filter [role=combobox]").last().click();
    await p.getByRole("option", { name: "غیرفعال", exact: true }).click();
    await p.keyboard.press("Escape");
    await p.locator(".lab-filter button[type=submit]").click();
    await p
      .locator(".dt tbody tr")
      .first()
      .getByText("staff11@example.org")
      .waitFor();
    assert.equal(await p.locator(".dt tbody tr").count(), 1);
    assert.equal(
      (await p.request.get("/admin/docs/users/openapi.json")).status(),
      200,
    );
    await stop();
    await start("identity");
    await p.reload();
    await p.locator("main h1").waitFor();
    assert.equal(await p.locator('.dt,aside a[href="#users"]').count(), 0);
    for (const url of [
      api,
      "/admin/docs/users",
      "/admin/docs/users/openapi.json",
    ])
      assert.equal((await p.request.get(url)).status(), 404);
    await stop();
    await start("users,notification");
    await p.reload();
    await p.locator(".dt").waitFor();
    assert.deepEqual(await list(), data);
    assert.equal((await call(p, command)).status(), 204);
    await checkProblem(await call(p, command), 409, "conflict");
    assert.equal((await list("?status=disabled")).total, 2);
    assert.equal(
      (await p.request.post(api, { headers, data: input })).status(),
      204,
    );
    assert.equal(
      (await p.request.post(api, { headers, data: input })).status(),
      400,
    );
    const added = (await list("?search=newuser")).rows[0];
    assert.equal(added.name, "مینا کریمی");
    assert.equal(added.status, "active");
    const pending = (await list("?status=pending")).rows[0];
    const change = async (id, action, extra = {}) => {
      const { roleId, status } = await (
        await p.request.get(api + "/" + id)
      ).json();
      assert.equal(
        (await call(p, { id, action, roleId, status, ...extra })).status(),
        204,
        action,
      );
    };
    await change(pending.id, "approve", { nextRole: one });
    await change(pending.id, "role", { nextRole: two });
    await change(pending.id, "password", { password, confirmation: password });
    await change(pending.id, "suspend");
    await change(pending.id, "activate", { nextRole: one });
    await change(pending.id, "profile", {
      name: "کاربر نمونه",
      phone: "۰۹۱۲۳۴۵۶۷۸۹",
      portrait: photo.toString("base64"),
    });
    const detail = await (await p.request.get(api + "/" + pending.id)).json();
    assert.ok(detail.thumbnail);
    assert.equal(detail.phone, "09123456789");
    assert.equal(
      (
        await call(p, {
          id: pending.id,
          action: "profile",
          portrait: "",
          roleId: detail.roleId,
          status: "disabled",
        })
      ).status(),
      409,
    );
    assert.ok(
      (await (await p.request.get(api + "/" + pending.id)).json()).thumbnail,
    );
    await change(pending.id, "profile", {
      portrait: "",
    });
    assert.ok(
      !(await (await p.request.get(api + "/" + pending.id)).json()).thumbnail,
    );
    for (const mode of ["light", "dark"]) {
      await p.evaluate((m) => localStorage.setItem("admin-theme", m), mode);
      await p.goto("/admin");
      await p.goto("/admin#users");
      const directory = p.locator(".dt");
      const drawer = p.getByRole("dialog");
      const submit = async (method) => {
        const [r] = await Promise.all([
          p.waitForResponse(
            (r) => r.request().method() === method && r.url().includes(api),
          ),
          drawer.locator("button[type=submit]").click(),
        ]);
        assert.equal(r.status(), 204, r.url());
        await drawer.waitFor({ state: "hidden" });
      };
      await p
        .locator(".users-directory .dt-head button[data-tone=success]")
        .click();
      await drawer.getByLabel("نام", { exact: true }).fill("کاوه");
      await drawer.getByLabel("نام خانوادگی", { exact: true }).fill("طالبی");
      await drawer
        .getByLabel("ایمیل", { exact: true })
        .fill("ui-new-" + mode + "@example.org");
      await drawer.getByLabel("شماره همراه", { exact: true }).fill(input.phone);
      await drawer.getByRole("combobox").click();
      await p.getByRole("option").first().click();
      await drawer.getByLabel("رمز جدید", { exact: true }).fill(password);
      await drawer.getByLabel("تکرار رمز", { exact: true }).fill(password);
      await submit("POST");
      const search = directory.locator("input").first();
      const applicant = (await list("?status=pending")).rows[0];
      await search.fill(applicant.email);
      const row = directory
        .locator("tbody tr")
        .filter({ hasText: applicant.email });
      const open = async (name) => {
        await row.getByRole("button", { name, exact: true }).click();
        await drawer.waitFor();
      };
      for (const action of [
        "تأیید عضویت",
        "تغییر نقش",
        "غیرفعال‌سازی",
        "فعال‌سازی",
        "تغییر رمز",
        "ویرایش نمایه",
      ]) {
        await open(action);
        if (await drawer.getByRole("combobox").count()) {
          await drawer.getByRole("combobox").click();
          await p.getByRole("option").first().click();
        }
        if (action === "تغییر رمز") {
          await drawer.getByLabel("رمز جدید", { exact: true }).fill(password);
          await drawer.getByLabel("تکرار رمز", { exact: true }).fill(password);
        }
        if (action === "ویرایش نمایه") {
          await drawer.locator("input[type=file]").setInputFiles({
            name: "test.jpg",
            mimeType: "image/jpeg",
            buffer: photo,
          });
          await drawer.getByRole("button", { name: "حذف تصویر" }).waitFor();
        }
        await p.screenshot({
          path: dir + "/action-" + action + "-" + mode + ".png",
        });
        await submit(action === "ویرایش نمایه" ? "PATCH" : "POST");
        await row.waitFor();
      }
      await row.locator("img").evaluate((img) => img.decode());
      for (const status of ["disabled", "active"]) {
        await open("ویرایش نمایه");
        const toggle = drawer.getByRole("switch");
        await toggle.click();
        await submit("PATCH");
        await row
          .getByText(status === "active" ? "فعال" : "غیرفعال", { exact: true })
          .waitFor();
        assert.equal(
          (await (await p.request.get(api + "/" + applicant.id)).json()).status,
          status,
        );
      }
      if (mode === "light") continue;
      await guest.goto("/admin");
      await guest.locator("[name=email]").fill(applicant.email);
      await guest.locator("[name=password]").fill(password);
      await guest.locator("button[type=submit]").click();
      await guest.locator(".ck-path").waitFor();
      assert.equal((await guest.request.get(api)).status(), 403);
      const current = await p.request.get(api + "/" + applicant.id);
      const member = await current.json();
      await change(applicant.id, "profile", {
        name: member.name,
        phone: member.phone,
        nextStatus: "disabled",
      });
      assert.equal((await guest.request.get(api)).status(), 401);
    }
    console.log("Registration lifecycle passed", path.basename(dir));
  } finally {
    await dispose(app, browser);
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
