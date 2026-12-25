const detail = document.body.dataset.page === "product";
const get = (k) => {
  try {
    const values = JSON.parse(localStorage.getItem("preview-" + k));
    if (!Array.isArray(values)) return [];
    const validID = (i) => Number.isInteger(i) && i >= 0 && i < products.length;
    return k === "likes"
      ? values.filter(validID)
      : values.filter(
          (v) =>
            v &&
            validID(v.id) &&
            [0, 1].includes(v.color) &&
            Number.isSafeInteger(v.qty) &&
            v.qty > 0,
        );
  } catch {
    return [];
  }
};
const save = (k, v) => {
  try {
    localStorage.setItem("preview-" + k, JSON.stringify(v));
  } catch {}
};
let likes = get("likes"),
  cart = get("cart"),
  qty = 1,
  color = 0;
const link = (i) => "product.html?id=" + i;
const id = products.findIndex(
  (_, i) => String(i) === new URLSearchParams(location.search).get("id"),
);
const current = id < 0 ? 0 : id;
const [name, category, cost, old, rating] = products[current];
const catIcons = [
  "tent",
  "backpack",
  "footprints",
  "bottle-wine",
  "lamp",
  "bed-double",
];
const categories = products
  .map(
    (p, i) =>
      `<button data-act="category:${i}">${icon(catIcons[i], 24)}${p[1]}</button>`,
  )
  .join("");
const nav = `<div class="strip row">${icon("truck", 18)}ارسال رایگان برای خریدهای بالای ۳ میلیون تومان</div>
<header><div class="wrap between top"><div class="row">${control("menu", "فهرست", "menu", "mobile")}${brand}</div>
<form role="search" class="row" id="search">${icon("search")}<input type="search" aria-label="جستجوی کالا" placeholder="جستجو در تجهیزات سفر و کمپینگ…"><kbd>⌘ K</kbd></form>
<div class="row controls">${control("user-round", "حساب کاربری", "account")}${control("heart", "علاقه‌مندی‌ها", "likes")}
<button class="btn outline bag" data-act="cart" aria-label="سبد خرید">${icon("shopping-bag")}<span>سبد خرید</span><b id="count"></b></button></div></div>
<nav class="wrap between"><div class="row links"><button data-act="menu">${icon("layout-grid", 18)}دسته‌بندی کالاها ${icon("chevron-down", 16)}</button><a href="index.html#offers">${icon("flame", 18)}پیشنهادهای ویژه</a><button data-act="new">تازه‌رسیده‌ها</button><button data-act="guide">راهنمای خرید</button><button data-act="about">درباره ما</button></div>
<a class="row sub" href="admin.html">${icon("layout-dashboard", 17)}پنل مدیریت</a></nav></header>`;
const heart = (i) =>
  control(
    "heart",
    "پسندیدن " + products[i][0],
    "like:" + i,
    "like" + (likes.includes(i) ? " liked" : ""),
  );
const discount = (a, b) =>
  `<b class="off">${fa(Math.round((1 - a / b) * 100))}٪</b>`;
const cards = (indices) =>
  `<div class="cards">${indices
    .map((i) => {
      const [n, c, p, b, r] = products[i];
      return `<article class="card"><div class="between">${discount(p, b)}${heart(i)}</div><a href="${link(i)}">${image(i, n)}<div class="between sub">${c}<span class="row score">${icon("star", 15)}${r}</span></div><h3>${n}</h3><div class="money"><del>${fa(b)}</del>${price(p)}</div></a></article>`;
    })
    .join("")}</div>`;
const home = `<section class="hero"><div><div class="eyebrow row">${icon("mountain", 24)} مجموعهٔ سفر و کمپینگ</div><h1>خانه‌ات را به دل <em>کوه</em> ببر</h1><p>برای شب‌های پرستاره، از چادر تا کیسه‌خواب</p><a class="btn primary" data-tone="primary" href="product.html">دیدن چادر آروان ${icon("arrow-left")}</a></div></section>
<section class="cats" aria-label="دسته‌بندی محصولات">${categories}</section>
<section id="offers"><div class="between heading"><h2 class="row">${icon("flame", 27)}پیشنهادهای ویژه</h2><button class="more" data-act="all">مشاهدهٔ همه ${icon("chevron-left", 17)}</button></div>${cards([1, 0, 2, 4, 3, 5])}</section>`;
const options = [
  ["نارنجی", "#e67831"],
  ["سبز زیتونی", "#778357"],
];
const gallery = () =>
  (current ? [current] : color ? [8] : [0, 6, 7])
    .map(
      (j, i) =>
        `<button class="thumb" aria-label="تصویر ${fa(i + 1)}" aria-pressed="${!i}" data-act="pic:${j}">${image(j)}</button>`,
    )
    .join("");
