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
    ["-addr", address, "-modules", "identity", "-data", dir],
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
        const pass = p.locator('[name=Password]');
        const eye = p.locator('.setup-eye');
        for (const field of [pass, p.locator('[name=Code]')])
          assert.equal(await field.evaluate(el => getComputedStyle(el).textAlign), 'center');
        const box = await pass.boundingBox();
        const icon = await eye.locator('svg').boundingBox();
        assert.ok(Math.abs(icon.y + icon.height / 2 - box.y - box.height / 2) <= 1);
        assert.ok(Math.abs(icon.x + icon.width / 2 - box.x - 18) <= 1);
        await pass.fill('test-only');
        await p.locator('[name=Code]').fill('123456');
        await shot('filled-' + mode + width);
        await p.locator('[name=Code]').fill('');
        for (const type of ['text', 'password']) {
          await eye.click();
          assert.equal(await pass.getAttribute('type'), type);
          assert.equal(await eye.locator('use').getAttribute('href'),
            '/assets/navigation.svg#' + (type === 'text' ? 'eye' : 'eye-off'));
          assert.equal(await pass.inputValue(), 'test-only');
          assert.equal(await p.locator('[name=Code]').getAttribute('type'), 'password');
        }
        await pass.fill('');
        assert.ok(await p.locator('.ck-field:has([name=Code]) small').evaluate(el => {
          const svg = el.querySelector('svg');
          const color = getComputedStyle(el).color;
          const ref = document.createElement('span');
          ref.style.color = 'var(--info-text)';
          el.append(ref);
          const expected = getComputedStyle(ref).color;
          ref.remove();
          return color === expected && getComputedStyle(svg).stroke === expected && svg.getBBox().width > 0;
        }));
        const code = await p.locator('[name=Code]').boundingBox();
        const hint = await p.locator('.ck-field:has([name=Code]) small').boundingBox();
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
    await fill("Password", require("node:crypto").randomUUID());
    await submit();
    await p.locator("[role=alert]").waitFor();
    await shot("error");
    await fill("Code", fs.readFileSync(dir + "/setup.key", "utf8").trim());
    await submit();
    await p.waitForURL("**/admin");
    await p.locator("#overview .dashboard-empty").waitFor();
    assert.equal(await p.locator("body").getAttribute("data-unit"), "IRR");
    assert.equal(fs.existsSync(dir + "/setup.key"), false);
    await p.goto("/setup");
    assert.equal(new URL(p.url()).pathname, "/admin");
    console.log("PASS setup");
  } finally {
    await dispose(app, browser);
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
