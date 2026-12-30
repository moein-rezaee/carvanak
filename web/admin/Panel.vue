<script setup>
import * as Vue from "vue";
import { computed, onUnmounted, ref, watchEffect } from "vue";
import { Breadcrumb } from "./ui/parts.js";
import Button from "./ui/Button.vue";
import PluginManager from "./PluginManager.vue";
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
function packagedPage({ module, bundle, export: symbol }) {
  return Vue.defineAsyncComponent(
    () =>
      new Promise((resolve, reject) => {
        window.CarvanakVue = Vue;
        window.CarvanakUI = { Button, Glyph };
        const script = document.createElement("script");
        script.src =
          "/api/v1/plugins/assets/" + module + "/" + bundle + "/page.js";
        script.onload = () =>
          window[symbol]
            ? resolve(window[symbol])
            : reject(new Error("Missing package export"));
        script.onerror = reject;
        document.head.append(script);
      }),
  );
}
const pages = Array.from(
  document.querySelectorAll("template[data-page]"),
  ({ dataset }) => ({
    ...dataset,
    component: dataset.bundle
      ? packagedPage(dataset)
      : dataset.module === "plugins"
        ? PluginManager
        : entries[
            "./modules/" + dataset.module + "/pages/" + dataset.page + ".vue"
          ],
  }),
).filter((page) => page.component);
const groups = [...new Set(pages.map((page) => page.group))];
const anchor = ref(location.hash.slice(1));
const section = ref("");
const docsFrame = ref(null);
const sections = {
  panel: t("رابط پنل", "Panel API"),
  service: t("سرویس مستقل", "Standalone API"),
  iam: t("ارتباط بین سرویس‌ها", "Service to service"),
  identity: t("راهنمای احراز هویت", "Authentication guide"),
};
function syncSection(event) {
  const doc = event.currentTarget.contentDocument;
  if (!doc) return;
  const url = new URL(doc.URL);
  section.value =
    url.pathname === "/admin/docs/identity" &&
    url.searchParams.get("guide") === "auth"
      ? sections.identity
      : sections[doc.documentElement.dataset.source] || sections.panel;
}
function resetDocs(event) {
  event.preventDefault();
  const iframe = docsFrame.value;
  if (iframe) iframe.contentWindow.location.replace(iframe.src);
}
const navigate = () => {
  section.value = "";
  anchor.value = location.hash.slice(1);
};
window.addEventListener("hashchange", navigate);
onUnmounted(() => window.removeEventListener("hashchange", navigate));
const docs = computed(() => anchor.value.endsWith("/scalar"));
const current = computed(() =>
  pages.find((page) => page.page === anchor.value.replace(/\/scalar$/, "")),
);
const moduleTitle = computed(() => {
  if (current.value?.module === "plugins") return current.value.title;
  const name = current.value?.moduleTitle;
  return name ? t("ماژول " + name, name + " module") : homeTitle;
});
const title = computed(() => current.value?.title ?? homeTitle);
const dark = ref(localStorage.getItem("admin-theme") === "dark");
const rail = ref(false);
const busy = ref(false);
import { problemMessage, usePanelError } from "./ui/panelErrors.js";
import ui from "catalog:core";
const notifyError = usePanelError();
watchEffect(() => {
  document.body.classList.toggle("dark", dark.value);
  localStorage.setItem("admin-theme", dark.value ? "dark" : "light");
});
async function logout() {
  busy.value = true;

  try {
    const response = await fetch("/logout", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
      body: "{}",
    });
    if (response.status === 204) return location.replace("/admin");
    notifyError((await problemMessage(response)) || ui.logout);
  } catch {
    notifyError(ui.connection);
  }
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
            ? [
                { text: title, href: '#' + current.page },
                {
                  text: docsTitle,
                  href: '#' + current.page + '/scalar',
                  onClick: resetDocs,
                },
                { text: section || sections.panel },
              ]
            : [{ text: title }]),
        ]"
      />
      <Button
        v-if="current"
        size="sm"
        tone="info"
        variant="soft"
        @click="toggleDocs"
      >
        {{ docs ? t("بازگشت", "Back") : docsTitle
        }}<Glyph :name="docs ? 'chevron-left' : 'clipboard-list'" />
      </Button>
    </div>
    <template v-if="current">
      <iframe
        v-if="docs"
        ref="docsFrame"
        @load="syncSection"
        @scalar-source="syncSection"
        :title="docsTitle"
        :src="
          '/admin/docs/' +
          encodeURIComponent(current.module) +
          '?panel=1&mode=' +
          (dark ? 'dark' : 'light')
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
