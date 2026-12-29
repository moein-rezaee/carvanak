<script setup>
import { computed, onUnmounted, ref, watchEffect } from "vue";
import { Breadcrumb } from "./ui/parts.js";
import ComboBox from "./ui/lab/ComboBox.vue";
import Button from "./ui/Button.vue";
import Frame from "./ui/Frame.vue";
import Glyph from "./ui/Glyph.vue";
const fa = document.documentElement.lang === "fa";
const t = (faText, enText) => (fa ? faText : enText);
const docsTitle = t("مستندات توسعه", "Developer documentation");
const homeTitle = t("پیشخوان", "Dashboard");
const entries = import.meta.glob("./modules/*/pages/*.vue", {
  eager: true,
  import: "default",
});
const pages = Array.from(
  document.querySelectorAll("template[data-page]"),
  ({ dataset }) => ({
    ...dataset,
    component:
      entries[
        "./modules/" + dataset.module + "/pages/" + dataset.page + ".vue"
      ],
  }),
).filter((page) => page.component);
const groups = [...new Set(pages.map((page) => page.group))];
const anchor = ref(location.hash.slice(1));
const navigate = () => {
  anchor.value = location.hash.slice(1);
};
window.addEventListener("hashchange", navigate);
onUnmounted(() => window.removeEventListener("hashchange", navigate));
const docs = computed(() => anchor.value.endsWith("/scalar"));
const current = computed(() =>
  pages.find((page) => page.page === anchor.value.replace(/\/scalar$/, "")),
);
const views = [
  { value: "panel", label: t("API پنل مدیریت", "Panel API") },
  { value: "service", label: t("سرویس مستقل", "Standalone service") },
  { value: "iam", label: t("ارتباط بین سرویس‌ها", "Service to service") },
];
const view = ref("panel");
watchEffect(() => {
  if (anchor.value) view.value = "panel";
});
const moduleTitle = computed(() => {
  const name = current.value?.moduleTitle;
  return name ? t("ماژول " + name, name + " module") : homeTitle;
});
const title = computed(() => current.value?.title ?? homeTitle);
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
function toggleDocs() {
  location.hash = current.value.page + (docs.value ? "" : "/scalar");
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
      <button
        type="button"
        class="guide sign-out"
        :disabled="busy"
        @click="logout"
      >
        <Glyph name="log-out" />{{ t("خروج", "Sign out") }}
      </button>
    </template>
    <template #navigation>
      <nav :class="rail ? 'mini-nav' : 'catalog-nav'">
        <a
          href="/admin"
          :aria-current="!current ? 'page' : undefined"
          :aria-label="homeTitle"
          :title="homeTitle"
        >
          <Glyph name="layout-dashboard" :size="17" /><span v-if="!rail">{{
            homeTitle
          }}</span>
        </a>
        <template v-for="group in groups" :key="group">
          <h3 v-if="!rail">{{ group }}</h3>
          <a
            v-for="page in pages.filter((item) => item.group === group)"
            :key="page.page"
            :href="'#' + page.page"
            :aria-current="current === page ? 'page' : undefined"
            :title="page.title"
            :aria-label="page.title"
          >
            <Glyph :name="page.icon" :size="17" /><span v-if="!rail">{{
              page.title
            }}</span>
          </a>
        </template>
      </nav>
    </template>
    <div class="heading">
      <h1>{{ moduleTitle }}</h1>
    </div>
    <div class="between page-path">
      <Breadcrumb
        :label="t('مسیر صفحه', 'Breadcrumb')"
        :items="[
          { text: t('پنل مدیریت', 'Administration'), href: '/admin' },
          ...(current && docs
            ? [{ text: title, href: '#' + current.page }, { text: docsTitle }]
            : [{ text: title }]),
        ]"
      />
      <div v-if="current" class="docs-actions">
        <div v-if="docs && current.serviceDocs" class="docs-view">
          <ComboBox
            v-model="view"
            :label="t('نوع API', 'API type')"
            :options="views"
            :searchable="false"
            :clearable="false"
            :grouped="false"
          />
        </div>
        <Button size="sm" tone="info" variant="soft" @click="toggleDocs">
          {{ docs ? t("بازگشت", "Back") : docsTitle
          }}<Glyph :name="docs ? 'chevron-left' : 'clipboard-list'" />
        </Button>
      </div>
    </div>
    <template v-if="current">
      <iframe
        v-if="docs"
        :title="docsTitle"
        :src="
          '/admin/docs/' +
          encodeURIComponent(current.module) +
          '?panel=1&mode=' +
          (dark ? 'dark' : 'light') +
          (current.serviceDocs && view !== 'panel' ? '&view=' + view : '')
        "
      ></iframe>
      <component v-else :is="current.component" :key="current.page" />
    </template>
  </Frame>
</template>

<style scoped>
iframe {
  display: block;
  width: 100%;
  margin-block-start: 16px;
  height: max(480px, calc(100dvh - 220px));
  background: var(--bg);
  border: 0;
  border-radius: 12px;
}
.docs-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.docs-view {
  inline-size: 200px;
}
.page-path {
  flex-wrap: wrap;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.sign-out:enabled:hover {
  color: var(--danger-text);
}
</style>
