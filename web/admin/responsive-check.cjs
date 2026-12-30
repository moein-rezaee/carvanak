const { chromium } = require("playwright-core");
const fs = require("node:fs"),
  net = require("node:net"),
  assert = require("node:assert/strict");
const { once } = require("node:events");
const { spawn } = require("node:child_process");
async function run() {
  const socket = net.createServer().listen(0, "127.0.0.1");
  await once(socket, "listening");
  const address = "127.0.0.1:" + socket.address().port;
  socket.close();
  await once(socket, "close");
  const { dir, dispose } = require("./test-shop.cjs")();
  console.log(dir);
  const app = spawn(
    process.argv[2],
    [
      "-addr",
      address,
      "-panel",
      "v1",
      "-modules",
      "users,notification",
      "-data",
      dir,
    ],
    { env: { PATH: process.env.PATH, HOME: process.env.HOME } },
  );
  let browser;
  try {
    browser = await chromium.launch({
      executablePath: process.env.CARVANAK_TEST_CHROME,
    });
    const errors = [];
    async function page() {
      const tab = await browser.newPage({
        baseURL: "http://" + address,
        hasTouch: true,
        isMobile: true,
        deviceScaleFactor: 1,
      });
      tab.setDefaultTimeout(4000);
      tab.on("pageerror", (e) => errors.push(e.message));
      return tab;
    }
    const p = await page(),
      guest = await page();
    for (let i = 0; i < 100; i++) {
      if ((await fetch("http://" + address + "/healthz").catch(() => null))?.ok)
        break;
      if (app.exitCode !== null) throw Error("Server failed to start");
      await new Promise((resolve) => setTimeout(resolve, 80));
    }
    const sizes = [
      [390, 844],
      [768, 1024],
      [320, 640],
      [1024, 768],
    ];
    async function matrix(tab, fn) {
      for (const [width, height] of sizes)
        for (const mode of ["light", "dark"]) {
          await tab.setViewportSize({ width, height });
          await tab.evaluate(
            (m) => localStorage.setItem("admin-theme", m),
            mode,
          );
          async function shot(id) {
            const name = width + "-" + mode + "-" + id;
            await tab.evaluate(() => document.fonts.ready);
            await tab.waitForTimeout(140);
            assert.equal(
              await tab.locator("body.dark").count(),
              Number(mode === "dark"),
              name,
            );
            const clipped = await tab
              .locator(
                "main, .dialog-body, .dt-records article, .auth-preview, .setup-grid, .page-path",
              )
              .evaluateAll((nodes) =>
                nodes
                  .filter((n) => n.scrollWidth > n.clientWidth + 1)
                  .map((n) => n.className),
              );
            if (clipped.length)
              errors.push(name + " clipped " + clipped.join(","));
            const overflow = await tab.evaluate(
              () => document.documentElement.scrollWidth - innerWidth,
            );
            if (overflow > 1) errors.push(name + " overflow " + overflow);
            await tab.screenshot({
              path: dir + "/" + name + ".png",
              fullPage: ![
                "pagination",
                "approve",
                "edit",
                "profile",
                "create",
                "settings",
                "filter",
              ].includes(id),
              animations: "disabled",
            });
          }
          await fn(shot);
        }
    }
    await p.goto("/setup");
    await matrix(p, async (shot) => {
      await p.reload();
      await p.locator("[name=Name]").waitFor();
      await shot("setup");
    });
    const password = require("node:crypto").randomUUID();
    for (const [k, v] of Object.entries({
      Name: "پایلوت آزمایشی",
      Email: "owner@example.org",
      Password: password,
      Code: fs.readFileSync(dir + "/setup.key", "utf8").trim(),
    }))
      await p.locator("[name=" + k + "]").fill(v);
    await p.locator("button[type=submit]").click();
    await p.waitForURL("**/admin");
    await guest.goto("/admin");
    assert.equal(
      (
        await p.request.post("/admin/api/team", {
          headers: { "X-Carvanak": "1" },
          data: { role: { name: "اپراتور", scopes: ["notification.read"] } },
        })
      ).status(),
      204,
    );
    for (let i = 10; i < 22; i++) {
      const res = await guest.request.post("/admin/signup", {
        headers: { "X-Carvanak": "1" },
        data: {
          firstName: "مینا",
          lastName: "رضایی",
          phone: "091212345" + i,
          email: "staff" + i + "@example.org",
          password,
          confirmPassword: password,
        },
      });
      assert.ok(res.ok(), String(res.status()));
    }
    await Promise.all([
      matrix(guest, async (shot) => {
        for (const path of [
          "login",
          "signup",
          "status/403",
          "status/404",
          "status/500",
          "status/503",
          "status/development",
        ]) {
          await guest.goto(path === "login" ? "/admin" : "/admin/" + path);
          await guest.locator("h2").first().waitFor();
          await shot(path.split("/").pop());
        }
      }),
      matrix(p, async (shot) => {
        await p.goto("/admin");
        await p.reload();
        await p.locator("main h1").waitFor();
        await shot("home");
        const menu = p.locator(".frame-toggle");
        if (await menu.isVisible()) {
          await menu.tap();
          await shot("navigation");
        }
        await p.locator('aside a[href="#users"]').tap();
        await p.locator(".dt").waitFor();
        await p.getByRole("button", { name: "ویرایش نمایهٔ مالک" }).waitFor();
        assert.equal(await menu.getAttribute("aria-expanded"), "false");
        // ResizeObserver resolves the layout after the first render.
        const view = p.viewportSize().width < 800 ? "cards" : "table";
        await p.locator(`.dt[data-view="${view}"]`).waitFor();
        await shot("users");
        const pager = p.locator(".dt-foot .lab-pages");
        await pager.scrollIntoViewIfNeeded();
        await shot("pagination");
        if (p.viewportSize().width <= 768) {
          const controls = await p
            .locator(
              ".dt-primary .dt-sort .lab-anchor, .dt-primary > .ck-button:visible",
            )
            .evaluateAll((nodes) =>
              nodes.map((node) => {
                const { top, height, left, right } =
                  node.getBoundingClientRect();
                return { top, height, left, right };
              }),
            );
          assert.equal(controls.length, 3);
          const [sort, filter, display] = controls;
          assert.ok(
            sort.left > filter.right && filter.left > display.right,
            JSON.stringify(controls),
          );
          for (const control of controls) {
            assert.ok(
              Math.abs(control.top - sort.top) < 1 &&
                control.height === sort.height,
              JSON.stringify(controls),
            );
          }
          const pages = await pager.boundingBox();
          const size = await p.locator(".dt-foot .page-size").boundingBox();
          const foot = await p.locator(".dt-foot").boundingBox();
          assert.ok(pages.y + pages.height <= size.y);
          assert.ok(
            Math.abs(pages.x + pages.width / 2 - foot.x - foot.width / 2) < 1,
          );
        }
        await pager.getByRole("button", { name: "بعدی", exact: true }).tap();
        await p
          .getByRole("button", { name: "ویرایش نمایهٔ مالک" })
          .waitFor({ state: "hidden" });
        await pager.getByRole("button", { name: "قبلی", exact: true }).tap();
        await p.getByRole("button", { name: "ویرایش نمایهٔ مالک" }).waitFor();

        for (const [id, button] of [
          ["create", p.locator(".dt-head button[data-tone=success]")],
          ["filter", p.locator(".grid-filter")],
          ["settings", p.getByRole("button", { name: "نمایش", exact: true })],
          ["edit", p.getByRole("button", { name: "ویرایش نمایهٔ مالک" })],
          [
            "approve",
            p.getByRole("button", { name: "تأیید عضویت", exact: true }).first(),
          ],
          [
            "profile",
            p.getByRole("button", { name: /مشاهدهٔ نمایه.*staff/ }).first(),
          ],
        ]) {
          await button.tap();
          await p.getByRole("dialog").waitFor();
          const dialog = p.getByRole("dialog");
          const bounds = await dialog.boundingBox();
          if (p.viewportSize().width <= 640) {
            assert.deepEqual(bounds, { x: 0, y: 0, ...p.viewportSize() }, id);
          }
          if (
            await dialog.evaluate((el) => el.classList.contains("lab-drawer"))
          ) {
            assert.ok(
              await dialog.evaluate(
                (el) =>
                  getComputedStyle(el.querySelector(".dialog-head"))
                    .backgroundColor !== getComputedStyle(el).backgroundColor,
              ),
            );
          }
          await shot(id);
          await p.locator(".dialog-head button").tap();
          await p.getByRole("dialog").waitFor({ state: "hidden" });
        }
        await p.getByRole("button", { name: "مستندات توسعه" }).tap();
        const docs = p.frameLocator("main iframe");
        await docs.locator("body").waitFor();
        await docs
          .getByText(/Authentication uses/)
          .first()
          .waitFor({ timeout: 12000 });
        await shot("docs");
        for (const [id, name] of [
          ["jwt", /Standalone · JWT Bearer/],
          ["service", /Service to service · OAuth 2.0/],
          ["identity", /Identity · Authentication/],
        ]) {
          const link = docs.getByRole("link", { name }).first();
          await link.tap();
          const proof = {
            jwt: /JWT Bearer [+]/i,
            service: /OAuth 2.0 Client Credentials [+]/i,
            identity: /Service authentication/,
          };
          await docs.getByText(proof[id]).first().waitFor({ timeout: 12000 });
          await shot(id);
          if (id !== "identity")
            await p
              .locator(".page-path")
              .getByRole("link", { name: "مستندات توسعه" })
              .tap();
        }
      }),
    ]);
    assert.deepEqual(errors, []);
    console.log("PASS responsive");
  } finally {
    await dispose(app, browser);
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
