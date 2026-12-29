// Run from the repository root. Compile the fixture only inside an isolated copy.
const fs = require("node:fs"),
  path = require("node:path"),
  net = require("node:net");
const { spawn, execFileSync } = require("node:child_process"),
  { once } = require("node:events");
const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict");
async function run() {
  const { dir, dispose } = require("./test-shop.cjs")();
  const work = path.resolve(dir, "source");
  const fixture = "internal/web/testdata/manifest/";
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
    for (const name of [
      "cmd",
      "internal",
      "go.mod",
      "go.sum",
      "web/preview",
      "web/admin",
      "docs/modules",
    ]) {
      fs.cpSync(name, path.join(work, name), {
        recursive: true,
        filter: (f) => path.basename(f) !== "node_modules",
      });
    }
    fs.symlinkSync(
      path.resolve("web/admin/node_modules"),
      work + "/web/admin/node_modules",
      "dir",
    );
    fs.mkdirSync(work + "/web/admin/modules/probe/pages/", { recursive: true });
    for (const [src, dest] of Object.entries({
      "probe.vue": "web/admin/modules/probe/pages/probe.vue",
      "probe.md": "docs/modules/probe.md",
      "probe.go.txt": "cmd/carvanak/probe.go",
      "modules/probe.json": "internal/web/modules/probe.json",
      "probe.openapi.json": "internal/web/probe.openapi.json",
    }))
      fs.copyFileSync(fixture + src, work + "/" + dest);
    const { checkManifests } = await import("./manifest.mjs");
    const validate = () => checkManifests(work + "/");
    validate();
    for (const [file, before, after] of [
      ["docs/modules/probe.md", 'id="report"', 'id="missing"'],
      [
        "internal/web/probe.openapi.json",
        "#/components/schemas/Report",
        "#/components/schemas/Unknown",
      ],
    ]) {
      const original = fs.readFileSync(work + "/" + file, "utf8");
      fs.writeFileSync(work + "/" + file, original.replace(before, after));
      assert.throws(validate);
      fs.writeFileSync(work + "/" + file, original);
    }
    execFileSync(
      "node_modules/.bin/vite",
      ["build", "--config", "frame.config.js"],
      { cwd: work + "/web/admin" },
    );
    execFileSync("go", ["build", "-o", work + "/server", "./cmd/carvanak"], {
      cwd: work,
    });
    const socket = net.createServer().listen(0, "127.0.0.1");
    await once(socket, "listening");
    const addr = "127.0.0.1:" + socket.address().port;
    socket.close();
    await once(socket, "close");
    async function start(modules) {
      app = spawn(
        work + "/server",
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
    await start("probe");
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
    const api = "/admin/api/modules/probe/report";
    for (const mode of ["light", "dark"]) {
      await p.evaluate((m) => localStorage.setItem("admin-theme", m), mode);
      await p.goto("/admin");
      await p.locator('aside a[href="#probe"]').click();
      await p.locator("[data-probe]").waitFor();
      assert.equal(
        await p.locator("body.dark").count(),
        Number(mode === "dark"),
      );
      assert.equal(await p.locator('aside [aria-current="page"]').getAttribute('href'),'#probe')
      await p.waitForTimeout(300)
      await p.screenshot({ path: dir + "/panel-" + mode + ".png" });
      await p.getByText("مستندات توسعه", { exact: true }).click();
      await p.frameLocator("iframe")
        .locator("body")
        .getByText("Get report", { exact: true })
        .first()
        .waitFor({ state: "attached" });
      await p.frameLocator('iframe').getByText(api,{exact:true}).filter({visible:true}).first().click()
      await p.waitForTimeout(500)
      await p.screenshot({ path: dir + "/scalar-" + mode + ".png" });
    }
    assert.equal(
      (
        await p.request.post(api, {
          headers: { "X-Carvanak": "1" },
          data: { count: 17 },
        })
      ).status(),
      204,
    );
    await stop();
    await start("identity");
    await p.goto("/admin#probe");
    await p.reload();
    await p.locator("main h1").waitFor();
    assert.equal(
      await p.locator('[data-probe],aside a[href="#probe"]').count(),
      0,
    );
    for (const url of [
      api,
      "/admin/docs/probe",
      "/admin/docs/probe/openapi.json",
    ])
      assert.equal((await p.request.get(url)).status(), 404);
    await stop();
    await start("probe");
    await p.reload();
    await p.locator("[data-probe]").waitFor();
    assert.deepEqual(await (await p.request.get(api)).json(), { count: 17 });
    console.log("Registration lifecycle passed", path.basename(dir));
  } finally {
    await dispose(app, browser);
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
