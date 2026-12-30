const { chromium } = require("playwright-core");
const fs = require("node:fs"),
  net = require("node:net"),
  assert = require("node:assert/strict");
const { once } = require("node:events");
const { spawn } = require("node:child_process");
async function checkLoginEmail(form) {
  const email = form.locator("input[name=email]");
  assert.equal(await email.evaluate(el => getComputedStyle(el).textAlign), "center");
  assert.equal(await email.getAttribute("dir"), "ltr");
}
async function checkWidth(form) {
  const alignments = await form.locator("input:visible").evaluateAll(inputs =>
    inputs.map(input => getComputedStyle(input).textAlign),
  );
  assert.deepEqual(alignments, Array(6).fill("center"));
  const email = await form.locator("input[name=email]").boundingBox();
  const submit = await form.locator("button[type=submit]").boundingBox();
  assert.ok(Math.abs(email.x - submit.x) <= 1 && Math.abs(email.width - submit.width) <= 1);
}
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
    ["-addr", address, "-panel", "v1", "-modules", process.argv[3] || "identity", "-data", dir],
    { env: { PATH: process.env.PATH, HOME: process.env.HOME } },
  );
  let browser;
  try {
    browser = await chromium.launch({
      executablePath: process.env.CARVANAK_TEST_CHROME,
    });
    const p = await browser.newPage({ baseURL: "http://" + address });
    p.setDefaultTimeout(4500);
    p.on("pageerror", (e) => console.log(e.message));
    for (let i = 0; i < 100; i++) {
      if ((await fetch("http://" + address + "/healthz").catch(() => null))?.ok)
        break;
      if (app.exitCode !== null) throw Error("Server failed to start");
      await new Promise((resolve) => setTimeout(resolve, 80));
    }
    await p.goto("/setup");
    await p.locator("[name=Name]").waitFor();
    const shot = async (n) => {
      await p.evaluate(() => document.fonts.ready);
      await p.screenshot({
        path: dir + "/" + n + ".png",
        fullPage: true,
        animations: "disabled",
      });
    };
    const toggle = p.locator(".setup-bar button");
    for (const width of [1440, 1100]) {
      await p.setViewportSize({ width, height: 900 });
      for (const mode of ["light", "dark"]) {
        if (
          (await toggle.getAttribute("aria-pressed")) !==
          String(mode === "dark")
        )
          await toggle.click();
        await p.mouse.move(0, 0);
        await shot(mode + width);
        const pass = p.locator("[name=Password]");
        const eye = p.locator(".password-eye").first();
        for (const field of [pass, p.locator("[name=Code]")])
          assert.equal(
            await field.evaluate((el) => getComputedStyle(el).textAlign),
            "center",
          );
        const box = await pass.boundingBox();
        const icon = await eye.locator("svg").boundingBox();
        assert.ok(
          Math.abs(icon.y + icon.height / 2 - box.y - box.height / 2) <= 1,
        );
        assert.ok(Math.abs(icon.x + icon.width / 2 - box.x - 18) <= 1);
        await pass.fill("test-only");
        await p.locator("[name=Code]").fill("123456");
        await shot("filled-" + mode + width);
        await p.locator("[name=Code]").fill("");
        for (const type of ["text", "password"]) {
          await eye.click();
          assert.equal(await pass.getAttribute("type"), type);
          assert.equal(
            await eye.locator("use").getAttribute("href"),
            "/assets/navigation.svg#" + (type === "text" ? "eye" : "eye-off"),
          );
          assert.equal(await pass.inputValue(), "test-only");
          assert.equal(
            await p.locator("[name=Code]").getAttribute("type"),
            "password",
          );
        }
        await pass.fill("");
        assert.ok(
          await p.locator(".ck-field:has([name=Code]) small").evaluate((el) => {
            const svg = el.querySelector("svg");
            const color = getComputedStyle(el).color;
            const ref = document.createElement("span");
            ref.style.color = "var(--info-text)";
            el.append(ref);
            const expected = getComputedStyle(ref).color;
            ref.remove();
            return (
              color === expected &&
              getComputedStyle(svg).stroke === expected &&
              svg.getBBox().width > 0
            );
          }),
        );
        const code = await p.locator("[name=Code]").boundingBox();
        const hint = await p
          .locator(".ck-field:has([name=Code]) small")
          .boundingBox();
        assert.ok(Math.abs(hint.y - code.y - code.height - 4) <= 1);

        const bounds = await p
          .locator(
            "section:first-of-type .setup-grid .ck-field input, section:first-of-type .lab-anchor, .setup-product",
          )
          .evaluateAll((els) => els.map((el) => el.getBoundingClientRect()));
        assert.equal(bounds.length, 4);
        for (const [a, b] of [
          [0, 1],
          [2, 3],
        ]) {
          assert.ok(Math.abs(bounds[a].top - bounds[b].top) <= 1);
          assert.equal(bounds[a].height, 36);
          assert.equal(bounds[b].height, 36);
        }
        assert.ok(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
      }
    }
    const combo = p.locator(".lab-anchor input");
    await combo.first().click();
    await p.getByRole("option", { name: "English" }).click();
    assert.equal(await p.locator("html").getAttribute("dir"), "ltr");
    await combo.first().click();
    await p.getByRole("option", { name: "فارسی" }).click();
    await combo.last().click();
    await p.getByRole("option", { name: "ریال" }).click();
    const fill = (key, value) => p.locator("[name=" + key + "]").fill(value);
    const submit = () => p.locator("button[type=submit]").click();
    await fill("Name", "پایلوت آزمایشی");
    await fill("Email", "owner@example.org");
    await fill("Password", "short");
    await fill("Code", "bad");
    await submit();
    await p.locator(".ck-error:visible").first().waitFor();
    const ownerPass = require("node:crypto").randomUUID();
    await fill("Password", ownerPass);
    await submit();
    await p.locator("[role=alert]").waitFor();
    await shot("error");
    await fill("Code", fs.readFileSync(dir + "/setup.key", "utf8").trim());
    await submit();
    await p.waitForURL("**/admin");
    await p.locator("#lab main h1").waitFor();
    assert.equal(await p.locator("main > *").count(), 2);
    assert.equal(await p.locator("aside a").count(), 1);
    assert.equal(
      await p
        .locator('[src*="admin.js"],[href*="operations.css"],#app,.workbar')
        .count(),
      0,
    );
    const lab = await browser.newPage();
    await lab.goto(
      require("node:url").pathToFileURL(
        require("node:path").resolve("web/preview/controls.html"),
      ).href,
    );
    await lab.locator("#lab main h1").waitFor();
    const geometry = (page) =>
      page.evaluate(() =>
        [
          "header > .between",
          ".layout",
          "aside",
          "main",
          ".heading h1",
          ".icon",
        ].map((selector) => {
          const el = document.querySelector(selector);
          const { x, width } = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          return [
            ...(selector === ".heading h1" ? [x + width] : [x, width]),
            style.fontSize,
            style.backgroundColor,
            style.color,
          ];
        }),
      );
    for (const width of [1440, 1100]) {
      await lab.setViewportSize({ width, height: 900 });
      await p.setViewportSize({ width, height: 900 });
      const theme = p.locator("header [aria-pressed]");
      for (const mode of ["light", "dark"]) {
        if (
          (await theme.getAttribute("aria-pressed")) !== String(mode === "dark")
        )
          await theme.click();
        const labTheme = lab.locator("header [aria-pressed]");
        if (
          (await labTheme.getAttribute("aria-pressed")) !==
          String(mode === "dark")
        )
          await labTheme.click();
        for (const page of [lab, p]) {
          await page.mouse.move(400, 600);
          await page.evaluate(async () => {
            await document.fonts.ready;
            await Promise.allSettled(
              document.getAnimations().map((a) => a.finished),
            );
          });
        }
        await shot("frame-" + mode + width);
        const logout = p.locator("header .sign-out");
        for (const hover of [false, true]) {
          if (hover) await logout.hover();
          await logout.evaluate(async (el) => {
            await Promise.allSettled(el.getAnimations().map((a) => a.finished));
          });
          assert.ok(
            await logout.evaluate(
              (el, token) => {
                const style = getComputedStyle(el);
                const ref = document.createElement("span");
                ref.style.color = "var(" + token + ")";
                el.append(ref);
                const expected = getComputedStyle(ref).color;
                ref.remove();
                return (
                  style.color === expected &&
                  getComputedStyle(el.querySelector("svg")).stroke ===
                    expected &&
                  style.borderWidth === "0px" &&
                  style.outlineStyle === "none" &&
                  style.backgroundColor === "rgba(0, 0, 0, 0)" &&
                  style.boxShadow === "none"
                );
              },
              hover ? "--danger-text" : "--muted",
            ),
          );
        }
        await shot("logout-" + mode + width);
        await p.mouse.move(400, 600);
        assert.deepEqual(await geometry(p), await geometry(lab));
        assert.equal((await p.locator("aside").boundingBox()).width, 224);
        await p.locator("aside button").click();
        await p.locator(".layout.rail").waitFor();
        await p.waitForFunction(
          (w) =>
            document.querySelector("aside").getBoundingClientRect().width === w,
          58,
        );
        assert.equal((await p.locator("aside").boundingBox()).width, 58);
        await p.locator("aside button").click();
        await p.waitForFunction(
          (w) =>
            document.querySelector("aside").getBoundingClientRect().width === w,
          224,
        );
      }
    }
    for (const hash of ["field", "login", "signup"]) {
      await lab.evaluate((id) => (location.hash = id), hash);
      const sample = lab.locator(
        hash === "field" ? ".field-gallery" : ".auth-preview",
      );
      await lab
        .locator("main .heading")
        .getByText(
          hash === "field"
            ? /ورودی/
            : hash === "login"
              ? /ورود/
              : /ایجاد حساب کاربری/,
        )
        .first()
        .waitFor({ timeout: 3000 });
      const field = sample.locator("input[name=password]");
      const eye = sample.locator(".password-eye").first();
      await field.fill("Sample-123456");
      for (const mode of ["light", "dark"]) {
        const toggle = lab.locator("header [aria-pressed]");
        if (
          (await toggle.getAttribute("aria-pressed")) !==
          String(mode === "dark")
        )
          await toggle.click();
        await eye.click();
        assert.equal(await field.getAttribute("type"), "text");
        assert.equal(
          await field.evaluate((e) => getComputedStyle(e).textAlign),
          "center",
        );
        if (hash === "field") {
          const url = await sample.locator("input[name=url]").boundingBox();
          const pass = await field.boundingBox();
          assert.ok(Math.abs(url.y - pass.y) <= 1);
          assert.ok(Math.abs(url.height - pass.height) <= 1);
        }
        if (hash === "login") await checkLoginEmail(sample);
        if (hash === "signup") await checkWidth(sample);
        await sample.screenshot({
          path: dir + "/lab-" + hash + "-" + mode + ".png",
          animations: "disabled",
        });
        await eye.click();
        assert.equal(await field.getAttribute("type"), "password");
      }
    }
    await lab.evaluate(() => (location.hash = "otp"));
    await lab.locator(".pin-row input").first().click();
    await lab.keyboard.type("123456");
    await lab.locator(".auth-preview button[type=submit]").click();
    await lab.getByText(/نمونه با موفقیت/).waitFor();
    assert.equal(await p.locator("body").getAttribute("data-unit"), "IRR");
    assert.equal(fs.existsSync(dir + "/setup.key"), false);
    await p.goto("/setup");
    assert.equal(new URL(p.url()).pathname, "/admin");
    await p.locator("header .guide").click();
    await p.locator("body[data-mode=login]").waitFor();
    p.setDefaultTimeout(4500);
    const review = async (id) => {
      await p.locator(".access h2").waitFor();
      for (const width of [1100, 1440]) {
        await p.setViewportSize({ width, height: 900 });
        for (const mode of ["light", "dark"]) {
          const toggle = p.locator(".access .icon");
          if (
            (await toggle.getAttribute("aria-pressed")) !==
            String(mode === "dark")
          )
            await toggle.click();
          await p.mouse.move(10, 700);
          await p.evaluate(() =>
            Promise.allSettled(document.getAnimations().map((a) => a.finished)),
          );
          assert.ok(
            await p.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
          );
          if (["login", "signup"].includes(id)) {
            const input = p.locator("input[name=password]");
            const eye = p.locator(".password-eye").first();
            assert.equal(
              await p.locator("[role=checkbox]").count(),
              0,
            );
            await input.fill("Sample-123456");
            const box = await input.boundingBox();
            const icon = await eye.locator("svg").boundingBox();
            assert.ok(
              Math.abs(icon.x + icon.width / 2 - box.x - 18) <= 1,
              JSON.stringify({ icon, box, button: await eye.boundingBox() }),
            );
            assert.ok(
              Math.abs(icon.y + icon.height / 2 - box.y - box.height / 2) <= 1,
            );
            for (const type of ["text", "password"]) {
              await eye.click();
              assert.equal(await input.getAttribute("type"), type);
              assert.equal(await input.inputValue(), "Sample-123456");
              assert.equal(
                await input.evaluate((el) => getComputedStyle(el).textAlign),
                "center",
              );
              assert.equal(
                await eye.locator("use").getAttribute("href"),
                "/assets/navigation.svg#" +
                  (type === "text" ? "eye" : "eye-off"),
              );
              await p.waitForFunction(
                () =>
                  document.querySelector(".password-eye svg").getBBox().width >
                  0,
              );
              await eye.evaluate(async (el) =>
                Promise.allSettled(el.getAnimations().map((a) => a.finished)),
              );
              if (type === "text") await shot(id + "-shown-" + mode + width);
            }
            await input.fill("");
            await p.mouse.move(10, 700);
          }
          if (id === "login") await checkLoginEmail(p.locator(".auth-preview"));
          if (id === "signup") await checkWidth(p.locator(".auth-preview"));
          await shot(id + "-" + mode + width);
        }
      }
    };
    await review("login");
    assert.equal(await p.locator("input[name=phone]").count(), 0);
    assert.equal(
      await p
        .locator("input[name=email]")
        .evaluate((el) => getComputedStyle(el).borderRadius),
      "8px",
    );
    await fill("email", "invalid");
    await submit();
    await p.locator(".lab-toast:visible").waitFor();
    await p.locator(".lab-toast button").click();
    await fill("email", "owner@example.org");
    await fill("password", "wrong");
    await submit();
    await p.locator(".lab-toast").getByText("ایمیل یا رمز عبور درست نیست.").waitFor();
    assert.equal((await p.request.get("/admin/api/team")).status(), 401);
    for (const id of ["403", "404", "500", "503", "development"]) {
      const res = await p.goto("/admin/status/" + id);
      assert.equal(res.status(), id === "development" ? 503 : Number(id));
      await review(id);
      await p.locator(".status-art a").click();
      await p.locator(".auth-preview").waitFor();
    }
    assert.equal((await p.goto("/admin/missing")).status(), 404);
    await p.locator(".status-art").waitFor();
    await p.goto("/admin");
    await p.locator("a[href='/admin/signup']").click();

    for (const field of ["firstName", "lastName", "phone", "email", "password", "confirmPassword"]) {
      const input = p.locator("input[name=" + field + "]");
      assert.ok(await input.isVisible() && await input.isEnabled());
    }
    const denied = await p.request.post("/admin/api/team", {
      headers: { "X-Carvanak": "1" },
      data: { firstName: "مینا", lastName: "رضایی", phone: "۰۹۱۲۱۲۳۴۵۶۷", member: { email: "operator@example.org" }, password: "example-123456", confirmPassword: "example-123456" },
    });
    assert.ok([401, 403].includes(denied.status()), String(denied.status()));
    const signIn = async (email, pass) => {
      await fill("email", email);
      await fill("password", pass);
      await submit();
    };
    await review("signup");
    const staffPass = require("node:crypto").randomUUID();
    const account = {
      firstName: "مینا",
      lastName: "رضایی", phone: "۰۹۱۲۱۲۳۴۵۶۷",
      email: "operator@example.org",
      password: staffPass,
      confirmPassword: staffPass,
    };
    for (const invalid of [
      { firstName: "   " },
      { lastName: "۱۲۳" },
      { lastName: undefined },
      { phone: undefined },
      { phone: "02112345678" },
      { confirmPassword: undefined },
      { confirmPassword: staffPass + " " },
      { password: "کوتاه", confirmPassword: "کوتاه" },
      { email: "bad" },
      { active: true },
      { roleId: "owner" },
    ]) {
      const result = await p.request.post("/admin/signup", {
        headers: { "X-Carvanak": "1" },
        data: { ...account, ...invalid },
      });
      assert.equal(result.status(), 400);
    }
    await submit();
    await p.getByText("نام خانوادگی را وارد کنید.", { exact: true }).waitFor();
    await fill("firstName", "مینا");
    await fill("lastName", "رضایی");
    await fill("phone", "۰۹۱۲۱۲۳۴۵۶۷");
    await fill("confirmPassword", "different");
    await signIn("operator@example.org", staffPass);
    await p.locator(".auth-preview").getByText("تکرار رمز عبور با رمز عبور یکسان نیست.").waitFor();
    await shot("mismatch");
    await fill("confirmPassword", staffPass);
    await submit();
    await p.locator("output").waitFor();
    assert.equal(
      await p.locator("output").getAttribute("role"),
      "status",
      await p.locator("output").textContent(),
    );
    await fill("firstName", "مینا");
    await fill("lastName", "رضایی");
    await fill("phone", "۰۹۱۲۱۲۳۴۵۶۷");
    await fill("confirmPassword", staffPass);
    await signIn("operator@example.org", staffPass);
    await p.locator("output[role=status]").waitFor();
    await p.locator(".auth-preview a").click();
    await signIn("operator@example.org", staffPass);
    await p.locator(".lab-toast:visible").waitFor();
    await p.locator(".lab-toast button").click();
    await p.waitForTimeout(1100);
    await signIn("owner@example.org", ownerPass);
    await p.locator(".ck-path").waitFor();
    const directory = await (await p.request.get("/admin/api/team")).json();
    assert.equal(directory.members.length, 1);
    const member = directory.members[0];
    assert.equal(member.active, false);
    assert.equal(member.status, "pending");
    assert.deepEqual(directory.roles.find(r => r.id === member.roleId).scopes, []);
    const approval = await p.request.post("/admin/api/team", {
      headers: { "X-Carvanak": "1" },
      data: { member: { ...member, active: true } },
    });
    assert.equal(approval.status(), 204);
    const approved = await (await p.request.get("/admin/api/team")).json();
    assert.equal(approved.members[0].status, "active");
    await p.locator("header .guide").click();
    await signIn("operator@example.org", staffPass);
    await p.locator(".ck-path").waitFor();
    const card = await p.request.get("/admin/api/me");
    const profile = await card.json();
    assert.equal(profile.phone, "09121234567");
    assert.equal(profile.name, "مینا رضایی");
    assert.equal((await p.goto("/admin/signup")).status(), 200);
    await p.locator("input[name=firstName]").waitFor();
    assert.equal(
      (
        await p.request.post("/admin/api/team", {
          headers: { "X-Carvanak": "1" },
          data: {},
        })
      ).status(),
      401,
    );
    console.log("PASS setup, panel, access and statuses");
  } finally {
    await dispose(app, browser);
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
