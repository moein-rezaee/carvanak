(() => {
  const select = (s) => document.querySelector(s);
  const open = select("[data-open]"),
    add = select("[data-add]"),
    dialog = select("#guest");
  const fa = document.documentElement.lang === "fa";
  const number = new Intl.NumberFormat(fa ? "fa" : "en");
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
    load();
    try {
      const cart = await current();
      if (cart)
        open.querySelector("b").textContent = number.format(
          cart.items.reduce((sum, x) => sum + x.quantity, 0),
        );
    } catch {}
  }
  open.hidden = false;
  open.onclick = async () => {
    try {
      if (await current()) {
        location.assign(checkout);
        return;
      }
    } catch {}
    show();
  };
  dialog.querySelector(".dismiss").onclick = () => dialog.close();
  if (add) {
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
  window.addEventListener("storage", refresh);
  window.addEventListener("pageshow", refresh);
})();
