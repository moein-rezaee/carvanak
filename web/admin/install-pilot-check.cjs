const fs = require("node:fs"),
  net = require("node:net"),
  assert = require("node:assert/strict");
const { once } = require("node:events"),
  { spawn, execFileSync } = require("node:child_process");
const { chromium } = require("playwright-core"),
  { randomUUID, createHash } = require("node:crypto");
const { DatabaseSync, backup } = require("node:sqlite");
const source = process.argv[2];
const { dir, dispose } = require("./test-shop.cjs")();
const headers = { "X-Carvanak": "1" },
  media = "/api/v1/media",
  themes = "/api/v1/themes",
  team = "/admin/api/team";
let server, browser, baseURL;
async function stop() {
  if (server && server.exitCode === null && !server.signalCode) {
    const done = once(server, "exit");
    server.kill();
    await done;
  }
}
async function start(disabled) {
  await stop();
  server = spawn("./bin/e1", ["-addr", new URL(baseURL).host, "-data", dir], {
    stdio: "inherit",
    env: {
      PATH: process.env.PATH,
      HOME: process.env.HOME,
      CARVANAK_DISABLED_MODULES: disabled,
    },
  });
  for (let i = 0; i < 100 && server.exitCode === null; i++) {
    if (
      await fetch(baseURL + "/healthz").then(
        (r) => r.ok,
        () => false,
      )
    )
      return;
    await new Promise((resolve) => setTimeout(resolve, 80));
  }
  throw Error("startup failed " + disabled);
}
async function check(ctx, url, status = 200, data, type) {
  const r = await ctx.request.fetch(url, {
    method: data === undefined ? "GET" : "POST",
    data,
    headers: type ? { ...headers, "Content-Type": type } : headers,
  });
  assert(
    [status].flat().includes(r.status()),
    url + " expected " + status + " got " + r.status(),
  );
  return r;
}
async function login(email, password) {
  const c = await browser.newContext({ baseURL });
  await check(c, "/login", [200, 204], { email, password });
  return c;
}
async function main() {
  console.log(dir);
  const db = new DatabaseSync(source + "/shop.db", { readOnly: true });
  try {
    await backup(db, dir + "/shop.db");
  } finally {
    db.close();
  }
  for (const folder of ["media", "blobs"])
    fs.cpSync(source + "/" + folder, dir + "/" + folder, { recursive: true });
  const socket = net.createServer().listen(0, "127.0.0.1");
  await once(socket, "listening");
  baseURL = "http://127.0.0.1:" + socket.address().port;
  socket.close();
  await once(socket, "close");
  browser = await chromium.launch({
    executablePath: process.env.CARVANAK_TEST_CHROME,
  });
  await start("media");
  const owner = await login(
    "owner@elora.test",
    fs.readFileSync(source + "/owner.txt", "utf8").trim(),
  );
  const page = await owner.newPage();
  page.setDefaultTimeout(4000);
  async function menu(p, m, t) {
    await p.goto("about:blank");
    await p.goto("/admin#library");
    await p.locator(".workbar .sign-out").waitFor({ state: "attached" });
    for (const [id, present] of [
      ["library", m],
      ["themes", t],
    ]) {
      assert.equal(
        await p.locator('.workbar a[href$="#' + id + '"]').count(),
        +present,
        id + " menu",
      );
      if (!present)
        assert.equal(await p.locator("#" + id).count(), 0, id + " page");
    }
  }
  async function routes(m, t) {
    for (const [id, url, on] of [
      ["media", media, m],
      ["theme", themes, t],
    ]) {
      await check(owner, url, on ? 200 : 404);
      await check(owner, "/admin/docs/" + id + "/openapi.json", on ? 200 : 404);
    }
    await menu(page, m, t);
    console.log("routes/menu", m, t);
  }
  await routes(false, false);
  await start("");
  await routes(true, true);
  async function staff(scope) {
    const name = "pilot" + randomUUID().slice(0, 8),
      password = randomUUID(),
      email = name + "@example.org";
    await check(owner, team, 204, { role: { name, scopes: [scope] } });
    const roleId = (await (await check(owner, team)).json()).roles.find(
      (r) => r.name === name,
    ).id;
    await check(owner, team, 204, {
      member: { email, roleId, active: true },
      password,
    });
    return login(email, password);
  }
  const reader = await staff("media.read"),
    writer = await staff("media.write"),
    other = await staff("order.read");
  const guest = await browser.newContext({ baseURL });
  const image = fs.readFileSync("web/preview/assets/5.webp");
  const upload = (c, status) =>
    check(c, media + "?name=e1.webp", status, image, "image/webp");
  const file = await (await upload(writer, 201)).json();
  assert(file.id);
  const stored = await (await check(owner, "/media/library/" + file.id)).body();
  assert(stored.length > 0);
  async function permissions() {
    for (const c of [reader, writer, other, guest]) {
      const allowed = c === reader || c === writer;
      await check(c, media, allowed ? 200 : [401, 403]);
      await check(c, themes, [401, 403]);
      if (!allowed)
        await check(c, "/media/library/" + file.id, [401, 403, 404]);
      if (c !== writer) await upload(c, [401, 403]);
      if (c !== guest) {
        const p = await c.newPage();
        let requests = 0;
        p.on("request", r => {
          if (r.url().includes("/Order/Paged?")) requests++;
        });
        await p.goto("/admin#overview");
        const canReadOrders = c === other;
        await p.locator(canReadOrders ? "#overview .metrics" : "#overview .dashboard-empty").waitFor();
        assert.equal(requests, Number(canReadOrders));
        assert.equal(await p.locator("#overview a[href='#orders']").count(), Number(canReadOrders));
        await menu(p, allowed, false);
        await p.close();
      }
    }
    assert(
      (await (await check(reader, "/media/library/" + file.id)).body()).equals(
        stored,
      ),
    );
  }
  await permissions();
  const state = async () => (await check(owner, themes)).json();
  const before = await state();
  const pkg = dir + "/package";
  fs.cpSync("packaging/themes/anar", pkg, { recursive: true });
  const manifest = pkg + "/theme.json";
  fs.writeFileSync(
    manifest,
    JSON.stringify({
      ...JSON.parse(fs.readFileSync(manifest)),
      key: "pilot-eone",
      name: "انار آزمایشی",
    }),
  );
  const zip = execFileSync(
    "zip",
    ["-q", "-", "theme.json", "layout.liquid", "style.css"],
    { cwd: pkg },
  );
  await page.goto("/admin#themes");
  await page
    .locator("#themes input[type=file]")
    .setInputFiles({
      name: "pilot.zip",
      mimeType: "application/zip",
      buffer: zip,
    });
  await page.getByText("نصب قالب", { exact: true }).click();
  const row = page
    .locator("#themes .theme-version")
    .filter({ hasText: "انار آزمایشی" });
  await row.getByText("فعال‌سازی", { exact: true }).click();
  await row.getByText("فعال", { exact: true }).waitFor();
  const active = await state();
  assert.notEqual(active.active, before.active);
  await check(owner, themes + "/rollback", 409, { revision: before.revision });
  await stop();
  function snapshot() {
    const d = new DatabaseSync(dir + "/shop.db", { readOnly: true });
    try {
      const hash = createHash("sha256");
      for (const table of ["media_files", "theme_state", "theme_packages"])
        hash.update(JSON.stringify(d.prepare("SELECT * FROM " + table).all()));
      return hash.digest("hex");
    } finally {
      d.close();
    }
  }
  const saved = snapshot();
  for (const disabled of ["theme", "media", ""]) {
    await start(disabled);
    await routes(disabled !== "media", !disabled);
    assert.equal(snapshot(), saved);
    if (disabled) {
      await check(owner, themes + "/rollback", 404, {
        revision: active.revision,
      });
      if (disabled === "media") {
        await upload(writer, [403, 404]);
        await check(owner, "/media/library/" + file.id, 404);
        await check(reader, media, [403, 404]);
      }
    }
  }
  await permissions();
  assert.deepEqual(await state(), active);
  await page.goto("/admin#themes");
  await row.getByText("فعال", { exact: true }).waitFor();
  for (const width of [1440, 1100]) {
    await page.setViewportSize({ width, height: 900 });
    for (const dark of [false, true]) {
      if ((await page.locator("body.dark").count()) !== +dark)
        await page.locator("body>header button[aria-pressed]").first().click();
      await page.waitForFunction(
        (value) => document.body.classList.contains("dark") === value,
        dark,
      );
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({
        path: dir + "/" + width + "-" + dark + ".png",
        animations: "disabled",
      });
    }
  }
  await page.getByText("بازگشت به این نسخه", { exact: true }).click();
  await row.getByText("فعال", { exact: true }).waitFor({ state: "detached" });
  assert.equal((await state()).active, before.active);
  await start("");
  assert.equal((await state()).active, before.active);
  await check(writer, media + "/" + file.id);
  await upload(writer, 201);
  console.log("PASS E1");
}
main()
  .finally(async () => {
    await dispose(server, browser);
  })
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  });
