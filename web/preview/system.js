const colors = [
  ["brand", "فیروزهٔ تیره"],
  ["deep", "سبز عمیق"],
  ["ink", "متن اصلی"],
  ["muted", "متن فرعی"],
  ["accent", "سفالی"],
  ["tint", "سبز روشن"],
  ["peach", "هلویی"],
];
app.innerHTML = `<nav class="between">${brand}<div class="row"><a href="index.html">فروشگاه</a><a href="product.html">محصول</a><a href="admin.html">پیشخوان</a></div></nav>
<section class="box"><div class="between"><h1>سیستم طراحی کاروانک</h1><span class="pill">نسخهٔ آزمایشی ۰٫۱</span></div><p>پایه‌های مشترک فروشگاه و پنل مدیریت</p></section>
<section class="box"><h2>پالت رنگ</h2><div class="row">${colors.map(([k, n]) => `<div class="swatch"><i style="background:var(--${k})"></i><b>${n}</b><br><small dir="ltr">${getComputedStyle(document.documentElement).getPropertyValue("--" + k)}</small></div>`).join("")}</div></section>
<div class="grid"><section class="box"><h2>تایپوگرافی · پیدا</h2><div class="sample">سفر از همین‌جا شروع می‌شود</div><p>هوای خنک کوهستان و یک شب پرستاره در دامنهٔ دماوند.</p><br>${price(4890000)}<p><small>شناسهٔ کالا <bdi dir="ltr">ARV-204</bdi> · موجود در انبار</small></p></section>
<section class="box"><h2>کنترل‌ها و وضعیت‌ها</h2><div class="row controlset"><button class="btn primary" data-act="sample">${icon("plus")}افزودن</button><button class="btn outline" data-act="sample">پیش‌نمایش</button>${control("heart", "پسندیدن", "fav", "outline")}</div><div class="row"><button disabled class="btn">ناموجود</button><span class="pill">${icon("check", 16)}ارسال شده</span></div></section>
<section class="box"><h2>فرم و بازخورد</h2><label>نام کالا<input value="چادر آروان"></label><label>تعداد<input type="number" value="0" min="1" aria-invalid="true" aria-describedby="hint"></label><small class="error" id="hint">حداقل یک عدد انتخاب کنید.</small></section></div>
<section class="box"><h2>ترکیب اجزا</h2><div class="row"><a class="box card" href="product.html">${image(0, products[0][0])}<h3>${products[0][0]}</h3>${price(products[0][2])}</a><div class="spec"><p><b>اتم‌ها</b><br>دکمه، آیکون، برچسب و ورودی</p><p><b>ترکیب‌های کوچک</b><br>قیمت با واحد پول، جستجو و انتخاب تعداد</p><p><b>بخش‌های مستقل</b><br>کارت محصول، گالری، نمودار فروش و فهرست سفارش‌ها</p><small>گام فاصله ۴ پیکسل · شعاع کنترل ۱۳، کارت ۲۰ و پنجره ۲۶ پیکسل</small></div></div></section>`;
actions.sample = () =>
  show("پیش‌نمایش کنترل", "این پنجره با کلید Escape یا دکمهٔ بستن بسته می‌شود.");
actions.fav = (_, el) => {
  const v = el.getAttribute("aria-pressed") !== "true";
  el.setAttribute("aria-pressed", v);
  el.querySelector("svg").style.fill = v ? "#f4b599" : "none";
};
document.querySelector("[type=number]").oninput = (e) => {
  const ok = e.target.value !== "" && e.target.validity.valid;
  e.target.setAttribute("aria-invalid", !ok);
  document.querySelector("#hint").hidden = ok;
};
