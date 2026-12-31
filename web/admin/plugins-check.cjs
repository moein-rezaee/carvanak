const assert = require("node:assert/strict"),
  net = require("node:net"),
  fs = require("node:fs"),
  { once } = require("node:events"),
  { spawn, execFileSync } = require("node:child_process");
const { randomUUID } = require("node:crypto");
async function run() {
  const binary = process.argv[2],
    { dir, dispose } = require("./test-shop.cjs")();
  let site = dir;
  let server,
    browser,
    base,
    cookie = "";
  const credentials = { Email: "owner@example.org", Password: randomUUID() };
  const path = "/api/v1/plugins",
    users = "/admin/api/modules/users/members";
  async function stop() {
    if (server?.exitCode === null) {
      server.kill("SIGTERM");
      await once(server, "exit");
    }
  }
  async function start(...args) {
    await stop();
    const socket = net.createServer().listen(0, "127.0.0.1");
    await once(socket, "listening");
    const addr = "127.0.0.1:" + socket.address().port;
    socket.close();
    await once(socket, "close");
    base = "http://" + addr;
    server = spawn(
      binary,
      ["-addr", addr, "-data", site, "-plugin-key", process.env.CARVANAK_TEST_PUBLIC_KEY || "bin/users.pub", ...args],
      {
        env: { PATH: process.env.PATH, HOME: process.env.HOME },
        stdio: ["ignore", "ignore", "inherit"],
      },
    );
    for (let i = 0; i < 100; i++) {
      if ((await fetch(base + "/healthz").catch(() => null))?.ok) return;
      if (server.exitCode !== null) throw Error("startup");
      await new Promise((r) => setTimeout(r, 80));
    }
    throw Error("timeout");
  }
  async function request(url, status = 200, body, extra = {}) {
    const res = await fetch(base + url, {
      method: body ? "POST" : "GET",
      headers: {
        Cookie: cookie,
        "Content-Type": "application/json",
        "X-Carvanak": "1",
        ...extra,
      },
      body: body && JSON.stringify(body),
      redirect: "manual",
    });
    assert.equal(res.status, status, url);
    if (res.headers.has("set-cookie"))
      cookie = res.headers.get("set-cookie").split(";")[0];
    if (res.headers.get("content-type")?.includes("json")) return res.json();
  }
  async function apply(action, status = 200, override = {}) {
    const state = await request(path);
    return request(path, status, {
      action,
      id: "users",
      version: state.packages.find((p) => p.id === "users").version,
      revision: state.revision,
      ...override,
    });
  }
  try {
    console.log(dir);
    if (process.argv.includes("--party")) {
      const second = require("./test-shop.cjs")();
      try {
        browser = await require("playwright-core").chromium.launch({executablePath:process.env.CARVANAK_TEST_CHROME});
        const launch = async index => {
          site = index ? second.dir : dir;
          cookie = "";
          await start("-plugins","-panel","v1","-modules","identity,users,accessmanager,customer");
          await request("/setup",204,{...credentials,Name:index?"دوم":"اول",Kind:"physical",Lang:"fa",Unit:"IRT",Code:fs.readFileSync(site+"/setup.key","utf8").trim()});
          return base;
        };
        await require("./party-check.cjs")({browser,launch,credentials,dir});
      } finally {
        await stop();
        await second.dispose();
      }
      return;
    }
    if(process.argv.includes("--access") || process.argv.includes("--customer")){
      await start("-plugins","-panel","v1","-modules","identity,users,accessmanager,customer")
      await request("/setup",204,{...credentials,Name:"نمونه",Kind:"physical",Lang:"fa",Unit:"IRT",Code:fs.readFileSync(dir+"/setup.key","utf8").trim()})
      browser=await require("playwright-core").chromium.launch({executablePath:process.env.CARVANAK_TEST_CHROME})
      if(process.argv.includes("--customer")) return await require("./modules/customer/check.cjs")({browser,base,credentials,dir})
      await require("./modules/accessmanager/check.cjs")({browser,base,credentials,dir})
      return
    }
    await start("-plugin-api");
    await request("/admin", 404);
    await request("/assets/frame.js", 404);
    await request(path, 401);
    await request("/setup", 204, {
      ...credentials,
      Name: "نمونه",
      Kind: "physical",
      Lang: "fa",
      Unit: "IRT",
      Code: fs.readFileSync(dir + "/setup.key", "utf8").trim(),
    });
    await request(users, 404);
    const spec = await request(path + "/openapi.json");
    for (const entry of Object.values(spec.paths))
      for (const op of Object.values(entry)) {
        assert.match(op.summary, /^[A-Z][a-zA-Z0-9]+$/);
        assert.equal(op.operationId, op.summary);
      }
    const zip = fs.readFileSync("bin/users.zip");
    const upload = async (raw, revision) =>
      fetch(base + path + "/zip", {
        method: "POST",
        headers: {
          Cookie: cookie,
          "Content-Type": "application/zip",
          "X-Carvanak": "1",
          "X-Plugin-Revision": String(revision),
        },
        body: raw,
      });
    const corrupt = Buffer.from(zip);
    corrupt[500] ^= 1;
    assert.equal((await upload(corrupt, 0)).status, 400);
    assert.equal((await upload(zip, 0)).status, 200);
    assert.equal((await upload(zip, 0)).status, 409);
    await start("-plugin-api");
    await request("/login", 204, credentials);
    assert.equal((await request(users)).rows[0].id, "owner");
    await apply("disable");
    await apply("uninstall");
    await request(path, 403, {}, { "X-Carvanak": "0" });
    await request(path, 403, {}, { "Sec-Fetch-Site": "cross-site" });
    await request(path, 400, { extra: true });
    await apply("install", 409, { version: "0.0.1" });
    await apply("install", 404, { id: "identity" });
    await apply("install");
    await apply("install", 409, { revision: 0 });
    await apply("uninstall", 409);
    const original = await request(users);
    assert.equal(original.rows[0].id, "owner");
    await apply("disable");
    await request(users, 404);
    await apply("enable");
    await request(users);
    await apply("disable");
    await apply("uninstall");
    await apply("rollback");
    assert.equal((await request(path)).installed.users.active, false);
    await apply("uninstall");
    await start("-plugin-api");
    await request("/login", 204, credentials);
    await request(users, 404);
    await apply("install");
    assert.deepEqual((await request(users)).rows, original.rows);
    await stop();
    const cli = (op) =>
      JSON.parse(
        execFileSync(binary, ["-plugin", op, "-data", dir], {
          encoding: "utf8",
        }),
      );
    assert.equal(cli("disable:users").installed.users.active, false);
    assert.deepEqual(cli("uninstall:users").installed, {});
    console.log("PASS API without panel, CAS, rollback, CLI, restart");
    if (process.argv.includes("--headless-only")) return;
    await start("-panel", "v1", "-modules", "identity,users,notification");
    await request("/login", 204, credentials);
    browser = await require("playwright-core").chromium.launch({
      executablePath: process.env.CARVANAK_TEST_CHROME,
    });
    const p = await browser.newPage({
      baseURL: base,
      viewport: { width: 1440, height: 900 },
    });
    p.setDefaultTimeout(7500);
    const errors = [];
    p.on("pageerror", (error) => errors.push(error.message));
    await p.goto("/admin");
    await p.locator("[name=email]").fill(credentials.Email);
    await p.locator("[name=password]").fill(credentials.Password);
    await p.locator("button[type=submit]").click();
    const menu = p.locator('aside a[href="#plugins"]');
    await menu.click();
    const installed = p.locator('a[href="#users"]');
    const cmd = (key) =>
      p.locator('[data-package="users"] [data-command="' + key + '"]');
    async function shoot(id) {
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(200);
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      await p.screenshot({ path: dir + "/" + id + ".png" });
    }
    async function change(action, next, photo) {
      await cmd(action).click();
      const dialog = p.getByRole("dialog");
      await dialog.waitFor();
      if (photo) await shoot(photo);
      await Promise.all([
        p.waitForEvent("load"),
        dialog.getByRole("button", { name: "تأیید", exact: true }).click(),
      ]);
      await cmd(next).waitFor();
      const active = next === "disable";
      assert.equal(await installed.count(), Number(active));
      await request(users, active ? 200 : 404);
      await request("/admin/docs/users/openapi.json", active ? 200 : 404);
      await request("/admin/docs/users", active ? 200 : 404);
    }
    async function installZip(photo) {
      await p.locator("input[type=file]").setInputFiles("bin/users.zip");
      const dialog = p.getByRole("dialog");
      await dialog.waitFor();
      if (photo) await shoot(photo);
      await Promise.all([
        p.waitForEvent("load", { timeout: 25000 }),
        dialog.getByRole("button", { name: "تأیید", exact: true }).click(),
      ]);
      await cmd("disable").waitFor();
      assert.ok((await request(path)).installed.users.digest);
      const response = await p.request.get(users);
      assert.equal(response.headers()["x-users-runtime"], "wasm");
      await request(users + "?size=5", 400);
    }
    const pid = server.pid;
    const hash = () =>
      [
        binary,
        "internal/web/assets/frame.js",
        "internal/web/assets/frame.css",
      ].map((file) =>
        require("node:crypto")
          .createHash("sha256")
          .update(fs.readFileSync(file))
          .digest("hex"),
      );
    const baseline = hash();
    const ext = "/api/v1/extensions/counter";
    const card = p.locator('[data-package="counter"]');
    const counterLink = p.locator('aside a[href="#counter"]');
    async function confirmAction() {
      const dialog = p.getByRole("dialog");
      await dialog.waitFor();
      await Promise.all([
        p.waitForEvent("load", { timeout: 25000 }),
        dialog.getByRole("button", { name: "تأیید", exact: true }).click(),
      ]);
    }
    async function addCounter() {
      await p.locator("input[type=file]").setInputFiles("bin/counter.zip");
      await confirmAction();
      await counterLink.waitFor();
      assert.equal(server.pid, pid);
      assert.deepEqual(hash(), baseline);
    }
    async function alterCounter(action) {
      await card.locator('[data-command="' + action + '"]').click();
      await confirmAction();
      await cmd("disable").waitFor();
    }
    async function testCounter(theme) {
      await request(ext, 404);
      await addCounter();
      const state = await request(path);
      assert.ok(state.installed.counter.digest && state.installed.users.digest);
      const original = await request(ext);
      await shoot("packages-" + theme);
      await counterLink.click();
      await p
        .locator(".demo-counter output")
        .getByText(original.count.toLocaleString("fa"), { exact: true })
        .waitFor();
      await p.locator(".demo-counter button").click();
      await p
        .locator(".demo-counter output")
        .getByText((original.count + 1).toLocaleString("fa"), { exact: true })
        .waitFor();
      await shoot("counter-" + theme);
      await p.getByRole("button", { name: "مستندات توسعه" }).click();
      await p
        .frameLocator("iframe")
        .getByText("IncrementCounter", { exact: true })
        .first()
        .waitFor();
      await shoot("counter-docs-" + theme);
      await menu.click();
      await alterCounter("disable");
      await request(ext, 404);
      await request("/admin/docs/counter/openapi.json", 404);
      await request(
        path + "/assets/counter/" + state.installed.counter.digest + "/page.js",
        404,
      );
      await alterCounter("uninstall");
      await request(ext, 404);
      await addCounter();
      assert.equal((await request(ext)).count, original.count + 1);
      await alterCounter("disable");
      await alterCounter("uninstall");
      await request(users);
      assert.equal(server.pid, pid);
      assert.deepEqual(hash(), baseline);
      console.log("PASS dual ZIP", theme, pid, baseline[0]);
    }
    let member;
    for (const theme of ["light", "dark"]) {
      await p.evaluate((m) => localStorage.setItem("admin-theme", m), theme);
      await p.reload();
      await cmd("install").waitFor();
      await shoot("available-" + theme);
      await installZip("install-" + theme);
      await shoot("active-" + theme);
      await testCounter(theme);
      if (!member) {
        await request("/admin/api/team", 204, {
          role: { name: "اپراتور", scopes: ["notification.read"] },
        });
        const options = await request(
          "/admin/api/modules/users/assignable-roles",
        );
        const email = "operator@example.org",
          password = randomUUID();
        await request(users, 204, {
          firstName: "مینا",
          lastName: "کریمی",
          phone: "09122223344",
          email,
          nextRole: options[0].value,
          password,
          confirmation: password,
        });
        member = (await request(users + "?search=operator")).rows[0];
        assert.equal(member.name, "مینا کریمی");
        const staff = await browser.newPage({ baseURL: base });
        assert.equal(
          (
            await staff.request.post("/login", {
              headers: { "X-Carvanak": "1" },
              data: { email, password },
            })
          ).status(),
          204,
        );
        await staff.goto("/admin");
        await staff.locator("main h1").waitFor();
        assert.equal(
          await staff.locator('aside a[href="#plugins"]').count(),
          0,
        );
        assert.ok(
          [401, 403].includes((await staff.request.get(path)).status()),
        );
        assert.equal(
          (await staff.request.get("/admin/docs/plugins")).status(),
          403,
        );
        await addCounter();
        await staff.reload();
        await staff.locator("main h1").waitFor();
        assert.equal(
          await staff.locator('aside a[href="#counter"]').count(),
          0,
        );
        for (const target of [ext, "/admin/docs/counter/openapi.json"]) {
          const res = await staff.request.get(target);
          assert.ok(
            [401, 403, 404].includes(res.status()),
            String(res.status()),
          );
        }
        await alterCounter("disable");
        await alterCounter("uninstall");
        await staff.close();
      }
      await installed.click();
      await p.waitForFunction(() => !!window.CarvanakUsers);
      await p
        .getByText("operator@example.org", { exact: true })
        .first()
        .waitFor();
      await shoot("users-" + theme);
      await menu.click();
      await p.getByRole("button", { name: "مستندات توسعه" }).click();
      await p
        .frameLocator("iframe")
        .getByText("InstallZip", { exact: true })
        .first()
        .waitFor();
      await shoot("docs-" + theme);
      await p
        .frameLocator("iframe")
        .getByText("InstallZip", { exact: true })
        .first()
        .click();
      await shoot("endpoint-" + theme);
      await menu.click();
      await change("disable", "enable");
      await shoot("disabled-" + theme);
      await change("enable", "disable");
      await change("disable", "enable");
      await change("uninstall", "install", "remove-" + theme);
      await change("rollback", "enable");
      await change("uninstall", "install");
      await installZip();
      assert.deepEqual(
        (await request(users + "?search=operator")).rows[0],
        member,
      );
      await change("disable", "enable");
      await change("uninstall", "install");
      await change("install", "disable");
      await installZip();
      await change("rollback", "disable");
      assert.equal((await request(path)).installed.users.digest, undefined);
      await installZip();
      assert.deepEqual(
        (await request(users + "?search=operator")).rows[0],
        member,
      );
      await p.setViewportSize({ width: 390, height: 844 });
      await shoot("mobile-" + theme);
      await p.setViewportSize({ width: 768, height: 1024 });
      await shoot("tablet-" + theme);
      await p.setViewportSize({ width: 1440, height: 900 });
      await change("disable", "enable");
      await change("uninstall", "install");
    }
    assert.deepEqual(errors, []);
    // This host has no bundled packages. Discovery and restart rely on the
    // stored ZIP alone. Only restart after proving hot registration above.
    site = dir + "/isolated";
    cookie = "";
    await start("-plugin-api", "-modules", "identity");
    await request("/setup", 204, {
      ...credentials,
      Name: "نمونه",
      Kind: "physical",
      Lang: "fa",
      Unit: "IRT",
      Code: fs.readFileSync(site + "/setup.key", "utf8").trim(),
    });
    const empty = await request(path);
    assert.deepEqual(empty.packages, []);
    assert.equal(
      (await upload(fs.readFileSync("bin/counter.zip"), empty.revision)).status,
      200,
    );
    assert.equal((await request(ext)).count, 0);
    const saved = await request(ext, 200, {});
    await start("-plugin-api", "-modules", "identity");
    await request("/login", 204, credentials);
    assert.deepEqual(await request(ext), saved);
    assert.deepEqual(
      (await request(path)).packages.map((p) => p.id),
      ["counter"],
    );
    console.log(
      "PASS runtime discovery without bundled packages, persisted document after restart",
    );
    site = dir;
    cookie = "";
    await start("-plugin-api");
    await request("/login", 204, credentials);
    await request(users, 404);
    await apply("install");
    assert.deepEqual(
      (await request(users + "?search=operator")).rows[0],
      member,
    );
    console.log(
      "PASS owner UI, staff denial, Scalar, both themes, retained operator after restart",
    );
  } finally {
    await dispose(server, browser);
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
