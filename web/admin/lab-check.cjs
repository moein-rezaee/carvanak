const { chromium } = require("playwright-core");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.CARVANAK_TEST_CHROME,
  });
  const out = fs.mkdtempSync("bin/reka-");
  console.log(out);
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", (error) => {
      console.log(error.message);
      errors.push(error.message);
    });
    page.setDefaultTimeout(2500);
    await page.goto(
      pathToFileURL(path.resolve(__dirname, "../preview/controls.html")).href,
    );
    const find = (selector) => page.locator(selector);
    const click = (selector) => find(selector).first().click();
    const checkRadioDot = async () => {
      const dot = find(
        ".lab-choice [role=radio][aria-checked=true] > span",
      ).first();
      await dot.waitFor();
      assert.equal(
        await dot.evaluate((el) => getComputedStyle(el).backgroundColor),
        "rgb(25, 25, 30)",
      );
      assert.equal(
        await find(
          ".lab-choice [role=radio][aria-checked=false] > span:visible",
        ).count(),
        0,
      );
    };
    await click(".catalog-top button");
    await find(".mini-nav button").first().hover();
    await find(".nav-hint").first().waitFor();
    await click(".catalog-top button");
    const headings = find("aside nav h3 button");
    assert.equal(await find("aside nav a:visible").count(), 0);
    await click("aside [role=switch]");
    for (const h of await headings.all()) await h.click();
    const ids = await find("aside nav a").evaluateAll((links) =>
      links.map((a) => a.hash.slice(1)),
    );
    const byGroup = await find("aside nav>div>div").evaluateAll((nodes) =>
      nodes.map((el) =>
        [...el.querySelectorAll("a")].map((a) => a.hash.slice(1)),
      ),
    );
    await click("aside [role=switch]");
    assert.equal(
      await find("aside nav h3 button[aria-expanded=true]").count(),
      1,
    );
    assert.equal(new Set(ids).size, 40);
    assert.deepEqual(byGroup.slice(-2), [
      ["login", "signup", "otp"],
      ["403", "404", "500", "503", "development"],
    ]);
    console.log(ids);
    assert.ok(ids.length === 40);
    for (const width of [1440, 1100]) {
      await page.setViewportSize({ width, height: 900 });
      for (const dark of [false, true]) {
        if (
          (await page.evaluate(() =>
            document.body.classList.contains("dark"),
          )) !== dark
        )
          await click("header button:visible:not(.frame-toggle)");
        for (const id of ids) {
          const heading = headings.nth(
            byGroup.findIndex((group) => group.includes(id)),
          );
          if ((await heading.getAttribute("aria-expanded")) !== "true")
            await heading.click();
          await click('aside a[href="#' + id + '"]');
          await find('aside a[href="#' + id + '"][aria-current]').waitFor();
          await page.evaluate(() => document.fonts.ready);
          await page.waitForTimeout(100);
          assert.ok(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
            id,
          );
          const snippet = await find(".snippet pre").evaluate(
            (el) => getComputedStyle(el).backgroundColor,
          );
          assert.equal(
            snippet,
            dark ? "rgb(25, 25, 30)" : "rgb(247, 247, 250)",
          );
          assert.equal(await find("select:visible").count(), 0, id);
          await page.screenshot({
            path: out + "/" + id + width + dark + ".png",
          });
          console.log(width, dark, id);
          const shot = (name) =>
            page.screenshot({ path: out + "/" + name + width + dark + ".png" });
          async function checkPopup(selector) {
            const anchor = find(selector + " .lab-anchor:visible").first();
            await anchor.locator("button").last().click();
            const popup = find(".lab-options").first();
            await popup.waitFor();
            await page.waitForTimeout(120);
            assert.ok(
              Math.abs(
                (await anchor.boundingBox()).width -
                  (await popup.boundingBox()).width,
              ) < 1,
              selector,
            );
            await shot(selector.slice(1));
            await page.keyboard.press("Escape");
          }
          async function aligned(selector, equalWidth = false) {
            const rects = await find(selector).evaluateAll((nodes) =>
              nodes.map((el) => el.getBoundingClientRect().toJSON()),
            );
            assert.ok(rects.length > 1, selector);
            for (const rect of rects) {
              if (equalWidth)
                assert.ok(Math.abs(rect.width - rects[0].width) <= 1, selector);
              for (const peer of rects)
                if (rect.top < peer.bottom && peer.top < rect.bottom)
                  assert.ok(
                    Math.abs(rect.top - peer.top) <= 1 &&
                      Math.abs(rect.bottom - peer.bottom) <= 1,
                    selector + JSON.stringify(rects),
                  );
            }
          }
          for (const control of await find(
            ".stage .ck-button:visible,.stage .ck-field input:visible,.stage textarea:visible,.sample-input:visible,.sample-input input:visible,.stage .lab-anchor:visible",
          ).all()) {
            assert.equal(
              await control.evaluate((el) => getComputedStyle(el).borderRadius),
              "8px",
              id,
            );
          }
          const suite = find(".suite");
          const hit = (name) =>
            suite.getByText(name, { exact: true }).first().click();
          switch (id) {
            case "path":
              assert.deepEqual(
                await find(".stage a").evaluateAll((nodes) =>
                  nodes.map((el) => el.getAttribute("href")),
                ),
                ["index.html", "product.html"],
              );
              break;
            case "badge":
              await click('.stage [aria-label="حذف برچسب سفر"]');
              await find(".stage").getByText("بازگردانی برچسب").click();
              break;
            case "loading":
              await find(".stage").getByText("پایان بارگذاری").click();
              await find(".stage").getByText("شروع دوباره").click();
              break;
            case "empty":
              await find(".stage").getByText("پاک کردن فیلتر").click();
              await find(".stage").getByText("اعمال دوبارهٔ فیلتر").click();
              break;
            case "chart":
              await hit("ستونی");
              await hit("تعداد سفارش");
              await click(".plot button");
              assert.equal(await find(".plot .bar").count(), 7);
              await shot("bars");
              break;
            case "stats":
              assert.equal(
                await suite.locator(".metrics svg g:not(:empty)").count(),
                4,
              );

              await click(".suite [role=switch]");
              await shot("plain");
              assert.ok(
                await find(".metrics article").evaluateAll((els) =>
                  els.every(
                    (e) =>
                      Math.abs(
                        e.querySelector("span").getBoundingClientRect().right -
                          e.querySelector("small").getBoundingClientRect()
                            .right,
                      ) < 1,
                  ),
                ),
              );
              await hit("بدون داده");
              assert.equal(await find(".metrics small").count(), 4);
              break;
            case "progress":
              for (let i = 0; i < 3; i++) await hit("افزایش");
              await find(".suite [aria-valuenow='100']").waitFor();
              break;
            case "location":
              await suite
                .getByLabel("نشانی نقشه نشان")
                .fill("https://neshan.org/maps#c35.712-51.382-11z-0p");
              await hit("انتخاب مرکز نقشه");
              await find(".geo-label bdi").getByText("35.712,51.382").waitFor();
              await page.evaluate(() => {
                Object.defineProperty(navigator, "geolocation", {
                  configurable: true,
                  value: {
                    getCurrentPosition: (cb) =>
                      cb({ coords: { latitude: 35.71, longitude: 51.41 } }),
                  },
                });
                window.CARVANAK_NESHAN_REVERSE = async () => ({
                  formatted_address: "نشانی آزمایشی",
                });
              });
              await hit("موقعیت من");
              await suite
                .locator(".geo-label")
                .getByText("نشانی آزمایشی")
                .waitFor();
              await shot("geo");
              await page.evaluate(() => delete window.CARVANAK_NESHAN_REVERSE);
              assert.equal(await suite.getByLabel("کلید وب نشان").count(), 1);
              await hit("نمایش نقشهٔ نشان");
              await suite.getByRole("alert").waitFor();

              await find(".pair input").first().fill("91");
              assert.ok(await suite.getByText("ثبت موقعیت").isDisabled());
              await find(".pair input").first().fill("35");
              await hit("ثبت موقعیت");
              await find(".suite output").waitFor();
              // Use the packaged Neshan SDK without sending test coordinates or credentials.
              const requests = [];
              const blockTiles = (route) => {
                requests.push(route);
              };
              await page.route(/^https?:/, blockTiles);
              await suite
                .getByLabel("کلید وب نشان")
                .fill("web.lab-offline-test");
              await hit("نمایش نقشهٔ نشان");
              await suite.locator(".neshan-point").waitFor();
              const marker = suite.locator(".neshan-point");

              const pos = await marker.boundingBox();
              const prior = await suite.locator(".geo-label bdi").innerText();
              await page.mouse.move(pos.x + 11, pos.y + 11);
              await page.mouse.down();
              await page.mouse.move(pos.x + 72, pos.y + 49, { steps: 10 });
              await page.mouse.up();
              await page.waitForFunction(
                (value) =>
                  document.querySelector(".geo-label bdi").innerText !== value,
                prior,
              );
              const before = await suite.locator(".geo-label bdi").innerText();
              await suite
                .locator("[data-map]")
                .click({ position: { x: 220, y: 135 } });
              assert.notEqual(
                await suite.locator(".geo-label bdi").innerText(),
                before,
              );
              await hit("ثبت موقعیت");
              assert.ok(
                (await suite.locator("output").innerText()).includes(
                  await suite.locator(".geo-label bdi").innerText(),
                ),
              );
              await Promise.all(
                requests.map((route) => route.abort().catch(() => {})),
              );
              await suite.getByRole("alert").waitFor();
              await hit("تغییر کلید");
              await page.unroute(/^https?:/, blockTiles);
              break;
            case "notifications":
              assert.equal(
                await suite.locator(".notif-icon svg g:not(:empty)").count(),
                4,
              );

              await click(".suite .line-item");
              await find(".lab-dialog").waitFor();
              await page.keyboard.press("Escape");
              assert.equal(await suite.getByText("خوانده شد").count(), 1);
              await find(".alert-entry").first().hover();
              await click(".dismiss-alert");
              assert.equal(await find(".alert-entry").count(), 3);
              for (let i = 0; i < 3; i++) await click(".dismiss-alert");
              await find(".suite .lab-result svg").waitFor();
              await shot("empty-alerts");
              break;
            case "comments":
              assert.ok(
                await find(".comment-entry")
                  .first()
                  .evaluate((el) => {
                    const avatar = el.firstElementChild.getBoundingClientRect(),
                      copy = el
                        .querySelector(".comment-copy")
                        .getBoundingClientRect();
                    return (
                      Math.abs(avatar.y - copy.y) < 1 &&
                      avatar.left > copy.right &&
                      copy.height >= avatar.height
                    );
                  }),
              );
              await hit("پاسخ");
              await hit("انصراف");
              assert.equal(await suite.getByLabel("پاسخ").count(), 0);
              await hit("پاسخ");
              await suite.getByLabel("پاسخ").fill("دو روز");
              assert.ok(
                await find(".comment-entry form").evaluate(
                  (form) =>
                    form.getBoundingClientRect().top -
                      form.previousElementSibling.getBoundingClientRect()
                        .bottom >=
                    12,
                ),
              );
              await shot("comment-form");
              await hit("ثبت پاسخ");
              await find(".answer").waitFor();
              break;
            case "manager":
              {
                const rects = await find(
                  ".library-body .media-tools:first-child > .ck-search,.library-body .lab-anchor,.library-body .media-tools:first-child .ck-button",
                ).evaluateAll((els) =>
                  els.map((e) => {
                    let { top, bottom } = e.getBoundingClientRect();
                    return [top, bottom];
                  }),
                );
                assert.equal(rects.length, 3);
                assert.ok(
                  await find(".library-body .media-tools:first-child").evaluate(
                    (bar) => {
                      const combo = bar
                        .querySelector(".lab-anchor")
                        .getBoundingClientRect();
                      const action = bar
                        .querySelector(".ck-square")
                        .getBoundingClientRect();
                      return (
                        Math.abs(
                          action.left - bar.getBoundingClientRect().left,
                        ) < 1 &&
                        Math.abs(combo.left - action.right - 10) < 1 &&
                        action.height === action.width
                      );
                    },
                  ),
                );
                for (const r of rects)
                  assert.ok(
                    r.every((v, i) => Math.abs(v - rects[0][i]) <= 1),
                    JSON.stringify(rects),
                  );
              }
              const searchMedia = find(".library-body .ck-search input");
              await find(".library-body .ck-search > svg").click();
              assert.ok(
                await searchMedia.evaluate(
                  (el) => document.activeElement === el,
                ),
              );
              await searchMedia.fill("چادر");
              await searchMedia.press("Enter");
              assert.equal(await find(".library-body .asset-tile").count(), 1);
              await click(".library-body .ck-search button");
              assert.equal(await find(".library-body .asset-tile").count(), 6);
              await click(".library-body .asset-tile");
              await shot("file-details");
              await page.getByRole("button", { name: "حذف فایل" }).click();
              await find("[role=alertdialog]")
                .getByText("حذف", { exact: true })
                .click();
              assert.equal(await find(".library-body .asset-tile").count(), 5);
              assert.equal(await suite.getByText(/بازگردانی/).count(), 0);
              await find(".library-body").evaluate((root) => {
                const observer = new MutationObserver(() => {
                  if (root.querySelector(".asset-tile[aria-busy=true]")) {
                    root.dataset.observedLoading = "yes";
                    observer.disconnect();
                  }
                });
                observer.observe(root, { childList: true, subtree: true });
              });
              const openAdd = () => click(".library-body .add-asset");
              const files = find(".media-import [type=file]");
              const closeAdd = () => click(".lab-dialog .dialog-head button");
              const completed = () =>
                find(".media-import article[data-state=done]")
                  .first()
                  .waitFor({ timeout: 7000 });
              await openAdd();
              await files.setInputFiles({
                name: "empty.txt",
                mimeType: "text/plain",
                buffer: Buffer.alloc(0),
              });
              await find(".media-import [role=alert]").waitFor();
              const imageFile = path.resolve(
                __dirname,
                "../preview/assets/1.webp",
              );
              await files.setInputFiles(imageFile);
              await page.waitForTimeout(210);
              await shot("add-dialog");
              assert.equal(
                await find(
                  ".lab-dialog .dialog-actions,.media-import article button,.media-import [role=switch]",
                ).count(),
                0,
              );
              await closeAdd();
              assert.equal(await find(".library-body .asset-tile").count(), 5);
              await openAdd();
              assert.equal(await find(".media-import article").count(), 0);
              await files.setInputFiles([
                imageFile,
                path.resolve(__dirname, "../preview/assets/2.webp"),
              ]);
              await completed();
              await find(".media-import article[data-state=done]")
                .nth(1)
                .waitFor();
              await closeAdd();
              assert.equal(await find(".library-body .asset-tile").count(), 7);
              await find(".library-body .asset-tile img")
                .first()
                .evaluate((img) => img.decode());
              await find(".library-body .asset-tile[aria-busy=true]").waitFor({
                state: "hidden",
              });
              assert.equal(
                await find(".library-body").getAttribute(
                  "data-observed-loading",
                ),
                "yes",
              );
              await click('.library-body [aria-label="ساخت پوشه"]');
              const folderDialog = find(".lab-dialog");
              const folderInput = folderDialog.getByLabel("نام پوشه");
              await folderInput.fill("اسناد");
              assert.ok(
                await folderDialog
                  .getByRole("button", { name: "ساخت پوشه" })
                  .isDisabled(),
              );
              await folderInput.fill("تازه");
              await shot("new-folder");
              await folderInput.press("Enter");
              await folderDialog.waitFor({ state: "hidden" });
              await openAdd();
              await files.setInputFiles({
                name: "notes.txt",
                mimeType: "text/plain",
                buffer: Buffer.from("notes"),
              });
              await completed();
              await closeAdd();
              await suite.getByText("notes.txt").waitFor();
              await click(".library [role=switch]");
              await hit("فهرست");
              await shot("files-list");
              await click(".library-body .asset-tile");
              await find(".lab-dialog").waitFor();
              assert.equal(await find(".lab-dialog .media-actions").count(), 0);
              await page.keyboard.press("Escape");
              break;
            case "ticket":
              const checkCounts = async (selector) => {
                const results = await find(selector).evaluateAll((items) =>
                  items.map((el) => {
                    const style = getComputedStyle(el),
                      rect = el.getBoundingClientRect();
                    const probe = document.createElement("span");
                    probe.style.backgroundColor = "var(--danger)";
                    el.append(probe);
                    const danger = getComputedStyle(probe).backgroundColor;
                    probe.remove();
                    return (
                      style.backgroundColor === danger &&
                      style.borderRadius === "50%" &&
                      rect.width === 20 &&
                      rect.height === 20 &&
                      style.placeItems === "center"
                    );
                  }),
                );
                assert.ok(results.length && results.every(Boolean));
              };
              const panelColor = () =>
                find(".inbox").evaluate((el) =>
                  [el, el.firstElementChild].map(
                    (node) => getComputedStyle(node).backgroundColor,
                  ),
                );
              const checkHover = async (selector, name) => {
                const row = find(selector + "[aria-pressed=false]").first();
                const active = find(selector + "[aria-pressed=true]").first();
                const color = (target) =>
                  target.evaluate((el) => getComputedStyle(el).backgroundColor);
                await find(".chat-heading").hover();
                await page.waitForTimeout(210);
                const rest = await color(row);
                await row.hover();
                await page.waitForTimeout(210);
                const hover = await color(row);
                assert.notEqual(hover, rest);
                assert.notEqual(hover, (await panelColor())[0]);
                assert.notEqual(hover, await color(active));
                assert.equal(
                  await active.evaluate((el) => getComputedStyle(el).boxShadow),
                  "none",
                );
                await shot(name);
              };
              const usersColor = await panelColor();
              await checkHover(".user-item", "user-hover");
              await checkCounts(".user-item em");
              await click(".inbox [role=switch]");
              assert.equal(await find(".user-item").count(), 2);
              await click(".user-item");
              assert.deepEqual(await panelColor(), usersColor);
              await checkCounts(".thread-row em.fresh");
              assert.ok(
                await find(".thread-profile").evaluate((el) => {
                  const box = el
                      .closest(".chat-heading")
                      .getBoundingClientRect(),
                    a = el.firstElementChild.getBoundingClientRect(),
                    b = el.lastElementChild.getBoundingClientRect();
                  return (
                    [
                      a.top - box.top,
                      box.bottom - a.bottom,
                      box.right - a.right,
                      a.left - b.right,
                    ].every((n) => Math.abs(n - 10) < 1) &&
                    Math.abs(a.height - b.height) < 1 &&
                    Math.abs(a.top - b.top) < 1
                  );
                }),
              );
              await suite.getByLabel("مرتب‌سازی اولویت").click();
              await suite.getByLabel("مرتب‌سازی اولویت").click();
              assert.match(
                await find(".thread-row").first().innerText(),
                /عادی/,
              );
              assert.ok(
                await find(".conversation").evaluate((el) => {
                  const rect = (selector) =>
                    el.querySelector(selector).getBoundingClientRect();
                  const aligned = (a, b) =>
                    ["top", "bottom"].every(
                      (edge) => Math.abs(rect(a)[edge] - rect(b)[edge]) < 1,
                    );
                  return (
                    aligned(".inbox", ".chat") &&
                    aligned(".thread-head", ".chat-heading")
                  );
                }),
              );
              await shot("threads");
              await checkHover(".thread-row", "thread-hover");
              await find(".chat article").first().hover();
              await click(".reply-icon");
              await shot("reply");
              await click(".ticket-desk [role=switch]");
              await find(".chat textarea").fill("پیگیری");
              await find(".composer input").setInputFiles(
                path.resolve(__dirname, "../preview/assets/1.webp"),
              );
              await find(".chat textarea").press("Control+Enter");
              await suite.getByText("تلاش مجدد").waitFor();
              await shot("unsent");
              await click(".ticket-desk [role=switch]");
              await hit("تلاش مجدد");
              for (const state of ["ارسال شد", "دریافت شد", "خوانده شد"])
                await find('.receipt[data-state="' + state + '"]').waitFor();
              await find(".chat article.mine").last().hover();
              await page.waitForTimeout(200);
              await shot("read");
              const quoteGaps = await find(".chat article.mine blockquote")
                .last()
                .evaluate((quote) => {
                  const bubble = quote.parentElement;
                  const box = bubble.getBoundingClientRect();
                  const q = quote.getBoundingClientRect();
                  const sender = bubble
                    .querySelector(".sender")
                    .getBoundingClientRect();
                  const message =
                    quote.nextElementSibling.getBoundingClientRect();
                  return [
                    q.left - box.left,
                    box.right - q.right,
                    q.top - sender.bottom,
                    message.top - q.bottom,
                  ];
                });
              assert.ok(
                quoteGaps.every((gap) => Math.abs(gap - 8) < 1),
                quoteGaps.join(", "),
              );
              assert.ok(
                await find(".chat article.mine")
                  .last()
                  .evaluate((el) => {
                    const box = el.getBoundingClientRect(),
                      reply = el
                        .querySelector(".reply-icon")
                        .getBoundingClientRect(),
                      status = el
                        .querySelector(".receipt")
                        .getBoundingClientRect();
                    return (
                      Math.abs(box.right - reply.right) < 1 &&
                      Math.abs(box.left - status.left) < 1 &&
                      reply.top >= box.bottom + 4
                    );
                  }),
              );

              await hit("بستن تیکت");
              await hit("بازگشایی");
              await hit("کاربر");
              assert.equal(await find(".thread-row").count(), 2);
              await suite.getByText("تیکت‌های من").waitFor();
              await shot("user-chat");
              break;
            case "login":
            case "signup":
              if (id === "signup") {
                await suite.locator("[name=firstName]").fill("کاربر");
                await suite.locator("[name=lastName]").fill("نمونه");
                await suite.locator("[name=phone]").fill("09121234567");
                await suite.locator("[name=confirmPassword]").fill("test-only-pass");
              }
              await suite
                .locator("input[type=email]")
                .fill("demo@example.test");
              await suite.locator("[name=password]").fill("test-only-pass");
              await click(".auth-preview button[type=submit]");
              await suite.getByText(/موفقیت/).waitFor();
              break;
            case "otp":
              await click(".pin-row input");
              await page.keyboard.type("123456");
              await hit("تأیید کد");
              await suite.getByText(/موفقیت/).waitFor();
              break;
            case "tree": {
              await find("[role=treeitem]")
                .filter({ hasText: "استان فارس" })
                .click();
              await find("[role=treeitem]")
                .filter({ hasText: "شیراز" })
                .click();
              await find("[role=treeitem][aria-selected=true]")
                .filter({ hasText: "شیراز" })
                .waitFor();
              await checkRadioDot();
              await shot("branch");
              const choose = async (i, name) => {
                await find(".tree-tools .lab-anchor button").nth(i).click();
                await page.getByRole("option", { name, exact: true }).click();
              };
              await choose(0, "چندانتخابی");
              await find("[role=treeitem]")
                .filter({ hasText: "شیراز" })
                .click();
              assert.equal(
                await find(
                  ".lab-tree [role=checkbox][aria-checked=true]",
                ).count(),
                2,
              );
              await choose(1, "فقط آیکون");
              await shot("checks");
              await page.getByRole("button", { name: "مشاهده شیراز" }).click();
              await find(".lab-dialog").waitFor();
              await page.keyboard.press("Escape");
              await choose(1, "فقط متن");
              await shot("text-action");
              assert.equal(await find(".lab-tree button svg").count(), 0);
              assert.equal(
                await find(".lab-tree [aria-selected=true]").count(),
                2,
              );
              break;
            }
            case "upload": {
              const input = find(".upload-demo input[type=file]");
              const file = path.resolve(__dirname, "../preview/assets/0.webp");
              await input.setInputFiles([file, file]);
              await find(".upload-demo [role=alert]").waitFor();
              await click(".upload-demo [role=switch]");
              const act = (name) =>
                page.getByRole("button", { name, exact: true }).click();
              await act("بارگذاری");
              await act("توقف");
              await act("ادامه");
              await find("article[data-state=failed]").waitFor();
              await shot("interrupted");
              await act("تلاش مجدد");
              await find("article[data-state=done]").waitFor({ timeout: 6000 });
              await click(".upload-demo button[aria-label^=حذف]");
              assert.equal(await find(".upload-demo article").count(), 0);
              break;
            }
            case "media": {
              await click(".library .add-asset");
              for (const el of await find(".lab-dialog .asset-tile").all())
                await el.click();
              await shot("gallery");
              await find(".lab-dialog [role=tab]").last().click();
              await page.waitForTimeout(210);
              await shot("gallery-list");
              assert.ok(
                await find(".lab-dialog .linear").evaluate((el) => {
                  const tools = el.parentElement
                      .querySelector(".media-tools .ck-search")
                      .getBoundingClientRect(),
                    folder = el.parentElement
                      .querySelector(".lab-anchor")
                      .getBoundingClientRect(),
                    tiles = el.querySelectorAll(".asset-tile"),
                    first = tiles[0].getBoundingClientRect(),
                    third = tiles[2].getBoundingClientRect();
                  return (
                    Math.abs(first.right - tools.right) < 1 &&
                    Math.abs(third.left - folder.left) < 1 &&
                    [...tiles].every(
                      (tile) =>
                        tile.querySelector(".file-size").getBoundingClientRect()
                          .left -
                          tile.getBoundingClientRect().left >=
                        10,
                    )
                  );
                }),
              );

              assert.ok(
                await find(".lab-dialog .dialog-actions .ck-button").evaluate(
                  (el) => el.offsetWidth < el.parentElement.offsetWidth * 0.75,
                ),
              );
              assert.ok(
                await find(".lab-dialog .picked").evaluateAll(
                  (nodes) =>
                    nodes.length === 6 &&
                    nodes.every((el) => {
                      const mark = el.getBoundingClientRect(),
                        img =
                          el.parentElement.firstElementChild.getBoundingClientRect();
                      return (
                        Math.abs(mark.x + mark.width / 2 - img.right) <= 1 &&
                        Math.abs(mark.y + mark.height / 2 - img.top) <= 1
                      );
                    }),
                ),
              );
              await find(".lab-dialog [role=tab]").first().click();
              await find(".lab-dialog")
                .getByText(/تأیید انتخاب/)
                .click();
              assert.equal(
                await find(".selected-files .asset-tile").count(),
                4,
              );
              await suite.getByText(/فایل دیگر/).click();
              await find(".selected-files .asset-tile").first().hover();
              await shot("selected");
              await hit("فهرست");
              assert.equal(await find(".column-count").count(), 0);
              await shot("selected-list");
              assert.ok(
                await find(".selected-files").evaluate(
                  (el) =>
                    getComputedStyle(el).gridTemplateColumns.split(" ")
                      .length === (el.clientWidth >= 650 ? 3 : 2),
                ),
              );
              await find(".selected-files .asset-tile").first().hover();
              await page.waitForTimeout(200);
              await shot("file-hover");
              assert.ok(
                await find(".selected-files .file-wrap")
                  .first()
                  .evaluate((el) => {
                    const rect = (q) =>
                        el.querySelector(q).getBoundingClientRect(),
                      box = el.getBoundingClientRect(),
                      size = rect(".file-size"),
                      x = rect(".unpick"),
                      img = rect("img"),
                      tools = document
                        .querySelector(".library>.media-tools")
                        .getBoundingClientRect();
                    return (
                      size.left - box.left >= 10 &&
                      Math.abs(x.left + x.width / 2 - box.right) < 1 &&
                      Math.abs(x.top + x.height / 2 - box.top) < 1 &&
                      Math.abs(img.top - box.top) < 1 &&
                      Math.abs(img.right - box.right) < 1 &&
                      Math.abs(tools.right - box.right) < 1
                    );
                  }),
              );
              await click(".unpick");
              await shot("file-confirm");
              await find("[role=alertdialog]")
                .getByText("حذف", { exact: true })
                .click();
              await click(".library [role=switch]");
              assert.equal(
                await find(".selected-files .asset-tile").count(),
                1,
              );
              break;
            }
            case "composer": {
              await click(".lab-special [role=switch]");
              await shot("large-compose");
              await find(".composer textarea").fill("تست پیام");
              await find(".composer textarea").press("Control+Enter");
              await page.getByText("تست پیام", { exact: true }).waitFor();
              break;
            }
            case "403":
            case "404":
            case "500":
            case "503":
            case "development": {
              const href = await find(".status-art a").getAttribute("href");
              await click(".status-art a");
              await page.waitForFunction(
                (hash) => location.hash === hash,
                href,
              );
              await find(".status-art").waitFor({ state: "hidden" });
              break;
            }
            case "time": {
              await find(".lab-hour [role=spinbutton]")
                .first()
                .press("ArrowUp");
              await click(".hour-field button");
              await find(".time-columns [role=radio]").nth(15).click();
              await find(".time-columns [role=radio]").nth(59).click();
              await shot("time-full");
              await find(".times").getByText("تأیید", { exact: true }).click();
              await find(".time-demo").getByText("ساده").click();
              await shot("time-simple");
              break;
            }
            case "tags": {
              await find(".tag-control input").fill("کمپینگ");
              await find(".tag-control input").press("Enter");
              await click('[aria-label="حذف کمپینگ"]');
              assert.equal(await find(".tag-chip").count(), 2);
              break;
            }
            case "sidebar": {
              const nav = find(".workspace-story");
              await nav
                .locator("h3 button")
                .filter({ hasText: "کاتالوگ" })
                .click();
              await nav.getByText("دسته‌بندی‌ها", { exact: true }).click();
              await click(".nav-toggle");
              const catalog = nav.locator('[aria-label^="کاتالوگ"]');
              assert.equal(await nav.locator(".nav-dot").count(), 2);
              await catalog.hover();
              await find(".nav-hint").first().waitFor();
              await shot("rail");
              await catalog.click();
              await nav
                .locator("[aria-current=page]")
                .filter({ hasText: "دسته‌بندی‌ها" })
                .waitFor();
              await nav
                .locator("h3 button")
                .filter({ hasText: "فروش" })
                .click();
              await nav.getByText("پرداخت‌ها", { exact: true }).click();
              await nav
                .locator("[aria-current=page]")
                .filter({ hasText: "پرداخت‌ها" })
                .waitFor();
              const search = nav.locator("input");
              await search.fill("تیکت");
              await nav.getByText("تیکت‌ها", { exact: true }).click();
              await nav
                .locator("[aria-current=page]")
                .filter({ hasText: "تیکت‌ها" })
                .waitFor();
              await nav.locator("[aria-expanded]").first().focus();
              await shot("navigation");
              assert.ok(
                await nav
                  .locator("button,input")
                  .evaluateAll((els) =>
                    els.every(
                      (el) =>
                        getComputedStyle(el).borderWidth === "0px" &&
                        getComputedStyle(el).outlineStyle === "none",
                    ),
                  ),
              );
              break;
            }
            case "field": {
              const form = find(".field-gallery");
              const query = form.locator(".ck-search");
              assert.equal(await query.locator(":scope > svg").count(), 1);
              await query.locator("input").focus();
              assert.equal(await query.evaluate(el=>getComputedStyle(el).outlineStyle), "none");
              const title = form.locator("[name=title]");
              await title.fill("آ");
              await title.press("Tab");
              await form
                .locator("[role=alert]")
                .filter({ hasText: "حداقل" })
                .waitFor();
              await title.fill("کوله‌پشتی");
              assert.equal(
                await title.evaluate((el) => getComputedStyle(el).outlineStyle),
                "none",
              );
              await form.locator("[name=email]").fill("mail@example.com");
              await form.locator("[name=phone]").fill("۰۹۱۲۳۴۵۶۷۸۹");
              await form.locator("[name=url]").fill("https://example.com");
              await form.locator("[name=password]").fill("example-text");
              await click(".field-gallery .password-eye");
              assert.equal(
                await form.locator("[name=password]").getAttribute("type"),
                "text",
              );
              assert.ok(
                await form
                  .locator(".sample-input.ck-number")
                  .evaluate((el) => {
                    const box = el.getBoundingClientRect();
                    const buttons = [...el.querySelectorAll("button")]
                      .map((b) => b.getBoundingClientRect())
                      .sort((a, b) => a.x - b.x);
                    return [
                      buttons[0].left - box.left,
                      box.right - buttons[1].right,
                      ...buttons.flatMap((b) => [
                        b.top - box.top,
                        box.bottom - b.bottom,
                      ]),
                    ].every((n) => Math.abs(n - 4) < 0.6);
                  }),
              );
              await click('[aria-label="افزایش تعداد"]');
              await form.locator("textarea").fill("آزمایش متن فارسی");
              assert.equal(await form.locator("[role=alert]").count(), 0);
              assert.equal(await form.locator("[role=status]").count(), 5);
              await shot("focused");
              break;
            }
            case "validation":
              await click(".stage [type=submit]");
              await find(".stage [aria-invalid=true]").waitFor();
              await shot("invalid");
              break;
            case "table": {
              await click(".dt-options summary");
              const boxes = await find(
                ".dt-presets > button,.dt-presets .lab-anchor",
              ).evaluateAll((els) =>
                els.map((e) => [
                  e.getBoundingClientRect().height,
                  e.getBoundingClientRect().bottom,
                ]),
              );
              assert.equal(boxes.length, 4);
              assert.ok(
                boxes.every(
                  ([height, bottom]) =>
                    height === 36 && Math.abs(bottom - boxes[0][1]) <= 1,
                ),
                JSON.stringify(boxes),
              );
              await shot("settings");
              await checkPopup(".dt-presets");
              async function dataMode(text) {
                await click(".dt-presets .lab-anchor button");
                await find("[role=option]").filter({ hasText: text }).click();
              }
              await dataMode("بارگذاری");
              await click(".dt-options summary");
              await find("tbody.lab-skeleton").waitFor();
              assert.equal(
                await find(".lab-skeleton tr:first-child td").count(),
                await find("thead th").count(),
              );
              assert.equal(await find(".dt .ck-spin").count(), 0);
              await shot("skeleton");
              await find(".dt-views button").last().click();
              await find(".dt-records.lab-skeleton article").first().waitFor();
              await shot("card-wait");
              const card = find(".dt-records article").first();
              const skeletonBox = await card.boundingBox();
              const fields = await card.locator("dl > div").count();
              await click(".dt-options summary");
              await dataMode("دادهٔ نمونه");
              await click(".dt-options summary");
              await find(".dt-records:not(.lab-skeleton) article")
                .first()
                .waitFor();
              await shot("card-ready");
              assert.equal(await card.locator("dl > div").count(), fields);
              const readyBox = await card.boundingBox();
              assert.ok(
                Math.abs(skeletonBox.height - readyBox.height) <= 1,
                JSON.stringify([skeletonBox, readyBox]),
              );
              assert.ok(Math.abs(skeletonBox.width - readyBox.width) < 1);
              await find(".dt-views button").first().click();
              await click(".dt-options summary");
              await dataMode("بدون نتیجه");
              await click(".dt-options summary");
              await find(".lab-result svg").waitFor();
              await shot("no-results");
              await click(".dt-options summary");
              await dataMode("خطا");
              await click(".dt-options summary");
              await find(".lab-result[role=alert]").waitFor();
              assert.equal(await find(".dt-foot:visible").count(), 0);
              const retryBox = await find(".lab-result button").boundingBox();
              const resultBox = await find(".lab-result").boundingBox();
              assert.ok(retryBox.width < resultBox.width / 2);
              assert.ok(
                Math.abs(
                  retryBox.x +
                    retryBox.width / 2 -
                    (resultBox.x + resultBox.width / 2),
                ) < 1,
              );
              await shot("failure");
              await click(".lab-result button");
              await find("tbody tr").first().waitFor();
              await click(".dt-more-button");
              await find(".dt-extra").filter({ hasText: "نمایش" }).click();
              await find(".lab-layout").waitFor();
              await shot("display");
              assert.equal(await find(".multi-toggle").count(), 0);
              const positions = find(".lab-position");
              const rows = find("tbody tr");
              const buyers = await rows
                .locator("td:nth-child(4)")
                .allTextContents();
              await click('[aria-label="بالا بردن خریدار"]');
              await page.waitForTimeout(240);
              assert.match(await positions.first().innerText(), /خریدار/);
              assert.match(
                await find("thead th > button").first().innerText(),
                /خریدار/,
              );
              assert.deepEqual(
                await rows.locator("td:nth-child(3)").allTextContents(),
                buyers,
              );
              await shot("reordered");
              await click('[aria-label="پایین بردن خریدار"]');
              await page.waitForTimeout(240);
              assert.deepEqual(
                await rows.locator("td:nth-child(4)").allTextContents(),
                buyers,
              );
              await positions.nth(1).locator("[aria-pressed]").click();
              assert.match(await positions.first().innerText(), /خریدار/);
              assert.ok(
                await find('[aria-label="پایین بردن خریدار"]').isDisabled(),
              );
              await positions.first().locator("[aria-pressed]").click();
              await page.waitForTimeout(240);
              const checks = find(".lab-position [role=checkbox]");
              assert.equal(await checks.count(), 5);
              const buyer = find("thead th").filter({ hasText: "خریدار" });
              await checks.nth(1).click();
              assert.equal(await buyer.count(), 0);
              await page.waitForTimeout(300);
              const fill = (el) => getComputedStyle(el).backgroundColor;
              assert.notEqual(
                await checks.first().evaluate(fill),
                await checks.nth(1).evaluate(fill),
              );
              await shot("columns");
              await checks.nth(1).press("Space");
              assert.equal(await buyer.count(), 1);
              for (let i = 1; i < 5; i++) await checks.nth(i).click();
              assert.ok(await checks.first().isDisabled());
              await click(".lab-position > button[aria-pressed]");
              await find(".lab-layout button")
                .filter({ hasText: "بازنشانی" })
                .click();
              await page.keyboard.press("Escape");
              await find(".lab-layout").waitFor({ state: "hidden" });
              await click(".dt-more-button");
              await click(".dt-options summary");
              await click(".dt-options summary");
              await aligned(
                ".dt-primary > :is(.ck-search,.grid-filter,.dt-more-button)",
              );
              await aligned(".dt-views button", true);
              await checkPopup(".page-size");
              await click(".catalog-top button");
              await find(".mini-nav button").first().hover();
              await find(".nav-hint").first().waitFor();
              await click(".catalog-top button");
              const headings = find("thead th > button");
              await headings.first().click();
              await find("thead th[aria-sort=ascending]").waitFor();
              assert.equal(
                await headings
                  .first()
                  .evaluate((el) => getComputedStyle(el).outlineStyle),
                "none",
              );
              await headings.nth(1).click({ modifiers: ["Shift"] });
              assert.match(await headings.nth(1).innerText(), /↑/);
              await shot("sorted");
              await headings.first().click();
              await find("thead th[aria-sort=descending]").waitFor();
              await headings.first().click();
              assert.equal(await find("thead th[aria-sort]").count(), 0);
              await headings.first().click();
              await headings.nth(1).click({ modifiers: ["Shift"] });
              assert.equal(await find(".lab-rank").count(), 2);
              await shot("multi");
              await click(".lab-sort button:last-child");
              assert.equal(await find(".lab-rank").count(), 0);
              assert.equal(await find(".grid-filter").first().getAttribute("data-variant"), "soft");
              await click(".grid-filter");
              await find(".lab-filter").waitFor();
              assert.equal((await find(".lab-drawer").boundingBox()).x, 0);
              await aligned(".lab-filter fieldset input[type=number]");
              await shot("drawer");
              await checkPopup(".lab-filter");
              await find(".lab-filter").waitFor();
              await find(".lab-filter input:not([type]):not([role])")
                .first()
                .fill("نگار");
              await click(".lab-filter [type=submit]");
              await find(".grid-filter span").first().waitFor();
              await find("tbody tr")
                .first()
                .filter({ hasText: "نگار" })
                .waitFor();
              await click(".grid-filter");
              await find(".lab-filter button")
                .filter({ hasText: "پاک کردن همه" })
                .click();
              break;
            }
            case "pages":
              await click('.lab-pages [aria-label="بعدی"]');
              await find(".lab-pages [data-selected]")
                .filter({ hasText: "۲" })
                .waitFor();
              break;
            case "date":
              await click('.stage [aria-haspopup="dialog"]');
              await click("dialog .lab-anchor button");
              await find("dialog [role=option]").first().waitFor();
              await page.keyboard.press("Escape");
              await page.keyboard.press("Escape");
              break;
            case "button": {
              const colors = await find(
                ".snippet .hljs-name,.snippet .hljs-attr,.snippet .hljs-string",
              ).evaluateAll((nodes) =>
                nodes.map((el) => getComputedStyle(el).color),
              );
              assert.equal(new Set(colors).size, 3);
              const expected = {
                save: "success",
                create: "success",
                approve: "success",
                edit: "warning",
                view: "info",
                delete: "danger",
                reject: "danger",
                favorite: "accent",
                cancel: "neutral",
              };
              for (const [key, tone] of Object.entries(expected)) {
                const action = find('[data-operation="' + key + '"]');
                assert.equal(await action.getAttribute("data-tone"), tone);
                const ratio = await action.evaluate((node) => {
                  function lum(rgb) {
                    return rgb
                      .match(/\d+/g)
                      .slice(0, 3)
                      .reduce((sum, n, i) => {
                        const x = n / 255;
                        return (
                          sum +
                          [0.2126, 0.7152, 0.0722][i] *
                            (x <= 0.04045
                              ? x / 12.92
                              : ((x + 0.055) / 1.055) ** 2.4)
                        );
                      }, 0.05);
                  }
                  const style = getComputedStyle(node);
                  const r = lum(style.color) / lum(style.backgroundColor);
                  return Math.max(r, 1 / r);
                });
                assert.ok(ratio >= 4.5, key + " " + ratio);
              }
              const pair = find(".demo-row > .ck-button");
              for (const [label, height] of [
                ["کوچک", 32],
                ["بزرگ", 40],
                ["متوسط", 36],
              ]) {
                await find(".knobs [role=combobox]").nth(2).click();
                await find("[role=option]").filter({ hasText: label }).click();
                const textBox = await pair.first().boundingBox();
                const icon = await pair.last().boundingBox();
                for (const n of [textBox.height, icon.width, icon.height])
                  assert.ok(
                    Math.abs(n - height) <= 0.5,
                    JSON.stringify({ height, textBox, icon }),
                  );
                await pair.first().hover();
                await page.waitForTimeout(170);
                assert.equal(
                  await pair
                    .first()
                    .evaluate((el) => getComputedStyle(el).boxShadow),
                  "none",
                );
                assert.deepEqual(await pair.first().boundingBox(), textBox);
              }

              await click(".knobs [role=combobox]");
              await click('[role=option]:has-text("موفق")');
              await find(".stage button[data-tone=success]").first().waitFor();
              break;
            }
            case "choice": {
              const toggle = find(".stage [role=switch]").first();
              const thumb = toggle.locator("span");
              const thumbColor = () =>
                thumb.evaluate((el) => getComputedStyle(el).backgroundColor);
              assert.equal(await thumbColor(), "rgb(255, 255, 255)");
              const x = (await thumb.boundingBox()).x;
              await toggle.press("Space");
              await page.waitForTimeout(220);
              assert.equal(await toggle.getAttribute("aria-checked"), "false");
              assert.equal(await thumbColor(), "rgb(255, 255, 255)");
              assert.ok(Math.abs((await thumb.boundingBox()).x - x - 16) < 0.5);
              await page.emulateMedia({ reducedMotion: "reduce" });
              assert.equal(
                await thumb.evaluate(
                  (el) => getComputedStyle(el).transitionDuration,
                ),
                "0s",
              );
              await page.emulateMedia({ reducedMotion: "no-preference" });

              await click("[role=checkbox]");
              await find("[role=radio]").last().click();
              await checkRadioDot();
              const check = find(".stack [role=checkbox]").first();
              if ((await check.getAttribute("aria-checked")) !== "true")
                await check.click();
              assert.deepEqual(
                await find(".stack [role=checkbox] > span").evaluateAll(
                  (items) => items.map((el) => getComputedStyle(el).color),
                ),
                ["rgb(25, 25, 30)", "rgb(25, 25, 30)"],
              );
              await page.waitForTimeout(210);
              await shot("radio-selected");
              assert.equal(
                await find("[role=radio]").last().getAttribute("aria-checked"),
                "true",
              );
              break;
            }
            case "select":
              await find(".stack input[role=combobox]").first().fill("شيراز");
              await find("[role=option]").filter({ hasText: "شیراز" }).click();
              await find(".stack p").filter({ hasText: "شیراز" }).waitFor();
              await page.waitForTimeout(150);
              assert.equal(
                await find(".stack input[role=combobox]").first().inputValue(),
                "شیراز",
              );
              const multi = find(".stack input[role=combobox]").last();
              await multi.click();
              await find("[role=option]")
                .filter({ hasText: "زعفرانی" })
                .click();
              await page.keyboard.press("Escape");
              assert.equal(await find(".lab-token").count(), 2);
              await multi.press("Backspace");
              assert.equal(await find(".lab-token").count(), 1);
              break;
            case "overlay":
              for (const button of await find(".stage .ck-button").all()) {
                await button.click();
                await find("[role=dialog],[role=alertdialog]").waitFor();
                if (await find(".lab-dialog").count())
                  await shot(
                    (await find(".lab-drawer").count())
                      ? "order-drawer"
                      : "order-dialog",
                  );
                else if (await find(".lab-confirm [data-tone=danger]").count())
                  await shot("delete-dialog");
                await page.keyboard.press("Escape");
                await find("[role=dialog],[role=alertdialog]").waitFor({
                  state: "hidden",
                });
                await page.waitForTimeout(100);
                assert.ok(
                  await button.evaluate((el) => document.activeElement === el),
                );
              }
              // Enumerate every combination once across the four desktop runs.
              const options = find(".dialog-options [role=checkbox]");
              const start = (width === 1440 ? 0 : 16) + (dark ? 8 : 0);
              for (let mask = start; mask < start + 8; mask++) {
                for (let i = 0; i < 5; i++) {
                  const box = options.nth(i);
                  if (
                    ((await box.getAttribute("aria-checked")) === "true") !==
                    Boolean(mask & (1 << i))
                  )
                    await box.click();
                }
                await click(".dialog-options .ck-button");
                await find(".lab-dialog").waitFor();
                const head = Boolean(mask & 1);
                const foot = Boolean(mask & 8);
                assert.equal(
                  await find(".lab-dialog .dialog-head").count(),
                  Number(head && Boolean(mask & 6)),
                );
                assert.equal(
                  await find(".lab-dialog .dialog-head button").count(),
                  Number(head && Boolean(mask & 4)),
                );
                assert.equal(
                  await find(".lab-dialog .dialog-head h2").count(),
                  Number(head && Boolean(mask & 2)),
                );
                assert.equal(
                  await find(".lab-dialog .dialog-actions").count(),
                  Number(foot),
                );
                assert.equal(
                  await find(".lab-dialog .dialog-actions button").count(),
                  foot && (mask & 16) ? (head && (mask & 4) ? 1 : 2) : 0,
                );
                if (foot && (mask & 16)) {
                  const gap = await find(".dialog-actions").evaluate(row =>
                    row.getBoundingClientRect().right - Math.max(...Array.from(row.querySelectorAll("button"), b => b.getBoundingClientRect().right))
                  );
                  assert.ok(Math.abs(gap) <= 1, "dialog actions should align right");
                }
                await page.keyboard.press("Escape");
                await find(".lab-dialog").waitFor({ state: "hidden" });
              }
              break;
            case "dropdown":
              await find('.tip-demo [aria-label="جست‌وجو"]').hover();
              await find(".lab-tip").first().waitFor();
              await shot("tip");
              for (const option of await find(
                ".tip-demo [role=checkbox]",
              ).all()) {
                const rect = await option.boundingBox();
                assert.equal(rect.width, rect.height);
              }
              await page.keyboard.press("Escape");
              await click("[aria-haspopup=menu]");
              await page.keyboard.press("ArrowDown");
              await page.keyboard.press("Enter");
              await find("output:not(:empty)").waitFor();
              break;
            case "tabs":
              await click(".stack [role=combobox]");
              await page.keyboard.press("Home");
              await page.keyboard.press("Enter");
              await click(".stack [role=checkbox]");
              await shot("tabs-text");
              await click(".stack [role=combobox]");
              await page.keyboard.press("Home");
              await page.keyboard.press("ArrowDown");
              await page.keyboard.press("Enter");
              await shot("tabs-icon");
              await aligned(".lab-tabs button", true);
              await find("[role=tab]").last().click();
              await click(".stack .lab-fold");
              await page.mouse.move(0, 0);
              await page.waitForTimeout(300);
              const answer = find(".lab-answer");
              await answer.waitFor();
              assert.ok(
                await answer.evaluate((el) => {
                  const panel = el.closest(".lab-disclosure");
                  const fill = getComputedStyle(el).backgroundColor;
                  return (
                    fill !== "rgba(0, 0, 0, 0)" &&
                    fill !==
                      getComputedStyle(panel.querySelector(".lab-fold"))
                        .backgroundColor &&
                    [panel, el].every(
                      (node) => getComputedStyle(node).borderWidth === "0px",
                    )
                  );
                }),
              );
              await shot("expanded");
              await find(".lab-fold").press("Space");
              await answer.waitFor({ state: "hidden" });
              break;
            case "notice":
              await click(".stage .ck-button");
              await click(".lab-toast button");
              break;
          }
        }
      }
    }
    await page.goto(
      pathToFileURL(path.resolve(__dirname, "../preview/system.html")).href,
    );
    assert.deepEqual(
      await find(".guide-index a").evaluateAll((links) =>
        links.map((a) => a.hash.slice(1)),
      ),
      ids,
    );
    for (const width of [1100, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const dark of [false, true]) {
        if (
          (await page
            .locator("body")
            .evaluate((el) => el.classList.contains("dark"))) !== dark
        )
          await click('[data-act="dark"]');
        await page.waitForTimeout(400);
        assert.ok(
          await find("#app > section.box").evaluateAll(
            (els) =>
              els.length > 0 &&
              els.every(
                (el) =>
                  parseFloat(getComputedStyle(el).paddingInlineStart) >= 20,
              ),
          ),
        );
        assert.equal(await find("select:visible").count(), 0);
        await click("#tone .lab-anchor button[aria-label=گزینه‌ها]");
        await find("[role=option]").filter({ hasText: "موفق" }).click();
        await find(".variants [data-tone=success]").first().waitFor();
        await click("#tone .lab-anchor button[aria-label=گزینه‌ها]");
        await page.keyboard.press("Home");
        await page.keyboard.press("Enter");
        await find(".variants [data-tone=primary]").first().waitFor();
        console.log(
          "guide",
          await find(".guide-index a")
            .first()
            .evaluate((el) => [
              getComputedStyle(el).backgroundColor,
              getComputedStyle(el.lastChild).color,
            ]),
        );
        await page.screenshot({
          path: out + "/guide" + width + dark + ".png",
          fullPage: true,
        });
      }
    }
    assert.deepEqual(errors, []);
    console.log("PASS");
  } finally {
    await browser.close();
  }
}
run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
