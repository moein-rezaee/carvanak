export const labels = {
  images: "تصویر ردیف",
  search: "جست‌وجو",
  pagination: "صفحه‌بندی",
  size: "تعداد ردیف",
  sort: "مرتب‌سازی",
  multiSort: "مرتب‌سازی چندستونی",
  filters: "فیلتر ستون‌ها",
  resize: "تغییر عرض",
  reorder: "ترتیب ستون‌ها",
  hide: "مخفی کردن",
  pin: "ستون ثابت",
  sticky: "سرستون ثابت",
  density: "تراکم",
  persist: "ذخیرهٔ نمایش",
  details: "جزئیات",
  actions: "عملیات ردیف",
  bulk: "عملیات گروهی",
  csv: "خروجی CSV",
};
export const all = () => ({
  ...Object.fromEntries(Object.keys(labels).map((k) => [k, true])),
  selection: "multiple",
});
export const sizes = [5, 10, 25, 50];
export const defaults = {
  pagination: true,
  size: true,
  sort: true,
  search: true,
};
