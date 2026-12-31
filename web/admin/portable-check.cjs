const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const fs = require("node:fs"),
  path = require("node:path");
async function run() {
  const { build, preview } = await import("vite");
  const root = fs.mkdtempSync(path.resolve("bin/consumer-"));
  const modules = root + "/node_modules";
  fs.mkdirSync(modules + "/@carvanak", { recursive: true });
  fs.cpSync("bin/controls-package", modules + "/@carvanak/controls", {
    recursive: true,
  });
  for (const name of ["vue", "reka-ui", "@internationalized"])
    fs.symlinkSync(
      path.resolve(__dirname, "node_modules", name),
      modules + "/" + name,
    );
  fs.writeFileSync(
    root + "/index.html",
    '<button id="outside">host</button><div id="consumer"></div><script type="module" src="./main.js"></script>',
  );
  fs.writeFileSync(
    root + "/main.js",
    `
 import {createApp,h,ref} from "vue"
 import {ControlProvider,PartyControl,DataTable,Button,Pagination,ComboBox,Glyph} from "@carvanak/controls"
 createApp({setup(){
 return ()=>[false,true].map(dark=>h(ControlProvider,{dark},()=>[
 h(Button,{tone:"info",variant:"soft"},{default:()=>"راهنما",icon:()=>h(Glyph,{name:"info"})}),
 h(ComboBox,{options:["یک","دو"],label:"گزینه‌ها"}),
 h(Pagination,{total:8,modelValue:1}),
 h(PartyControl,{kind:"person",provider:{list:async()=>({total:1,items:[{id:"sample",kind:"person",officialName:"مرجع جایگزین"}]}),link:async()=>{}}}),
 h(DataTable,{sizes:dark?[5,10]:[10,25],columns:[{key:"name",label:"نام",width:160}],rows:Array.from({length:12},(_,i)=>({id:i+1,name:"رکورد "+(i+1)}))})
 ]))
 }}).mount("#consumer")
 `,
  );
  const config = {
    root,
    configFile: false,
    logLevel: "error",
    preview: { host: "127.0.0.1", port: 0 },
  };
  await build(config);
  const server = await preview(config);
  let browser;
  try {
    browser = await chromium.launch({
      executablePath: process.env.CARVANAK_TEST_CHROME,
    });
    const p = await browser.newPage();
    p.setDefaultTimeout(4000);
    p.on("pageerror", (err) => console.error(err));
    await p.goto(server.resolvedUrls.local[0]);
    await p.getByLabel("جست‌وجوی نام رسمی").first().click();
    await p.getByRole("option",{name:/مرجع جایگزین/}).first().waitFor();
    await p.keyboard.press("Escape");
    assert.notEqual(
      await p.locator("#outside").evaluate((e) => getComputedStyle(e).display),
      "inline-flex",
    );
    const roots = p.locator(".ck-root");
    assert.equal(await roots.count(), 2);
    const colors = [];
    for (const root of await roots.all()) {
      const btn = root.locator(".ck-button").first();
      const edge = () =>
        btn.evaluate((e) => {
          const s = getComputedStyle(e);
          return [
            s.borderWidth,
            s.borderColor,
            s.boxShadow,
            e.offsetHeight,
            e.offsetWidth,
          ];
        });
      const before = await edge();
      await btn.hover();
      await p.waitForTimeout(240);
      assert.deepEqual(await edge(), before);
      await btn.focus();
      assert.equal(
        await btn.evaluate((e) => getComputedStyle(e).outlineStyle),
        "none",
      );
      assert.ok(await btn.locator("svg g > *").count());
      colors.push(
        await root.evaluate((e) => getComputedStyle(e).backgroundColor),
      );
      await root.locator(".lab-anchor button").first().click();
      await root.getByRole("option").first().click();
      assert.equal(
        await root.locator("input[role=combobox]").first().inputValue(),
        "یک",
      );
      assert.equal(
        await root
          .locator(".lab-pages button")
          .first()
          .evaluate((e) => e.offsetHeight),
        32,
      );
    }
    const tables=p.locator(".dt")
    assert.equal(await tables.nth(0).locator("tbody tr").count(),10)
    assert.equal(await tables.nth(1).locator("tbody tr").count(),5)
    await tables.first().getByLabel("بعدی",{exact:true}).click()
    assert.equal(await tables.first().locator("tbody tr").count(),2)
    assert.equal(await tables.nth(1).locator("tbody tr").count(),5)
    for (const root of await roots.all()){
      assert.equal(await root.locator("tbody td").first().evaluate(el=>getComputedStyle(el).color),await root.evaluate(el=>getComputedStyle(el).color))
    }
    assert.notEqual(...colors);
    await p.screenshot({ path: root + "/themes.png" });
    console.log("Portable controls passed", root);
  } finally {
    await browser?.close();
    server.httpServer.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
