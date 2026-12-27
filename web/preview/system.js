const roles = [
  ["primary", "اصلی", "ادامه", "bookmark"],
  ["secondary", "ثانویه", "پسندیدن", "heart"],
  ["accent", "تأکید", "پیشنهاد ویژه", "star"],
  ["success", "موفق", "پرداخت شده", "circle-check"],
  ["info", "اطلاع", "ارسال شده", "truck"],
  ["warning", "هشدار", "موجودی کم", "clock-3"],
  ["danger", "خطر", "لغو شده", "x"],
  ["default", "پیش‌فرض", "مرجوع شده", "rotate-ccw"],
  ["neutral", "خنثی", "پیش‌نویس", "clipboard-list"],
  ["disabled", "غیرفعال", "ناموجود", "package"],
];
const rolePanel = `<section class="box"><div class="between"><h2>رنگ‌های معنایی</h2><button class="btn outline" data-act="dark">${icon("moon", 17)}حالت تاریک</button></div>
<div class="roles">${roles.map(([tone, title, text, i]) => `<div class="role"><div class="row"><i style="background:var(--${tone})"></i><div><b>${title}</b><small lang="en" dir="ltr">${tone}</small></div></div><span class="pill" data-tone="${tone}">${icon(i, 15)}${text}</span></div>`).join("")}</div>
<div class="between controls-title"><h2>حالت‌های دکمه</h2><select aria-label="رنگ دکمه" id="tone">${roles.map(([tone, title]) => `<option value="${tone}">${title}</option>`).join("")}</select></div>
<div class="row variants">${[
  ["solid", "توپر"],
  ["soft", "ملایم"],
  ["outline", "خطی"],
  ["ghost", "بدون قاب"],
]
  .map(
    ([variant, text]) =>
      `<button class="btn" data-act="sample" data-variant="${variant}" data-tone="primary">${text}</button>`,
  )
  .join("")}<button class="btn" disabled>غیرفعال</button></div>
</section>`;
const colors = [
  ["soft", "زمینه"],
  ["bg", "سطح"],
  ["ink", "متن"],
  ["muted", "متن کمکی"],
  ["brand", "نیلی · رنگ اصلی"],
  ["coral", "بنفش · رنگ دوم"],
  ["accent", "زعفرانی · تأکید"],
];
app.innerHTML = `<nav class="between">${brand}<div class="row"><a href="controls.html">کنترل‌های تعاملی</a><a href="index.html">فروشگاه</a><a href="product.html">محصول</a><a href="admin.html">پیشخوان</a></div></nav>
<section class="box"><div class="between"><h1>سیستم طراحی کاروانک</h1><span class="pill">در انتظار تأیید</span></div><p>پیشنهاد پنل مدیریت · نمونهٔ رنگ روی کنترل‌های فعلی</p></section>
<section class="box"><h2>پالت رنگ</h2><div class="row">${colors.map(([k, n]) => `<div class="swatch"><i style="background:var(--${k})"></i><b>${n}</b><br><small dir="ltr">${getComputedStyle(document.body).getPropertyValue("--" + k)}</small></div>`).join("")}</div></section>
${rolePanel}<div class="grid"><section class="box"><h2>تایپوگرافی · پیدا</h2><div class="sample">سفر از همین‌جا شروع می‌شود</div><p>هوای خنک کوهستان و یک شب پرستاره در دامنهٔ دماوند.</p><br>${price(4890000)}<p><small>شناسهٔ کالا <bdi dir="ltr">ARV-204</bdi> · موجود در انبار</small></p></section>
<section class="box"><h2>کنترل‌ها و وضعیت‌ها</h2><div class="row controlset"><button class="btn primary" data-act="sample">${icon("plus")}افزودن</button><button class="btn outline" data-act="sample">پیش‌نمایش</button>${control("heart", "پسندیدن", "fav", "outline")}</div><div class="row"><button disabled class="btn">ناموجود</button><span class="pill" data-tone="info">${icon("truck", 16)}ارسال شده</span></div></section>
<section class="box"><h2>فرم و بازخورد</h2><label>نام کالا<input value="چادر آروان"></label><label>تعداد<input type="number" value="0" min="1" aria-invalid="true" aria-describedby="hint"></label><small class="error" id="hint">حداقل یک عدد انتخاب کنید.</small></section></div>
<section class="box"><h2>ترکیب اجزا</h2><div class="row"><a class="box card" href="product.html">${image(0, products[0][0])}<h3>${products[0][0]}</h3>${price(products[0][2])}</a><div class="spec"><p><b>اتم‌ها</b><br>دکمه، آیکون، برچسب و ورودی</p><p><b>ترکیب‌های کوچک</b><br>قیمت با واحد پول، جستجو و انتخاب تعداد</p><p><b>بخش‌های مستقل</b><br>کارت محصول، گالری، نمودار فروش و فهرست سفارش‌ها</p><small>گام فاصله ۴ پیکسل · شعاع کنترل ۱۳، کارت ۲۰ و پنجره ۲۶ پیکسل</small></div></div></section>`;
actions.sample = () =>
  show("پیش‌نمایش کنترل", "این پنجره با کلید Escape یا دکمهٔ بستن بسته می‌شود.");
actions.fav = (_, el) => {
  const v = el.getAttribute("aria-pressed") !== "true";
  el.setAttribute("aria-pressed", v);
  el.querySelector("svg").style.fill = v ? "var(--coral)" : "none";
};
document.querySelector("[type=number]").oninput = (e) => {
  const ok = e.target.value !== "" && e.target.validity.valid;
  e.target.setAttribute("aria-invalid", !ok);
  document.querySelector("#hint").hidden = ok;
};

actions.dark = (_, button) => {
  const dark = document.body.classList.toggle("dark");
  document.querySelectorAll(".swatch small").forEach((label, index) => {
    label.textContent = getComputedStyle(document.body).getPropertyValue("--" + colors[index][0]);
  });
  button.innerHTML =
    icon(dark ? "sun" : "moon", 17) + (dark ? "حالت روشن" : "حالت تاریک");
};
document.querySelector("#tone").onchange = (e) => {
  for (const b of document.querySelectorAll(".variants [data-variant]")) {
    b.dataset.tone = e.target.value;
    b.disabled = e.target.value === "disabled";
  }
};
