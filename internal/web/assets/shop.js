(() => {
  const select = (s) => document.querySelector(s);
  const open = select("[data-open]"),
    add = select("[data-add]"),
    dialog = select("#guest");
  const fa = document.documentElement.lang === "fa";
  const number = new Intl.NumberFormat(fa ? "fa" : "en");
  const basketActive = document.body.dataset.basket !== "false";
  const key = "carvanak.guest.v1";
  let rows = [];
  function load() {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(value))
        rows = value.filter(
          (x) =>
            x &&
            typeof x.code === "string" &&
            Number.isSafeInteger(x.quantity) &&
            x.quantity > 0 &&
            x.quantity <= x.max,
        );
    } catch {}
    open.querySelector("b").textContent = number.format(
      rows.reduce((sum, x) => sum + x.quantity, 0),
    );
  }
  function change(item, delta) {
    load();
    const old = rows.find((x) => x.itemId === item.itemId);
    rows = rows.filter((x) => x !== old);
    const quantity = Math.min(item.max, (old?.quantity || 0) + delta);
    if (quantity > 0) rows.push({ ...item, quantity });
    try {
      localStorage.setItem(key, JSON.stringify(rows));
    } catch {
      dialog.querySelector("small").textContent = fa
        ? "ذخیره در مرورگر ممکن نشد."
        : "Browser storage unavailable.";
    }
    show();
  }
  function show() {
    load();
    const list = dialog.querySelector("div");
    list.replaceChildren();
    dialog.querySelector(".continue").hidden = !rows.length;
    if (!rows.length)
      list.textContent = fa ? "سبد شما خالی است." : "Your basket is empty.";
    for (const x of rows) {
      const row = document.createElement("p"),
        a = document.createElement("a");
      a.href = "/?sku=" + encodeURIComponent(x.code);
      a.textContent = x.name + " · " + x.code;
      row.append(a);
      for (const delta of [-1, 1]) {
        const button = document.createElement("button");
        button.textContent =
          delta < 0 ? (x.quantity === 1 ? (fa ? "حذف" : "Remove") : "−") : "+";
        button.setAttribute(
          "title",
          (delta > 0
            ? fa
              ? "افزایش"
              : "Increase"
            : fa
              ? "کاهش"
              : "Decrease") +
            " · " +
            x.name,
        );
        button.disabled = delta > 0 && x.quantity >= x.max;
        button.onclick = () => change(x, delta);
        row.append(button);
        if (delta < 0) row.append(number.format(x.quantity));
      }
      list.append(row);
    }
    if (!dialog.open) dialog.showModal();
  }
  const checkout = "/checkout";
  async function current() {
    const session = await fetch(checkout + "/api/session", {
      cache: "no-store",
    });
    if (!session.ok) throw Error();
    if (!(await session.json()).authenticated) return null;
    const res = await fetch(checkout + "/api/Me/Basket", { cache: "no-store" });
    if (res.status === 401) return null;
    if (!res.ok) throw Error();
    return res.json();
  }
  async function refresh() {
    if (!basketActive) return;
    load();
    try {
      const cart = await current();
      if (cart)
        open.querySelector("b").textContent = number.format(
          cart.items.reduce((sum, x) => sum + x.quantity, 0),
        );
    } catch {}
  }
  open.hidden = !basketActive;
  const basketError = document.createElement("p");
  basketError.className = "basket-error";
  basketError.setAttribute("role", "alert");
  open.after(basketError);
  open.onclick = async () => {
    open.disabled = true;
    basketError.textContent = "";
    try {
      if (await current()) {
        location.assign(checkout);
        return;
      }
    } catch {
      basketError.textContent = fa
        ? "سبد خرید دریافت نشد. دوباره تلاش کنید."
        : "Basket unavailable. Please try again.";
      return;
    } finally {
      open.disabled = false;
    }
    show();
  };
  dialog.querySelector(".dismiss").onclick = () => dialog.close();
  if (add && basketActive) {
    const d = add.dataset;
    add.hidden = false;
    add.onclick = async () => {
      add.disabled = true;
      try {
        const cart = await current();
        if (!cart) {
          change(
            {
              itemId: d.add,
              saleTypeId: d.sale,
              code: d.code,
              name: d.name,
              max: Number(d.max),
            },
            1,
          );
          return;
        }
        const old = cart.items.find(
          (x) => x.itemId === d.add && x.saleTypeId === d.sale && !x.unitId,
        );
        const res = await fetch(
          checkout + "/api/Me/Basket/Items" + (old ? "/" + old.id : ""),
          {
            method: old ? "PUT" : "POST",
            headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
            body: JSON.stringify(
              old
                ? { quantity: old.quantity + 1 }
                : { itemId: d.add, saleTypeId: d.sale || null, quantity: 1 },
            ),
          },
        );
        if (!res.ok) throw Error();
        location.assign(checkout);
      } catch {
        const msg = select(".buy [role=alert]") || document.createElement("p");
        msg.setAttribute("role", "alert");
        msg.textContent = fa
          ? "افزودن انجام نشد. موجودی و سبد خرید را بررسی کنید."
          : "Could not add item. Check stock and basket.";
        add.after(msg);
      } finally {
        add.disabled = false;
      }
    };
  }
  for (const a of document.querySelectorAll(".thumbs a"))
    a.onclick = (e) => {
      e.preventDefault();
      select(".gallery .photo img").src = a.href;
    };
  const root = select("#feedback");
  if (root) {
    const id = root.dataset.id,
      t = (a, b) => (fa ? a : b);
    function node(tag, text) {
      const n = document.createElement(tag);
      if (text != null) n.textContent = text;
      return n;
    }
    const status = node("p");
    status.setAttribute("role", "status");
    function action(label, fn) {
      const b = node("button", label);
      b.type = "button";
      b.onclick = async () => {
        b.disabled = true;
        status.textContent = "";
        try {
          await fn();
        } catch (e) {
          status.textContent =
            e.message === "409"
              ? t("فهرست پر است.", "List full.")
              : t("عملیات انجام نشد. دوباره تلاش کنید.", "Please retry.");
        } finally {
          b.disabled = false;
        }
      };
      return b;
    }
    async function api(path, method = "GET", body) {
      const res = await fetch("/checkout/api/" + path, {
        method,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw Error(String(res.status));
      if (res.status !== 204) return res.json();
    }
    const tools = node("div"),
      comments = node("div"),
      comparison = node("div");
    root.append(tools, status, comparison, comments);
    const storage = "carvanak.compare.v1";
    let list = [];
    try {
      const a = JSON.parse(localStorage.getItem(storage));
      if (Array.isArray(a))
        list = a
          .filter(
            (x) =>
              x &&
              typeof x.code === "string" &&
              Array.isArray(x.facts) &&
              x.facts.every(
                (f) =>
                  Array.isArray(f) &&
                  f.length === 2 &&
                  f.every((v) => typeof v === "string"),
              ),
          )
          .slice(0, 4);
    } catch {}
    const toggle = action("", () => {
      if (!list.some((x) => x.id === id) && list.length >= 4) {
        status.textContent = t(
          "حداکثر ۴ کالا را مقایسه کنید.",
          "Compare up to 4 items.",
        );
        return;
      }
      list = list.some((x) => x.id === id)
        ? list.filter((x) => x.id !== id)
        : [
            ...list,
            {
              id,
              code: root.dataset.code,
              name: select(".product-view h1").textContent,
              price: select(".buy .cost")?.textContent,
              facts: [
                ...Array.from(
                  document.querySelectorAll(".product-view dt"),
                  (d) => [
                    d.textContent,
                    d.nextElementSibling?.textContent || "—",
                  ],
                ),
                ...Array.from(
                  document.querySelectorAll(".product-view .specs > *"),
                  (d) => {
                    const [k, ...rest] = d.textContent.split(" · ");
                    return [k.trim(), rest.join(" · ").trim()];
                  },
                ),
              ],
            },
          ];
      save();
    });
    function save() {
      compare();
      localStorage.setItem(storage, JSON.stringify(list));
    }
    function compare() {
      const on = list.some((x) => x.id === id);
      toggle.textContent = on
        ? t("حذف از مقایسه", "Remove from comparison")
        : t("افزودن به مقایسه", "Compare");
      toggle.setAttribute("aria-pressed", on);
      comparison.replaceChildren();
      if (!list.length) return;
      const table = node("table"),
        row = table.insertRow();
      row.append(node("th", t("مقایسه", "Compare")));
      for (const x of list) {
        const cell = node("th"),
          link = node("a", x.name + " · " + x.code);
        link.href = "/?sku=" + encodeURIComponent(x.code);
        cell.append(
          link,
          action(t("حذف", "Remove"), () => {
            list = list.filter((y) => y.id !== x.id);
            save();
          }),
        );
        row.append(cell);
      }
      const price = table.insertRow();
      price.append(node("th", t("قیمت هنگام افزودن", "Price when added")));
      for (const x of list) price.append(node("td", x.price || "—"));
      for (const name of new Set(
        list.flatMap((x) => x.facts.map((f) => f[0])),
      )) {
        const line = table.insertRow();
        line.append(node("th", name));
        for (const x of list)
          line.append(
            node("td", x.facts.find((f) => f[0] === name)?.[1] || "—"),
          );
      }
      comparison.append(table);
    }
    tools.append(toggle);
    compare();
    const account = api("session");
    async function mountRating(kind, key, title, session) {
      const path = "ratings/" + kind + "/" + encodeURIComponent(key),
        panel = node("section");
      panel.className = "rating-panel";
      panel.dataset.rating = kind;
      root.insertBefore(panel, comments);
      async function draw() {
        const data = await api(path);
        panel.replaceChildren(
          node("h3", title),
          node(
            "p",
            data.count
              ? number.format(+data.average.toFixed(2)) +
                  " ★ · " +
                  number.format(data.count) +
                  t(" رأی", " votes")
              : t("هنوز امتیازی منتشر نشده است.", "No published ratings."),
          ),
        );
        if (!session.authenticated) return;
        const picker = node("select");
        picker.setAttribute("aria-label", title);
        picker.add(new Option(t("انتخاب امتیاز", "Choose rating"), ""));
        for (let i = 5; i >= 1; i--)
          picker.add(new Option(number.format(i) + " ★", i));
        picker.value = data.mine?.stars || "";
        panel.append(
          picker,
          action(t("ثبت امتیاز", "Save rating"), async () => {
            if (!picker.value) {
              picker.focus();
              return;
            }
            await api(path, "PUT", { stars: +picker.value });
            await draw();
          }),
        );
        if (data.mine)
          panel.append(
            action(t("حذف امتیاز", "Remove rating"), async () => {
              await api(path, "DELETE", {});
              await draw();
            }),
            node(
              "small",
              {
                pending: t("در انتظار تأیید امتیاز", "Rating pending"),
                approved: t("امتیاز منتشر شد", "Published"),
                rejected: t("امتیاز رد شد", "Declined"),
              }[data.mine.state],
            ),
          );
      }
      try {
        await draw();
      } catch {
        panel.replaceChildren(
          node("p", t("امتیاز در دسترس نیست.", "Rating unavailable.")),
        );
      }
    }
    account
      .then((session) => {
        if (!session.ratings) return;
        mountRating(
          "product",
          id,
          t("امتیاز این کالا", "Product rating"),
          session,
        );
        mountRating(
          "seller",
          "store",
          t("امتیاز فروشنده", "Seller rating"),
          session,
        );
      })
      .catch(() => {});
    async function renderFavorite() {
      const info = await account;
      if (!info.wishlist || !info.authenticated) return;
      let saved = (await api("wishlist")).some((x) => x.id === id);
      const favorite = action("", async () => {
        await api("wishlist/" + id, saved ? "DELETE" : "PUT", {});
        saved = !saved;
        label();
      });
      function label() {
        favorite.textContent = saved
          ? t("حذف از علاقه‌مندی‌ها", "Remove favorite")
          : t("افزودن به علاقه‌مندی‌ها", "Save favorite");
        favorite.setAttribute("aria-pressed", saved);
      }
      label();
      tools.prepend(favorite);
    }
    renderFavorite().catch(() =>
      tools.append(
        node(
          "small",
          t("فهرست علاقه‌مندی‌ها در دسترس نیست.", "Favorites unavailable."),
        ),
      ),
    );
    async function render() {
      if (!(await account).reviews) return;
      const [session, data] = await Promise.all([
        account,
        api("reviews/" + id),
      ]);
      comments.replaceChildren(node("h2", t("دیدگاه کاربران", "Reviews")));
      if (session.authenticated) {
        const text = node("textarea");
        text.maxLength = 1000;
        text.placeholder = t(
          "تجربه‌تان از این کالا را بنویسید",
          "Share your experience",
        );
        text.setAttribute("aria-label", text.placeholder);
        text.value = data.mine?.text || "";
        comments.append(
          text,
          action(
            data.mine
              ? t("ویرایش دیدگاه", "Edit review")
              : t("ارسال دیدگاه", "Submit review"),
            async () => {
              if (!text.value.trim()) {
                text.focus();
                return;
              }
              await api("reviews/" + id, "PUT", {
                text: text.value,
              });
              await render();
            },
          ),
        );
        if (data.mine) {
          comments.append(
            action(t("حذف دیدگاه", "Delete review"), async () => {
              await api("reviews/" + id, "DELETE", {});
              await render();
            }),
            node(
              "p",
              {
                pending: t("در انتظار تأیید", "Pending approval"),
                approved: t("منتشر شده", "Published"),
                rejected: t("تأیید نشد", "Declined"),
              }[data.mine.state],
            ),
          );
        }
      } else {
        const login = node("a", t("ورود برای ثبت دیدگاه", "Sign in to review"));
        login.href = "/checkout";
        tools.append(login);
      }
      if (data.reviews.length) {
        for (const r of data.reviews) {
          const line = node("blockquote", r.text);
          line.dir = "auto";
          comments.append(line);
        }
      } else
        comments.append(
          node("p", t("هنوز دیدگاهی منتشر نشده است.", "No reviews yet.")),
        );
    }
    render().catch(
      () =>
        (status.textContent = t(
          "دریافت دیدگاه‌ها ممکن نشد.",
          "Reviews unavailable.",
        )),
    );
  }
  window.addEventListener("storage", refresh);
  window.addEventListener("pageshow", refresh);
})();

