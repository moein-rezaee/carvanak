export const comments = () => [
  {
    body: "ارسال به شیراز چند روز طول می‌کشد؟",
    author: "سارا",
    avatar: "assets/comment-avatar.svg",
    answers: [],
  },
];
export const alerts = () => [
  {
    tone: "success",
    icon: "circle-check",
    name: "سفارش ارسال شد",
    body: "سفارش ۲۴۱ به پست تحویل داده شد.",
  },
  {
    tone: "info",
    icon: "messages-square",
    name: "پاسخ جدید پشتیبانی",
    body: "درخواست تغییر نشانی تأیید شد.",
  },
  {
    tone: "warning",
    icon: "clock",
    name: "موجودی رو به پایان",
    body: "تنها دو عدد کوله در انبار باقی مانده است.",
  },
  {
    tone: "danger",
    icon: "circle-alert",
    name: "خطای پرداخت",
    body: "پرداخت سفارش ۲۳۵ انجام نشد. وضعیت تراکنش را بررسی کنید.",
  },
];
export const folders = () => ["محصولات", "تجهیزات", "اسناد"];
export const files = () =>
  ["چادر", "کوله", "کفش", "قمقمه", "فانوس", "کیسه خواب"].map((name, i) => ({
    name,
    url: "assets/" + i + ".webp",
    alt: name,
    ext: "webp",
    size: [21668, 21822, 25102, 5828, 16058, 18706][i],
    folder: folders()[i % 2],
    type: "image",
  }));
function make(id, title, priority, body, unread = 1) {
  return {
    updated: id,
    id,
    title,
    priority,
    unread,
    text: "",
    reply: null,
    files: [],
    closed: false,
    messages: [{ body, time: "۱۰:۱۲", author: "مشتری" }],
  };
}
export function clients() {
  const rows = [
    {
      name: "سارا مهرابی",
      tickets: [
        make(
          241,
          "تغییر نشانی",
          "فوری",
          "سلام، امکان تغییر نشانی سفارش هست؟",
          0,
        ),
        make(235, "بازهٔ ارسال", "عادی", "چه ساعتی تحویل می‌دهید؟"),
      ],
    },
    {
      name: "امیر رضایی",
      tickets: [
        make(247, "پیگیری پرداخت", "فوری", "پرداخت من هنوز در انتظار است."),
        make(209, "فاکتور", "عادی", "فاکتور را دریافت کردم.", 0),
      ],
    },
    {
      name: "لاله کریمی",
      tickets: [make(228, "موجودی کالا", "عادی", "رنگ سبز موجود است؟")],
    },
  ];
  rows.at(-1).tickets[0].closed = true;
  return rows;
}
