// Stable operation keys. Labels can change without changing intent.
export const operations = {
  create: { label: "ایجاد", tone: "success", icon: "plus" },
  save: { label: "ذخیره", tone: "success", icon: "check" },
  approve: { label: "تأیید", tone: "success", icon: "check" },
  view: { label: "مشاهده", tone: "info", icon: "eye" },
  edit: { label: "ویرایش", tone: "warning", icon: "pencil" },
  reject: { label: "رد", tone: "danger", icon: "x" },
  delete: { label: "حذف", tone: "danger", icon: "trash" },
  favorite: { label: "نشان‌کردن", tone: "accent", icon: "star" },
  cancel: { label: "انصراف", tone: "neutral", icon: "x" },
};

export const messages = {
  success: "تغییرات ذخیره شد.",
  info: "گزارش آمادهٔ دریافت است.",
  warning: "تنها دو عدد از این کالا باقی مانده است.",
  danger: "ذخیره انجام نشد. دوباره تلاش کنید.",
};
