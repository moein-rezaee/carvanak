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
  open.hidden = false;
  open.onclick = show;
  dialog.querySelector(".dismiss").onclick = () => dialog.close();
  if (add) {
    const d = add.dataset;
    add.hidden = false;
    add.onclick = () =>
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
  }
  for (const a of document.querySelectorAll(".thumbs a"))
    a.onclick = (e) => {
      e.preventDefault();
      select(".gallery .photo img").src = a.href;
    };
  window.addEventListener("storage", load);
  load();
})();
