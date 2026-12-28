<script setup>
defineProps({ id: String, home: String, en: Boolean });
const english = {
  403: [
    "Access restricted",
    "Use an account with permission to view this page.",
  ],
  404: ["Page not found", "The page may have moved or been removed."],
  500: [
    "Server error",
    "Try again later. Contact support if the problem persists.",
  ],
  503: ["Temporarily unavailable", "Please try again in a few minutes."],
  development: ["Under construction", "Other sections are still available."],
};
const states = {
  403: [
    "دسترسی محدود است",
    "برای دیدن این بخش با حساب مجاز وارد شوید.",
    "M33 37V25a17 17 0 0 1 34 0v12M25 37h50v40H25zM50 53v9",
  ],
  404: [
    "این مسیر پیدا نشد",
    "ممکن است نشانی تغییر کرده یا صفحه حذف شده باشد.",
    "M16 25h45v38H16zM29 36h17M29 46h8M73 69l14 14M77 56a16 16 0 1 1-32 0 16 16 0 0 1 32 0",
  ],
  500: [
    "پاسخ سرور ناقص بود",
    "کمی بعد دوباره تلاش کنید. اگر خطا تکرار شد به پشتیبانی اطلاع دهید.",
    "M16 18h68v24H16zM16 58h68v24H16zM27 30h5M27 70h5M58 25l10 10M68 25 58 35",
  ],
  503: [
    "موقتاً در دسترس نیستیم",
    "سرویس در حال بازیابی است. چند دقیقهٔ دیگر دوباره امتحان کنید.",
    "M33 70H23a14 14 0 0 1 0-28 29 29 0 0 1 57 0 14 14 0 0 1 0 28H67M49 42v17l11 6M72 59a22 22 0 1 1-44 0 22 22 0 0 1 44 0",
  ],
  development: [
    "در حال ساخت این بخش هستیم",
    "تا آماده شدن این قابلیت، بخش‌های دیگر در دسترس‌اند.",
    "M15 74h70M23 74V52h17v22M42 74V35h17v39M61 74V20h17v54",
  ],
};
</script>
<template>
  <div class="status-art">
    <svg viewBox="0 0 180 104" width="216" aria-hidden="true">
      <circle cx="90" cy="52" r="51" fill="var(--primary-soft)" />
      <g
        transform="translate(40 4)"
        stroke-width="4"
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path :d="states[id][2]" stroke="var(--primary-text)" />
        <path d="M-17 36h14m-7-7v14M93 70h12m-6-6v12" stroke="var(--accent)" />
      </g></svg
    ><strong v-if="id !== 'development'">{{ id }}</strong>
    <h2>{{ (en ? english : states)[id][0] }}</h2>
    <p>{{ (en ? english : states)[id][1] }}</p>
    <a :href="home || (id === '403' ? '#login' : '#table')">{{
      home
        ? en
          ? "Back to administration"
          : "بازگشت به پنل مدیریت"
        : id === "403"
          ? "ورود با حساب دیگر"
          : "بازگشت به فهرست"
    }}</a>
  </div>
</template>
