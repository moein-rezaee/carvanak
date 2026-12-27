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
const groups = [
  [
    "table",
    "جدول",
    "در کشوی «نمایش» با چک‌باکس کنار نام هر ستون، نمایش آن را تغییر دهید. یک ستون باید باقی بماند. تراکم، ترتیب و ثابت‌کردن در کشوی «نمایش» هستند. سرستون را برای ترتیب صعودی، نزولی یا حذف ترتیب بزنید. با نگه‌داشتن Shift و کلیک روی سرستون، ستون بعدی را اضافه کنید. عدد کنار فلش اولویت است.",
  ],
  [
    "button",
    "دکمه",
    "یک اقدام اصلی در هر گروه. دکمهٔ آیکونی مربع و هم‌ارتفاع دکمهٔ متنی باشد.",
  ],
  [
    "date",
    "تاریخ",
    "ابتدا و انتهای بازه برچسب جدا دارند. پایان پیش از شروع مجاز نیست.",
  ],
  [
    "field",
    "ورودی متن",
    "برچسب پایدار بالای ورودی و راهنما زیر آن باشد. تغییر زمینه و رنگ برچسب، فوکوس را نشان می‌دهد.",
  ],
  [
    "select",
    "کمبوباکس",
    "عرض فهرست برابر کنترل است. با کلیدهای جهت حرکت کنید، با Enter انتخاب و با Escape ببندید.",
  ],
  [
    "choice",
    "انتخاب",
    "سوییچ برای تغییر فوری، چک‌باکس برای انتخاب مستقل و رادیو برای یک گزینه از گروه است.",
  ],
  [
    "validation",
    "اعتبارسنجی",
    "خطای قابل اصلاح کنار همان فیلد قرار می‌گیرد. خطا فقط با رنگ منتقل نمی‌شود.",
  ],
  [
    "badge",
    "نشان",
    "وضعیت را با عبارت کوتاه بنویسید. حذف برچسب باید نام دسترس‌پذیر داشته باشد.",
  ],
  [
    "notice",
    "پیام",
    "اخطار پایدار نزدیک موضوع، تأیید گذرا پس از موفقیت نمایش داده شود.",
  ],
  [
    "loading",
    "بارگذاری",
    "در جدول اسکلتون ردیف و در کارت اسکلتون تصویر، عنوان، مشخصات و عملیات را نشان دهید. وضعیت انتظار را فقط برای صفحه‌خوان اعلام کنید.",
  ],
  [
    "empty",
    "نتیجهٔ خالی",
    "زیر تصویر برداری، علت نبود نتیجه و راه رفع فیلتر را بنویسید. در خطای دریافت، پیام کوتاه و دکمهٔ «تلاش مجدد» وسط‌چین با عرض محتوا باشد.",
  ],
  [
    "overlay",
    "پنجره و کشو",
    "کشو برای تنظیمات زمینه‌ای و پنجره برای تصمیم کوتاه است. پس از بستن، فوکوس به آغازگر برگردد.",
  ],
  [
    "dropdown",
    "منوی عملیات",
    "عملیات کم‌کاربرد را گروه‌بندی کنید. نام و میانبر به حرکت ماوس وابسته نباشند.",
  ],
  [
    "tabs",
    "زبانه و آکاردئون",
    "زبانه‌ها عرض برابر دارند. عنوان آکاردئون سرتاسر قابل کلیک است و فلش وضعیت باز را نشان می‌دهد. در حالت باز، عنوان و بدنه یک سطح پیوسته با دو شدت رنگ نیلی دارند. متن بدنه کمی تو‌رفته است و خط جداکننده ندارد.",
  ],
  [
    "pages",
    "صفحه‌بندی",
    "در فارسی ابتدا و قبل به راست اشاره می‌کنند. اعداد وسط‌چین و گزینهٔ جاری بدون تیک است.",
  ],
  ["path", "مسیر", "از ریشه تا صفحهٔ جاری حرکت کنید. آخرین بخش لینک نیست."],
  [
    "sidebar",
    "ناوبری",
    "مسیر جاری از هاور قابل تشخیص باشد. زیرگروه‌ها در فارسی از راست تراز شوند.",
  ],
];
app.innerHTML = `<nav class="between"><strong>راهنمای طراحی کاروانک</strong><a href="controls.html">آزمایشگاه کنترل‌ها</a></nav>
<section class="box"><h1>طراحی رابط فارسی</h1><p>پیدا · متن کنترل ۱۳ تا ۱۴ پیکسل · فاصلهٔ درون گروه ۴ تا ۸ و بین گروه‌ها ۱۲ تا ۱۶ پیکسل</p>
<p>ارتفاع کوچک، عادی و بزرگ به‌ترتیب ۳۲، ۳۶ و ۴۰ پیکسل است. در هر ردیف، لبه‌های کنترل‌ها با حداکثر یک پیکسل اختلاف هم‌تراز باشند. عنوان، راهنما و خطا ردیف جدا دارند. در عرض کم، گروه کامل به خط بعد می‌رود.</p>
<p>نیلی برای اقدام اصلی، زعفرانی برای انتخاب و تأکید، بنفش برای اطلاعات مکمل است. موفقیت، هشدار و خطا معنای مستقل دارند. حداقل کنتراست متن عادی ۴٫۵ به ۱ و نشانه‌های ضروری ۳ به ۱ است.</p></section>
<section class="box"><h2>پالت رنگ</h2><div class="row">${colors.map(([k, n]) => `<div class="swatch"><i style="background:var(--${k})"></i><b>${n}</b><br><small dir="ltr">${getComputedStyle(document.body).getPropertyValue("--" + k)}</small></div>`).join("")}</div></section>
${rolePanel}
<section class="box"><h2>رفتار و کاربرد ۱۷ گروه</h2><div class="guide-index">${groups.map(([id, title, rule]) => `<a href="controls.html#${id}"><strong>${title}</strong><span>${rule}</span></a>`).join("")}</div></section>`;
actions.sample = () =>
  show("پیش‌نمایش کنترل", "این پنجره با کلید Escape یا دکمهٔ بستن بسته می‌شود.");
actions.dark = (_, button) => {
  const dark = document.body.classList.toggle("dark");
  document.querySelectorAll(".swatch small").forEach((label, index) => {
    label.textContent = getComputedStyle(document.body).getPropertyValue(
      "--" + colors[index][0],
    );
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
