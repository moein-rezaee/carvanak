const sections = [
  ["layout-dashboard", "پیشخوان"],
  ["shopping-bag", "سفارش‌ها"],
  ["package", "محصولات"],
  ["users", "مشتریان"],
  ["ticket-percent", "تخفیف‌ها"],
  ["chart-no-axes-combined", "گزارش‌ها"],
  ["layers", "محتوا"],
  ["messages-square", "پشتیبانی"],
  ["settings", "تنظیمات"],
];
const periods = ["۷ روز گذشته", "۳۰ روز گذشته", "۹۰ روز گذشته"];
const states = ["در حال پردازش", "ارسال شده", "تحویل شده", "لغو شده"];
const clients = [
  "نگار احمدی",
  "علی رضایی",
  "مریم نادری",
  "رضا منصوری",
  "سارا کریمی",
  "امیر مرادی",
];
const orders = clients.map((user, i) => ({
  user,
  id: 1048 - i,
  item: [0, 1, 4, 2, 5, 3][i],
  status: [0, 1, 2, 0, 3, 1][i],
  time: ["۱۴:۳۲", "۱۳:۵۵", "۱۲:۴۰", "۱۰:۲۷", "۰۹:۴۶", "۰۸:۲۱"][i],
}));
let period = 0,
  filter = -1;
const data = [
  [
    128400000,
    86,
    42,
    1493023,
    [24, 30, 22, 10],
    [12, 17, 14, 23, 16, 20, 26.4],
  ],
  [
    542700000,
    374,
    182,
    1451070,
    [104, 132, 110, 28],
    [52, 68, 95, 71, 86, 78, 92.7],
  ],
  [
    1582400000,
    1062,
    534,
    1490019,
    [174, 286, 522, 80],
    [165, 215, 203, 251, 197, 269, 282.4],
  ],
];
const tones = ["info", "info", "success", "danger"];
const palette = [
  "var(--processing,#6ba5fa)",
  "var(--info)",
  "var(--success)",
  "var(--danger)",
];
const tileNames = [
  "فروش کل",
  "تعداد سفارش‌ها",
  "مشتریان جدید",
  "میانگین ارزش سفارش",
];
const tileIcons = ["wallet", "shopping-bag", "users", "credit-card"];
function curve(points) {
  let d = "M" + points[0].join(" ");
  points.slice(1).forEach(([x, y], i) => {
    let [a, b] = points[i],
      m = (x + a) / 2;
    d += ` C${m} ${b},${m} ${y},${x} ${y}`;
  });
  return d;
}
function spark(i) {
  const path = curve(
    [
      [4, 17, 10, 23, 18, 29, 25, 35],
      [12, 21, 14, 28, 21, 24, 16, 34],
      [32, 19, 23, 10, 21, 17, 14, 7],
      [7, 15, 12, 22, 10, 25, 23, 32],
    ][i].map((y, j) => [j * 12, 39 - y]),
  );
  return `<svg width="86" height="40" viewBox="-1 0 86 40"><defs><linearGradient id="sp${i}" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".2"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><path d="${path} L84 40 H0 Z" fill="url(#sp${i})"/><path d="${path}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`;
}
function stats() {
  const nums = data[period];
  return tileNames
    .map(
      (t, i) =>
        `<article class="box tile"><div class="between"><div class="row"><i>${icon(tileIcons[i], 19)}</i>${t}</div><span class="pill" data-tone="${i === 2 ? "danger" : "success"}">${icon(i === 2 ? "trending-down" : "trending-up", 15)}${fa(
          [
            [18.6, 12.4, 3.2, 5.5],
            [14, 9, 2, 4.6],
            [19, 8, 1, 10.2],
          ][period][i],
        )}٪</span></div><div class="between"><strong>${fa(nums[i])} ${i === 0 || i === 3 ? "<small>تومان</small>" : ""}</strong>${spark(i)}</div></article>`,
    )
    .join("");
}
function graph() {
  const current = data[period][5],
    max = [30, 120, 300][period],
    labels =
      period === 0
        ? ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"]
        : current.map(
            (_, j) =>
              "روز " + fa(1 + Math.round((j * [0, 29, 89][period]) / 6)),
          );
  const points = (arr) => arr.map((n, j) => [j * 100, 180 - (180 * n) / max]);
  const d = curve(points(current)),
    prev = curve(
      points(
        current.map((v, i) => v * [0.58, 0.65, 1.15, 0.62, 0.9, 0.72, 0.69][i]),
      ),
    );
  return `<div class="between"><h2>روند فروش</h2><small>میلیون تومان</small></div><div class="legend row"><span>دورهٔ جاری</span><span>دورهٔ قبل</span></div><div class="chart" dir="ltr">
 <div class="axis">${[4, 3, 2, 1, 0].map((x) => `<span>${fa((x * max) / 4)}</span>`).join("")}</div>
 <svg role="img" aria-label="فروش به میلیون تومان، ${current.map((n, i) => labels[i] + " " + fa(n)).join("، ")}" viewBox="0 -5 600 190" preserveAspectRatio="none">
 <defs><linearGradient id="area" x2="0" y2="1"><stop stop-color="var(--series,var(--brand))" stop-opacity=".23"/><stop offset="1" stop-color="var(--series,var(--brand))" stop-opacity=".015"/></linearGradient></defs>
 ${[0, 45, 90, 135, 180].map((y) => `<path d="M0 ${y}H600" stroke="var(--line)" stroke-dasharray="4 4"/>`).join("")}
 <path d="${prev}" stroke="var(--previous,#a3b3bd)" stroke-width="2" stroke-dasharray="6 6" fill="none"/>
 <path d="${d} V180 H0Z" fill="url(#area)"/><path d="${d}" fill="none" stroke="var(--series,var(--brand))" stroke-width="3.5"/>
 ${points(current)
   .map(
     ([x, y], i) =>
       `<circle cx="${x}" cy="${y}" r="4.5" stroke="var(--series,var(--brand))" stroke-width="3" fill="var(--bg)"><title>${labels[i]} · ${fa(current[i])} میلیون تومان</title></circle>`,
   )
   .join("")}</svg>
 <div class="ticks">${labels.map((x) => `<span>${x}</span>`).join("")}</div></div>`;
}
function breakdown() {
  const counts = data[period][4],
    total = data[period][1];
  let deg = 0;
  const segments = counts.map((n, i) => {
    const a = deg;
    deg += (360 * n) / total;
    return (
      palette[i] +
      " " +
      a +
      "deg " +
      (deg - 2) +
      "deg, var(--bg) " +
      (deg - 2) +
      "deg " +
      deg +
      "deg"
    );
  });
  return `<h2>وضعیت سفارش‌ها</h2><div class="distribution"><div class="ring" style="background:conic-gradient(${segments.join(",")})"><div><b>${fa(total)}</b><small>سفارش</small></div></div><div class="stateList">${states.map((s, i) => `<div class="between"><span><i style="background:${palette[i]}"></i>${s}</span><b>${fa(counts[i])}</b></div>`).join("")}</div></div>`;
}
const badge = (i) =>
  `<span class="pill" data-tone="${tones[i]}">${icon(["clock-3", "truck", "circle-check", "x"][i], 14)}${states[i]}</span>`;
