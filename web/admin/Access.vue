<script setup>
import { ref, watchEffect } from "vue";
import AuthPages from "./ui/lab/AuthPages.vue";
import StatusPage from "./ui/lab/StatusPage.vue";
import Glyph from "./ui/Glyph.vue";
const mode = document.body.dataset.mode;
const signup = mode === "signup";
const gate = location.pathname === "/admin/signup";
const locked = gate && mode === "login" && !new URLSearchParams(location.search).has("login");
const en = document.documentElement.lang === "en";
const t = (fa, english) => (en ? english : fa);
const dark = ref(localStorage.getItem("admin-theme") === "dark");
watchEffect(() => {
  document.body.classList.toggle("dark", dark.value);
  localStorage.setItem("admin-theme", dark.value ? "dark" : "light");
});
async function send({ firstName, lastName, phone, email, password, confirmPassword }) {
  const response = await fetch(signup ? "/admin/api/team" : "/login", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
    body: JSON.stringify(
      signup
        ? { firstName, lastName, phone, member: { email }, password, confirmPassword }
        : { Email: email, Password: password },
    ),
  });
  if (response.status === 204) {
    if (!signup) location.replace(gate ? "/admin/signup" : "/admin");
    return "";
  }
  if (response.status === 429)
    return t(
      "کمی صبر کنید و دوباره تلاش کنید.",
      "Please wait before trying again.",
    );
  if (response.status >= 500)
    return t(
      "سرویس در دسترس نیست. دوباره تلاش کنید.",
      "Service unavailable. Try again.",
    );
  if (!signup)
    return t("ایمیل یا رمز عبور درست نیست.", "Incorrect email or password.");
  if ([401, 403].includes(response.status))
    return t(
      "دوباره با حساب مالک وارد شوید.",
      "Please sign in again as the owner.",
    );
  return t(
    "ایجاد حساب کاربری ممکن نشد. ایمیل را بررسی کنید.",
    "Check that the email is valid and unused.",
  );
}
</script>
<template>
  <main class="access">
    <button
      class="icon outline"
      :aria-pressed="dark"
      :aria-label="t('تغییر روشنایی', 'Toggle theme')"
      @click="dark = !dark"
    >
      <Glyph :name="dark ? 'sun' : 'moon'" />
    </button>
    <AuthPages
      v-if="signup || mode === 'login'"
      :id="locked ? 'signup' : mode"
      :locked="locked"
      :request="send"
      :en="en"
      :gate="gate"
    />
    <StatusPage v-else :id="mode" :en="en" home="/admin" />
  </main>
</template>
