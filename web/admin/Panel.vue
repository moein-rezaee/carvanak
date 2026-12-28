<script setup>
import { ref, watchEffect } from "vue";
import { Breadcrumb } from "./ui/parts.js";
import Button from "./ui/Button.vue";
import Frame from "./ui/Frame.vue";
import Glyph from "./ui/Glyph.vue";
const fa = document.documentElement.lang === "fa";
const t = (faText, enText) => (fa ? faText : enText);
const title = t("پیشخوان", "Dashboard");
const dark = ref(localStorage.getItem("admin-theme") === "dark");
const rail = ref(false);
const busy = ref(false);
const failed = ref(false);
watchEffect(() => {
  document.body.classList.toggle("dark", dark.value);
  localStorage.setItem("admin-theme", dark.value ? "dark" : "light");
});
async function logout() {
  busy.value = true;
  failed.value = false;
  try {
    const response = await fetch("/logout", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
      body: "{}",
    });
    if (response.status === 204) return location.replace("/admin");
  } catch {}
  failed.value = true;
  busy.value = false;
}
</script>
<template>
  <Frame
    v-model:dark="dark"
    v-model:rail="rail"
    home="/admin"
    :brand="t('کاروانک', 'Carvanak')"
    :title="t('پنل مدیریت', 'Administration')"
    :menu="t('فهرست مدیریت', 'Navigation')"
    :light-label="t('حالت روشن', 'Light mode')"
    :dark-label="t('حالت تاریک', 'Dark mode')"
    :expand-label="t('باز کردن فهرست', 'Expand navigation')"
    :collapse-label="t('جمع کردن فهرست', 'Collapse navigation')"
  >
    <template #actions>
      <span v-if="failed" role="alert">{{
        t("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again.")
      }}</span>
      <Button
        class="guide"
        tone="danger"
        variant="ghost"
        size="sm"
        :disabled="busy"
        @click="logout"
        ><Glyph name="log-out" />{{ t("خروج", "Sign out") }}</Button
      >
    </template>
    <template #navigation>
      <nav :class="rail ? 'mini-nav' : 'catalog-nav'">
        <a href="/admin" aria-current="page" :aria-label="title" :title="title">
          <Glyph name="layout-dashboard" :size="17" /><span v-if="!rail">{{
            title
          }}</span>
        </a>
      </nav>
    </template>
    <div class="heading">
      <h1>{{ title }}</h1>
    </div>
    <Breadcrumb
      :label="t('مسیر صفحه', 'Breadcrumb')"
      :items="[
        { text: t('پنل مدیریت', 'Administration'), href: '/admin' },
        { text: title },
      ]"
    />
  </Frame>
</template>
