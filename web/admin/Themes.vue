<script setup lang="ts">
import HomeSections from "./HomeSections.vue";
import { ref, onMounted, computed } from "vue";
const { t } = defineProps<{ t: (fa: string, en: string) => string }>();
type Item = { id: string; name: string; version: string };
type State = {
  active: string;
  previous: string;
  revision: number;
  themes: Item[];
};
const state = ref<State>(),
  busy = ref(false),
  message = ref(""),
  upload = ref<HTMLInputElement>();
const list = computed(() => [
  { id: "builtin", name: t("قالب همراه", "Built-in"), version: "" },
  ...(state.value?.themes ?? []),
]);
const base = "/api/v1/themes";
async function refresh() {
  const res = await fetch(base);
  if (!res.ok) throw Error();
  state.value = await res.json();
}
async function run(path?: string, file?: File) {
  if (busy.value) return;
  busy.value = true;
  message.value = "";
  try {
    if (path !== undefined) {
      const res = await fetch(base + path, {
        method: "POST",
        headers: {
          "X-Carvanak": "1",
          "Content-Type": file ? "application/zip" : "application/json",
        },
        body: file ?? JSON.stringify({ revision: state.value?.revision }),
      });
      if (res.status === 409)
        message.value = file
          ? t("این نسخه قبلاً نصب شده است.", "Already installed.")
          : t(
              "وضعیت تغییر کرده است. دوباره بررسی کنید.",
              "State changed. Review again.",
            );
      else if (res.status === 400 || res.status === 413)
        message.value = t(
          "ساختار یا اندازهٔ بسته مجاز نیست.",
          "Invalid archive or size.",
        );
      else if (!res.ok) throw Error();
      else {
        message.value = file
          ? t(
              "نصب شد. قالب فعال تغییری نکرد.",
              "Installed. Active theme unchanged.",
            )
          : t("قالب فروشگاه تغییر کرد.", "Storefront theme changed.");
        if (file && upload.value) upload.value.value = "";
      }
    }
    await refresh();
  } catch {
    message.value = t(
      "دریافت وضعیت یا انجام عملیات ممکن نشد.",
      "Could not load or update themes.",
    );
  } finally {
    busy.value = false;
  }
}
function install() {
  const f = upload.value?.files?.[0];
  if (f) run("", f);
}
onMounted(() => run());
</script>
<template>
  <div class="theme-panel">
    <HomeSections :t="t" />
    <form @submit.prevent="install">
      <label
        >{{
          t(
            "فقط قالب مورد اعتماد · ZIP حداکثر ۲۵۶ کیلوبایت",
            "Trusted ZIP only · up to 256 KiB",
          )
        }}<input ref="upload" type="file" accept=".zip" required
      /></label>
      <button :disabled="busy">{{ t("نصب قالب", "Install theme") }}</button>
    </form>
    <p role="status">{{ message }}</p>
    <template v-if="state">
      <div class="theme-version" v-for="item in list" :key="item.id">
        <strong
          ><bdi>{{ item.name }}</bdi> <bdi>{{ item.version }}</bdi></strong
        >
        <small v-if="state.active === item.id">{{ t("فعال", "Active") }}</small>
        <a
          :href="'/?theme_preview=' + item.id"
          target="_blank"
          rel="noopener"
          >{{ t("پیش‌نمایش خصوصی", "Private preview") }}</a
        >
        <button
          v-if="state.previous === item.id"
          class="link"
          :disabled="busy"
          @click="run('/rollback')"
        >
          {{ t("بازگشت به این نسخه", "Restore this version") }}
        </button>
        <button
          v-else-if="state.active !== item.id"
          :disabled="busy"
          @click="run('/' + item.id + '/activate')"
        >
          {{ t("فعال‌سازی", "Activate") }}
        </button>
      </div>
    </template>
    <button v-else-if="!busy" @click="run()">
      {{ t("تلاش دوباره", "Retry") }}
    </button>
  </div>
</template>