function rows(arr = orders) {
  return arr
    .map(
      (o) =>
        `<tr><td><button data-act="order:${o.id}">#${fa(o.id)}</button></td><td>${o.user}</td><td class="row">${image(o.item)}${products[o.item][0]}</td><td>${fa(products[o.item][2])}</td><td>${badge(o.status)}</td><td>${o.time}</td><td>${control("chevron-left", "نمایش سفارش " + o.id, "order:" + o.id)}</td></tr>`,
    )
    .join("");
}
function draw() {
  document.querySelector(".tiles").innerHTML = stats();
  document.querySelector(".trend").innerHTML = graph();
  document.querySelector(".split").innerHTML = breakdown();
}
app.innerHTML = `<div class="shell"><aside>${brand}<small>مدیریت فروشگاه</small>${sections.map(([ic, n], i) => `${i === 6 ? "<small>ابزارها</small>" : ""}<button data-act="section:${i}">${icon(ic, 19)}${n}${i === 1 ? "<b>۲۴</b>" : ""}</button>`).join("")}<a class="btn outline" href="index.html">${icon("store", 19)}مشاهدهٔ فروشگاه ${icon("arrow-up-left", 17)}</a></aside>
<div class="workspace"><header class="between"><div class="row">${control("menu", "منو", "side", "hamburger")}<button class="quick" data-act="search">${icon("search", 19)}جستجو در پنل… <kbd>⌘ K</kbd></button></div><div class="row tools">${control("moon", "تغییر پوسته", "theme")}${control("bell", "اعلان‌ها", "alerts", "alerts")}<button class="profile" data-act="profile"><b>م ر</b><span>معین رضایی<small>مدیر فروشگاه</small></span>${icon("chevron-down", 16)}</button></div></header>
<main><div class="between intro"><div><h1>پیشخوان فروشگاه</h1><p class="sub">خوش آمدی، معین! اینجا خلاصهٔ عملکرد فروشگاهت را می‌بینی.</p></div><div class="row"><label class="btn outline">${icon("calendar-days", 18)}<select aria-label="بازه گزارش">${periods.map((x) => `<option>${x}</option>`).join("")}</select>${icon("chevron-down", 16)}</label><button class="btn" data-tone="primary" data-act="report">${icon("download", 18)}دریافت گزارش</button></div></div>
<section class="tiles"></section><section class="charts"><article class="box trend"></article><article class="box split"></article></section>
<section class="box latest" id="orders"><div class="between"><h2>آخرین سفارش‌ها</h2><button class="btn outline" data-act="filter">${icon("list-filter", 17)}<span id="filter">همهٔ وضعیت‌ها</span>${icon("chevron-down", 14)}</button></div><div class="scroll"><table><thead><tr>${["سفارش", "مشتری", "محصول", "مبلغ (تومان)", "وضعیت", "ساعت", ""].map((n) => `<th>${n}</th>`).join("")}</tr></thead><tbody>${rows()}</tbody></table></div></section><footer>پیش‌نمایش کاروانک · تمام داده‌ها آزمایشی هستند.</footer></main></div></div>`;
draw();
document.querySelector("select").onchange = (e) => {
  period = e.target.selectedIndex;
  draw();
};
function searchResults(q) {
  document.querySelector("#hits").innerHTML =
    orders
      .filter((o) =>
        (o.user + o.id + fa(o.id) + products[o.item][0]).includes(q),
      )
      .map(
        (o) =>
          `<button class="line" data-act="order:${o.id}">#${fa(o.id)} · ${o.user} ${badge(o.status)}</button>`,
      )
      .join("") || "موردی پیدا نشد.";
}
Object.assign(actions, {
  search: () => {
    show(
      "جستجوی سفارش‌ها",
      '<input class="box" id="query" placeholder="نام، محصول یا شماره سفارش" aria-label="جستجو"><div id="hits"></div>',
    );
    searchResults("");
    const q = document.querySelector("#query");
    q.focus();
    q.oninput = () => searchResults(q.value.trim());
  },
  order: (v) => {
    const o = orders.find((o) => o.id === +v);
    show(
      "سفارش #" + fa(o.id),
      `<div class="between">${o.user}${badge(o.status)}</div><a class="line" href="product.html?id=${o.item}">${image(o.item)}<div>${products[o.item][0]}<br>${price(products[o.item][2])}</div></a>`,
    );
  },
  side: () => show("مدیریت فروشگاه", document.querySelector("aside").innerHTML),
  section: (v) => {
    modal.close();
    if (+v === 0) window.scrollTo(0, 0);
    else if (+v === 1 || +v === 5)
      document.querySelector(+v === 1 ? ".latest" : ".charts").scrollIntoView();
    else if (+v === 2)
      show(
        "محصولات",
        products
          .map(
            (p, i) =>
              `<a class="line" href="product.html?id=${i}">${image(i)}${p[0]}</a>`,
          )
          .join(""),
      );
    else if (+v === 3)
      show(
        "مشتریان اخیر",
        clients.map((n) => `<div class="line">${n}</div>`).join(""),
      );
    else
      show(
        sections[v][1],
        "در این نمونه فقط پیشخوان و جزئیات سفارش‌ها قابل بررسی است.",
      );
  },
  filter: () =>
    show(
      "فیلتر وضعیت",
      ["همهٔ وضعیت‌ها", ...states]
        .map(
          (n, i) =>
            `<button class="line" data-act="apply:${i - 1}">${n}${i - 1 === filter ? icon("check") : ""}</button>`,
        )
        .join(""),
    ),
  apply: (v) => {
    filter = +v;
    document.querySelector("#filter").textContent =
      states[filter] || "همهٔ وضعیت‌ها";
    document.querySelector("tbody").innerHTML = rows(
      orders.filter((o) => filter < 0 || o.status === filter),
    );
    modal.close();
  },
  theme: (_, e) => {
    e.innerHTML = icon(document.body.classList.toggle("dark") ? "sun" : "moon");
  },
  profile: () =>
    show(
      "معین رضایی",
      'مدیر فروشگاه · حساب نمایشی<a class="line" href="index.html">مشاهدهٔ فروشگاه</a>',
    ),
  alerts: () =>
    show(
      "اعلان‌ها",
      '<div class="alert" data-tone="warning">موجودی فانوس هیرکان به ۲ عدد رسیده است.</div><button class="line" data-act="order:1048">سفارش جدید نگار احمدی دریافت شد.</button>',
    ),
  report: () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob(
        [
          "\uFEFF" +
            tileNames.join(",") +
            "\n" +
            data[period].slice(0, 4).join(","),
        ],
        { type: "text/csv;charset=utf-8" },
      ),
    );
    a.download = "demo-" + period + "-report.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
});
document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === "k") {
    e.preventDefault();
    actions.search();
  }
});
