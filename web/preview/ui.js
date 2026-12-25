// Standalone visual prototype. All records and interactions are local demo data.
const app = document.querySelector("#app"),
  modal = document.querySelector("#modal"),
  toast = document.querySelector("#toast");
const fa = (n) => n.toLocaleString("fa-IR");
const icon = (name, size = 21) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">${icons[name]}</svg>`;
const control = (name, label, action, extra = "") =>
  `<button class="icon ${extra}" title="${label}" aria-label="${label}" data-act="${action}">${icon(name)}</button>`;
const brand = `<a class="brand" href="index.html"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" d="M3 39V24Q3 10 24 2Q45 10 45 24V39Q45 44 40 44H8Q3 44 3 39Z"/><circle cx="31" cy="16" r="4" fill="var(--accent)"/><path d="M9 35L20 18L31 35M24 35L32 24L39 35" fill="none" stroke="white" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/></svg>کاروانک</a>`;
let timer;
function notice(text, tone = "info") {
  clearTimeout(timer);
  toast.dataset.tone = tone;
  toast.innerHTML = icon(tone === "success" ? "circle-check" : "bell", 18);
  toast.append(text);
  timer = setTimeout(() => (toast.textContent = ""), 2600);
}
function show(title, html) {
  modal.innerHTML = `<div class="between"><h2>${title}</h2>${control("x", "بستن", "close")}</div>${html}`;
  if (!modal.open) modal.showModal();
}
const products = [
  ["چادر دو نفره آلپاین مدل آروان", "چادر و سرپناه", 4890000, 5750000, "۴٫۹"],
  ["کوله‌پشتی ۴۵ لیتری زاگرس", "کوله‌پشتی", 3280000, 4100000, "۴٫۸"],
  ["کفش کوه‌پیمایی مدل دماوند", "کفش کوهنوردی", 3960000, 4500000, "۴٫۷"],
  ["فلاسک استیل یک لیتری ارس", "ظروف سفر", 1190000, 1400000, "۴٫۸"],
  ["فانوس شارژی مدل هیرکان", "روشنایی", 1530000, 1800000, "۴٫۶"],
  ["کیسه‌خواب الیافی مدل سهند", "تجهیزات خواب", 2760000, 3450000, "۴٫۹"],
];
const image = (i, alt = "") => `<img src="assets/${i}.webp" alt="${alt}">`;
const price = (n) =>
  `<strong class="price">${fa(n)} <small>تومان</small></strong>`;
const actions = { close: () => modal.close() };
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (el) {
    const [key, v] = el.dataset.act.split(":");
    actions[key](v, el);
  }
});
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    const r = modal.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      modal.close();
  }
});
