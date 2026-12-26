// Run from the repository root with a freshly built bin/qa63. No existing shop is used.
const { chromium } = require("playwright-core");
const { spawn } = require("node:child_process");
const fs = require("node:fs"),
  assert = require("node:assert/strict");
const net = require("node:net");
async function run() {
  const socket = net.createServer();
  await new Promise((resolve) => socket.listen(0, "127.0.0.1", resolve));
  const address = "127.0.0.1:" + socket.address().port;
  await new Promise((resolve) => socket.close(resolve));
  const dir = fs.mkdtempSync("bin/catalog-test-");
  const app = spawn("./bin/qa63", ["-data", dir, "-addr", address], {
    env: { PATH: process.env.PATH, HOME: process.env.HOME },
    stdio: "inherit",
  });
  let browser;
  try {
    browser = await chromium.launch({
      executablePath: process.env.CARVANAK_TEST_CHROME,
    });
    const p = await browser.newPage({
      baseURL: "http://" + address,
      viewport: { width: 1280, height: 910 },
    });
    p.setDefaultTimeout(4500);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    const l = (s) => p.locator(s);
    const click = (name) =>
      p.getByRole("button", { name, exact: true }).click();
    for (let i = 0; i < 100; i++) {
      if ((await fetch("http://" + address + "/healthz").catch(() => null))?.ok)
        break;
      await new Promise((r) => setTimeout(r, 50));
    }
    await p.goto("/setup");
    await l("[name=Name]").fill("کاروانک");
    await l("[name=Code]").fill(
      fs.readFileSync(dir + "/setup.key", "utf8").trim(),
    );
    await l("[name=Email]").fill("shop@example.org");
    await l("[name=Password]").fill("local-demo-1234567");
    await click("ساخت فروشگاه");
    await p.waitForURL("**/admin");
    const req = p.request;
    const save = async (path, data, method = "POST") => {
      const res = await req.fetch("/api/v1/" + path, {
        method,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": Buffer.isBuffer(data)
            ? "application/octet-stream"
            : "application/json",
        },
        data,
      });
      assert(
        res.ok(),
        path + " " + res.status() + " " + (await res.text()).slice(0, 100),
      );
      return (await res.text()) ? res.json() : null;
    };
    const upload = async (name) =>
      (
        await save(
          "media?public=true&name=" + name + ".webp",
          fs.readFileSync("web/preview/assets/" + name + ".webp"),
        )
      ).id;
    await p.goto("/admin#locations");
    for (const name of ["ایران", "فارس", "شیراز"]) {
      const index=["ایران","فارس","شیراز"].indexOf(name)
      const key=["locations","provinces","cities"][index]
      await l('.workbar [href="#'+key+'"]').click()
      const panel=l("#"+key)
      await panel.getByRole("button",{name:"افزودن",exact:true}).click()
      await panel.locator("dialog input[name=name]").fill(name)
      if(index){
        await panel.locator("dialog [role=combobox]").click()
        await panel.getByRole("option").filter({hasText:index===1?"ایران":"فارس"}).first().click()
      }
      await click("ثبت موقعیت")
      const entry=panel.locator(".dt").getByText(name,{exact:false}).first()
      await entry.waitFor()

    }
    await l("#cities .place-actions button").first().click()
    await l("#cities dialog input[name=name]").fill("شیراز نو")
    await click("ثبت موقعیت")
    await l("#cities .dt").getByText("شیراز نو",{exact:true}).first().waitFor()
    await l("#cities .place-actions button").first().click()
    await l("#cities dialog input[name=name]").fill("شیراز")
    await click("ثبت موقعیت")
    await l("#cities .dt").getByText("شیراز",{exact:true}).first().waitFor()
    const items = [
      ["چادر دو نفره آلپاین مدل آروان", "چادر و سرپناه", 4890000],
      ["کوله‌پشتی ۴۵ لیتری زاگرس", "کوله‌پشتی", 3280000],
      ["کفش کوه‌پیمایی مدل دماوند", "کفش کوهنوردی", 3960000],
      ["فلاسک استیل یک لیتری ارس", "ظروف سفر", 1190000],
      ["فانوس شارژی مدل هیرکان", "روشنایی", 1530000],
    ];
    for (const [i, [name, cat, price]] of items.entries()) {
      await save("products", {
        Name: name,
        Items: [{ Price: price * 10, Stock: 5, Color: "نارنجی" }],
      });
      await save("catalog/terms", { kind: "category", name: cat });
      const row = (
        await (await req.get("/api/v1/catalog/variants")).json()
      ).rows.find((x) => x.item.title.includes(name));
      assert(row, name);
      const v = row.item;
      await save(
        "catalog/variants/" + v.id,
        {
          Media: ["/media/library/" + (await upload(i))],
          Revision: row.revision,
          Code: v.code,
          IsActive: true,
          IsSellable: true,
          Price: price * 10,
          Stock: 5,
          TaxRate: 0,
          DutyRate: 0,
          PrimaryUnitId: v.primaryUnit?.id || null,
        },
        "PUT",
      );
    }
    await save("content", {
      kind: "banner",
      image: await upload("camp"),
      title: "خانه‌ات را به دل کوه ببر",
      summary: "برای شب‌های پرستاره، از چادر تا کیسه‌خواب",
      published: true,
      link: "/collections/سفر",
    });
    const collection = await save("content", {
      kind: "collection",
      title: "سفر",
      published: true,
      maxPrice: 20000000,
    });
    const layout = await (await req.get("/api/v1/themes/home")).json();
    layout.sections = layout.sections.filter((x) => x.kind !== "collection");
    layout.sections.push({
      kind: "showcase",
      target: collection.id,
      limit: 5,
      heading: "منتخب زیر دو میلیون تومان",
    });
    await save("themes/home", layout, "PUT");
    assert.equal(
      (
        await req.put("/api/v1/themes/home", {
          headers: { "X-Carvanak": "1" },
          data: layout,
        })
      ).status(),
      409,
    );
    await p.goto("/");
    assert.equal(await l(".showcase article").count(), 2);
    const inspect = async (name) => {
      for (const width of [1440, 390]) {
        await p.setViewportSize({ width, height: 950 });
        await p.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(
            [...document.images].map((x) => {
              x.loading = "eager";
              return x.decode();
            }),
          );
        });
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
        await p.evaluate(
          () =>
            new Promise((r) =>
              requestAnimationFrame(() => requestAnimationFrame(() => r())),
            ),
        );
        if (process.env.LAB_SHOTS)
          await p.screenshot({
            path: "bin/shop-" + name + width + ".png",
            fullPage: true,
          });
      }
    };
    await inspect("home");
    const offline = await browser.newPage({ javaScriptEnabled: false });
    await offline.goto("http://" + address + "/");
    assert.equal(await offline.locator(".products .tiles article").count(), 5);
    await offline.locator(".tiles article h2 a").first().click();
    assert.equal(await offline.locator(".product-view h1").count(), 1);
    await offline.close();
    assert.equal(await l(".products .tiles article").count(), 5);
    assert.equal(await l("script[src*=admin]").count(), 0);
    await l("article h2 a").filter({ hasText: "چادر" }).click();
    await inspect("product");
    const schema = JSON.parse(
      await l('script[type="application/ld+json"]').first().textContent(),
    );
    assert.equal(
      JSON.parse(
        await l('script[type="application/ld+json"]').last().textContent(),
      )["@type"],
      "BreadcrumbList",
    );
    assert.equal(schema.offers.priceCurrency, "IRR");
    assert.equal(schema.offers.price, "48900000");
    assert.equal(
      schema.url,
      await l("link[rel=canonical]").getAttribute("href"),
    );
    assert((await (await req.get("/sitemap.xml")).text()).includes(schema.url));
    await click("افزودن به سبد خرید");
    await l("#guest div a").waitFor();
    await p.reload();
    await l("[data-open]").click();
    await l("#guest div a").waitFor();
    await click("حذف");
    await l("#guest div a").waitFor({ state: "detached" });
    assert(await l("#guest .continue").isHidden());
    await l("#guest .dismiss").click();
    await p.route("**/checkout/api/session",route=>route.abort());
    await l("[data-open]").click();
    await l(".basket-error").waitFor();
    assert(await l("#guest").isHidden());
    await p.unroute("**/checkout/api/session");
    await l("[data-open]").click();
    await l("#guest").waitFor();
    assert.deepEqual(errors, []);
    const times = [];
    for (let i = 0; i < 30; i++) {
      const start = performance.now();
      const res = await req.get("/");
      assert(res.ok());
      await res.body();
      times.push(performance.now() - start);
    }
    console.log(
      "PASS home/product, schema, sitemap, mobile, guest storage. Loopback median ms",
      times.sort((a, b) => a - b)[15],
      "HTML bytes",
      (await (await req.get("/")).body()).length,
    );
  } finally {
    await browser?.close();
    app.kill("SIGTERM");
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