const specs = [
  [
    "ظرفیت",
    "۲ نفر",
    "وزن",
    "۲٫۴ کیلوگرم",
    "جنس رویه",
    "پلی‌استر ضدآب",
    "ابعاد",
    "۲۱۰ × ۱۴۰ × ۱۱۰ سانتی‌متر",
  ],
  ["ظرفیت", "۴۵ لیتر", "جنس", "نایلون", "رنگ", "سبز", "وزن", "۱٫۳ کیلوگرم"],
  ["جنس", "جیر", "رنگ", "خاکی", "زیره", "لاستیک", "اندازه", "۴۲"],
  ["ظرفیت", "۱ لیتر", "جنس", "استیل", "رنگ", "زیتونی", "دسته", "دارد"],
  ["منبع انرژی", "باتری", "نوع نور", "گرم", "رنگ", "برنجی", "دسته", "دارد"],
  ["جنس", "الیاف", "رنگ", "سبزآبی", "ظرفیت", "یک نفر", "کیف حمل", "دارد"],
][current];
const product = `<nav class="crumb row"><a href="index.html">خانه</a>${icon("chevron-left", 15)}<button data-act="category:${current}">${category}</button>${icon("chevron-left", 15)}<span>${name}</span></nav>
<section class="detail">
<div class="gallery"><div class="between">${heart(current)}${control("expand", "بزرگ‌نمایی", "zoom")}</div>
<button id="photo" data-act="zoom" aria-label="نمایش عکس بزرگ">${image(current, name)}</button><div class="row thumbs">${gallery()}</div></div>
<div class="info"><span class="sub">${category}</span><h1>${name}</h1>
<div class="row score">${icon("star", 18)} ${rating} <a href="#reviews">(${fa(48 - current)} دیدگاه)</a><i></i><span>${fa(93 - current)}٪ پیشنهاد خریداران</span></div>
${current ? "" : `<div class="colors"><b>رنگ انتخابی <span id="color">نارنجی</span></b><div class="row">${options.map(([n, c], i) => `<button aria-pressed="${!i}" data-act="color:${i}"><i style="background:${c}"></i>${n}</button>`).join("")}</div></div>`}
<h3>ویژگی‌های محصول</h3><dl>${[0, 2, 4, 6].map((i) => `<div><dt>${specs[i]}</dt><dd>${specs[i + 1]}</dd></div>`).join("")}</dl>
<a class="more row" href="#spec">توضیحات و مشخصات ${icon("chevron-down", 17)}</a></div>
<aside class="box purchase"><div class="between"><b>فروشنده</b><span class="row">${icon("badge-check", 18)} کاروانک</span></div>
<div class="benefits">${[
  ["package-check", "موجود در انبار", "success"],
  ["truck", cost >= 3000000 ? "ارسال رایگان" : "ارسال از فردا", "info"],
  ["shield-check", "ضمانت اصالت کالا"],
  ["rotate-ccw", "۷ روز فرصت بازگشت"],
]
  .map(
    ([i, v, tone = "default"]) =>
      `<div class="row" data-tone="${tone}">${icon(i, 19)}${v}</div>`,
  )
  .join("")}</div>
<div class="between"><b>تعداد</b><div class="stepper row">${control("plus", "افزایش تعداد", "plus")}<b id="qty" aria-live="polite">۱</b>${control("minus", "کاهش تعداد", "minus")}</div></div>
<div class="alert" data-tone="warning" id="limit" hidden>${icon("circle-help", 16)}حداکثر ۱۰ عدد در هر انتخاب</div><div class="money"><div>${discount(cost, old)} <del id="was">${fa(old)}</del></div><span id="total">${price(cost)}</span></div><button class="btn primary" data-tone="primary" data-act="add">${icon("shopping-bag")}افزودن به سبد خرید</button></aside></section>
<section class="box description" id="spec"><h2>معرفی محصول</h2><p>${current ? name + " برای سفرهای طبیعت‌گردی طراحی شده است. پیش از خرید، مشخصات بالا را با نیازهای سفر خود مقایسه کنید." : "چادر دو نفرهٔ آروان با تیرک‌های متقاطع و فضای خواب ۲۱۰ در ۱۴۰ سانتی‌متر برای سفرهای دونفره طراحی شده است. وزن ۲٫۴ کیلوگرمی آن را هنگام تقسیم بار بین دو کوله در نظر بگیرید."}</p>
<details id="reviews"><summary>دیدگاه خریداران · ${rating} از ۵</summary><p>سارا · خریدار<br>به‌موقع رسید و رنگش دقیقاً مثل عکس بود.</p></details></section>
<div class="heading"><h2>همراهان دیگر سفر</h2></div>${cards([0, 1, 2, 3, 4, 5].filter((i) => i !== current))}`;
app.innerHTML =
  nav +
  `<main class="wrap">${detail ? product : home}</main><footer class="wrap between">${brand}<small>نسخهٔ نمایشی · خرید واقعی انجام نمی‌شود</small><a href="admin.html">پنل مدیریت</a></footer>`;
if (detail) {
  const bar = document.createElement("div");
  bar.className = "mobileBuy";
  bar.innerHTML =
    '<button data-act="add" class="btn primary" data-tone="primary">' +
    icon("shopping-bag", 18) +
    'افزودن به سبد خرید</button><span id="mobileTotal">' +
    price(cost) +
    "</span>";
  app.append(bar);
}
if (detail) document.title = name + " | کاروانک";
const results = (title, ids) =>
  show(
    title,
    ids
      .map(
        (i) =>
          `<a class="line" href="${link(i)}">${image(i)}<div>${products[i][0]}<br>${price(products[i][2])}</div></a>`,
      )
      .join("") || "موردی پیدا نشد.",
  );