(() => {
  const fa = document.documentElement.lang === "fa";
  const wide = matchMedia("(min-width:961px)");
  for (const filters of document.querySelectorAll("#products .facets")) {
    if(wide.matches)filters.open=true;
    wide.addEventListener("change",()=>{filters.open=wide.matches});
  }
  for (const bar of document.querySelectorAll(".view-switch")) {
    const tiles = bar.closest(".products").querySelector(".tiles");
    if (!tiles) continue;
    function mode(value) {
      tiles.classList.toggle("rows", value === "list");
      for (const b of bar.children)
        b.setAttribute("aria-pressed", String(b.dataset.viewMode === value));
    }
    bar.hidden = false;
    mode("grid");
    try {
      mode(localStorage.getItem("shop.layout") === "list" ? "list" : "grid");
    } catch {}
    bar.onclick = (e) => {
      const v = e.target.dataset.viewMode;
      if (v) {
        mode(v);
        try {
          localStorage.setItem("shop.layout", v);
        } catch {}
      }
    };
  }
  for (const banner of document.querySelectorAll(".block.banner")) {
    const slides = [...banner.querySelectorAll(".hero")];
    if (slides.length < 2) continue;
    let current = 0;
    const controls = document.createElement("div");
    controls.className = "slide-controls";
    const show = (i) => {
      current = (i + slides.length) % slides.length;
      slides.forEach((s, j) => {
        s.hidden = j !== current;
        controls.children[j].setAttribute(
          "aria-pressed",
          String(j === current),
        );
      });
    };
    slides.forEach((s, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute(
        "aria-label",
        (fa ? "نمایش اسلاید " : "Show slide ") + (i + 1),
      );
      b.onclick = () => show(i);
      controls.append(b);
    });
    banner.append(controls);
    show(0);
    let x;
    banner.addEventListener(
      "touchstart",
      (e) => {
        x = e.touches[0].clientX;
      },
      { passive: true },
    );
    banner.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - x;
        if (Math.abs(dx) > 55)
          show(current + (document.dir === "rtl" ? 1 : -1) * Math.sign(dx));
      },
      { passive: true },
    );
  }
})();
