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
    await start("users");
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
    assert.equal((await guest.request.get(api)).status(), 401);
    const headers = { "X-Carvanak": "1" };
    const password = require("node:crypto").randomUUID();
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
    assert.equal((await p.request.get(api + "?sort=other")).status(), 400);
    for (const mode of ["light", "dark"]) {
      await p.evaluate((m) => localStorage.setItem("admin-theme", m), mode);
      await p.goto("/admin");
      await p.locator('aside a[href="#users"]').click();
      const table = p.locator(".dt");
      await table.getByText("staff10@example.org").first().waitFor();
      assert.equal(
        await p.locator("body.dark").count(),
        Number(mode === "dark"),
      );
      await table.getByRole("button", { name: "ویرایش نمایهٔ مالک" }).click();
      const dialog = p.getByRole("dialog");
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
      for (const width of [1440, 1100]) {
        await p.setViewportSize({ width, height: 900 });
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
    await p.locator(".inline-filters [role=combobox]").last().click();
    await p.getByRole("option", { name: "غیرفعال", exact: true }).click();
    await p.keyboard.press("Escape");
    await p.locator(".dt-form button[type=submit]").click();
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
    await start("users");
    await p.reload();
    await p.locator(".dt").waitFor();
    assert.deepEqual(await list(), data);
    console.log("Registration lifecycle passed", path.basename(dir));
  } finally {
    await dispose(app, browser);
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