const search = document.querySelector("#search");
search.onsubmit = (e) => {
  e.preventDefault();
  const q = search
    .querySelector("input")
    .value.trim()
    .replaceAll("ي", "ی")
    .replaceAll("ك", "ک");
  results(
    "نتیجهٔ جستجو",
    products.flatMap((p, i) =>
      p.slice(0, 2).join(" ").includes(q) ? [i] : [],
    ),
  );
};
document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === "k") {
    e.preventDefault();
    search.querySelector("input").focus();
  }
});
function update() {
  document.querySelector("#count").textContent = fa(
    cart.reduce((s, x) => s + x.qty, 0),
  );
  save("cart", cart);
}
function quantity(n) {
  qty = Math.min(10, Math.max(1, n));
  document.querySelector('[data-act="minus"]').disabled = qty === 1;
  document.querySelector('[data-act="plus"]').disabled = qty === 10;
  document.querySelector("#limit").hidden = qty !== 10;
  document.querySelector("#qty").textContent = fa(qty);
  document.querySelector("#mobileTotal").innerHTML = document.querySelector(
    "#total",
  ).innerHTML = price(cost * qty);
  document.querySelector("#was").textContent = fa(old * qty);
}
Object.assign(actions, {
  account: () =>
    show(
      "حساب کاربری",
      '<button class="line" data-act="likes">علاقه‌مندی‌های من</button><a class="line" href="admin.html">مشاهدهٔ پنل مدیریت</a>',
    ),
  about: () =>
    show(
      "دربارهٔ کاروانک",
      "این فروشگاه نمونه برای بررسی طراحی فارسی کاروانک ساخته شده است.",
    ),
  guide: () =>
    show(
      "راهنمای خرید",
      "محصول را انتخاب کنید، رنگ و تعداد را مشخص کنید و به سبد بیفزایید. پرداخت در این نمونه فعال نیست.",
    ),
  all: () => results("همهٔ محصولات", [0, 1, 2, 3, 4, 5]),
  new: () => results("تازه‌رسیده‌ها", [5, 3, 1]),
  category: (i) => results(products[i][1], [+i]),
  menu: () =>
    show(
      "دسته‌بندی کالاها",
      `<div class="menu">${categories}</div><a class="line" href="admin.html">پنل مدیریت</a>`,
    ),
  likes: () => results("علاقه‌مندی‌ها", likes),
  like: (v, e) => {
    const i = +v;
    likes = likes.includes(i) ? likes.filter((x) => x !== i) : [...likes, i];
    save("likes", likes);
    e.classList.toggle("liked", likes.includes(i));
    e.setAttribute("aria-pressed", likes.includes(i));
    notice(
      likes.includes(i)
        ? "به علاقه‌مندی‌ها اضافه شد"
        : "از علاقه‌مندی‌ها حذف شد",
      likes.includes(i) ? "success" : "neutral",
    );
  },
  pic: (i, e) => {
    document.querySelector("#photo img").src = "assets/" + i + ".webp";
    document
      .querySelectorAll(".thumb")
      .forEach((t) => t.setAttribute("aria-pressed", t === e));
  },
  color: (v, e) => {
    color = +v;
    document
      .querySelectorAll(".colors button")
      .forEach((t) => t.setAttribute("aria-pressed", t === e));
    document.querySelector("#color").textContent = options[color][0];
    document.querySelector(".thumbs").innerHTML = gallery();
    document.querySelector(".thumb").click();
  },
  zoom: () =>
    show(
      name,
      `<img class="zoom" src="${document.querySelector("#photo img").getAttribute("src")}" alt="${name}">`,
    ),
  plus: () => quantity(qty + 1),
  minus: () => quantity(qty - 1),
  add: () => {
    let x = cart.find((x) => x.id === current && x.color === color);
    if (x) x.qty += qty;
    else cart.push({ id: current, color, qty });
    update();
    actions.cart();
  },
  remove: (i) => {
    cart.splice(+i, 1);
    update();
    actions.cart();
  },
  cart: () =>
    show(
      "سبد خرید",
      cart.length
        ? cart
            .map(
              ({ id, color, qty }, i) =>
                `<div class="line">${image(color ? 8 : id)}<div>${products[id][0]}<br><small>${id ? "" : options[color][0] + " · "}${fa(qty)} عدد</small><br>${price(products[id][2] * qty)}</div>${control("x", "حذف", "remove:" + i)}</div>`,
            )
            .join("") +
            `<div class="between">جمع سبد ${price(cart.reduce((s, x) => s + products[x.id][2] * x.qty, 0))}</div><div class="alert" data-tone="info">${icon("circle-help", 18)}سبد آزمایشی است و پرداخت انجام نمی‌شود.</div>`
        : "سبد خرید شما خالی است.",
    ),
});
update();

if (detail) quantity(1);
