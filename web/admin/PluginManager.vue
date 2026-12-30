<script setup>
import { onMounted, ref, computed } from "vue";
import Button from "./ui/Button.vue";
import Glyph from "./ui/Glyph.vue";
import Overlay from "./ui/lab/Overlay.vue";
import { Badge, Notice } from "./ui/parts.js";
import {
  usePanelError,
  checkResponse,
  PanelProblem,
} from "./ui/panelErrors.js";
import ui from "catalog:core";
const t = (fa, en) => (document.documentElement.lang === "fa" ? fa : en);
const api = "/api/v1/plugins";
const feedback = usePanelError();
const data = ref(),
  busy = ref(false),
  choice = ref();
const opened = computed({
  get: () => !!choice.value,
  set: (v) => {
    if (!v && !busy.value) choice.value = null;
  },
});
const picker = ref();
function chooseZip(event) {
  const file = event.target.files?.[0];
  event.target.value = "";
  if (!file) return;
  if (!/\.zip$/i.test(file.name) || !file.size || file.size > 8388608)
    return feedback(
      t("یک فایل ZIP تا ۸ مگابایت انتخاب کنید.", "Choose a ZIP up to 8 MB."),
    );
  choice.value = {
    action: "zip",
    file,

    revision: data.value.revision,
  };
}
const commands = {
  zip: [
    t("نصب از فایل ZIP", "Install ZIP"),
    "success",
    "upload",
    t(
      "فقط بستهٔ ناشر مورد اعتماد را نصب کنید. پس از بررسی امضا و وابستگی‌ها، پلاگین فعال می‌شود.",
      "Install only trusted code. The signature and dependencies are checked before activation.",
    ),
  ],
  install: [
    t("نصب و فعال‌سازی", "Install and enable"),
    "success",
    "download",
    t(
      "صفحه و API پلاگین برای مالک فعال می‌شوند.",
      "Expose the plugin page and API to the owner.",
    ),
  ],
  enable: [
    t("فعال‌سازی", "Enable"),
    "success",
    "check",
    t(
      "دسترسی به صفحه و API با داده‌های قبلی برقرار می‌شود.",
      "Restore access to the page and API with the existing data.",
    ),
  ],
  disable: [
    t("غیرفعال‌سازی", "Disable"),
    "warning",
    "minus",
    t(
      "منو، API و مستندات این پلاگین از دسترس خارج می‌شوند. حساب‌ها و نقش‌ها باقی می‌مانند.",
      "Hide navigation, API and documentation. Accounts and roles are retained.",
    ),
  ],
  uninstall: [
    t("حذف پلاگین", "Uninstall"),
    "danger",
    "trash",
    t(
      "این پلاگین از فهرست نصب‌شده‌ها حذف می‌شود. حساب‌ها و نقش‌ها برای نصب دوباره حفظ می‌شوند.",
      "Remove this installation and retain accounts and roles for reinstall.",
    ),
  ],
  rollback: [
    t("بازگشت", "Rollback"),
    "neutral",
    "rotate-ccw",
    t(
      "وضعیت نصب به حالت پیش از آخرین تغییر برمی‌گردد. داده‌ها تغییری نمی‌کنند.",
      "Revert the latest installation change without altering user data.",
    ),
  ],
};
function status(item) {
  return !item
    ? [t("نصب نشده", "Not installed"), "neutral"]
    : item.active
      ? [t("فعال", "Active"), "success"]
      : [t("غیرفعال", "Disabled"), "warning"];
}
function actions(p) {
  const item = data.value.installed[p.id];
  const list = !item
    ? data.value.previous?.installed[p.id]?.definition && !p.bundled
      ? []
      : ["install"]
    : item.active
      ? ["disable"]
      : ["enable", "uninstall"];
  if (
    data.value.previous &&
    (item?.active !== data.value.previous.installed[p.id]?.active ||
      item?.digest !== data.value.previous.installed[p.id]?.digest)
  )
    list.push("rollback");
  return list;
}
async function request(command) {
  if (busy.value) return;
  busy.value = true;
  try {
    const res = await fetch(
      command?.file ? api + "/zip" : api,
      command?.file
        ? {
            method: "POST",
            headers: {
              "X-Carvanak": "1",
              "Content-Type": "application/zip",
              "X-Plugin-Revision": String(command.revision),
            },
            body: command.file,
          }
        : command
          ? {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": "application/json",
              },
              body: JSON.stringify(command),
            }
          : { cache: "no-store" },
    );
    await checkResponse(res);
    data.value = await res.json();
    if (command) location.reload();
  } catch (e) {
    choice.value = null;
    feedback(e instanceof PanelProblem ? e.message : ui.connection);
    if (command && !command.file) data.value = null;
  } finally {
    busy.value = false;
  }
}
onMounted(() => request());
</script>
<template>
  <section class="packages" :aria-busy="busy">
    <div class="package-row">
      <h2>{{ t("بسته‌های پلاگین", "Plugin packages") }}</h2>
      <div class="package-actions">
        <input
          hidden
          type="file"
          accept=".zip,application/zip"
          :ref="(el) => (picker = el)"
          @change="chooseZip"
        />
        <Button
          tone="info"
          variant="soft"
          :disabled="busy || !data"
          @click="picker.click()"
          >{{ commands.zip[0] }}<Glyph name="upload" :size="16"
        /></Button>
        <Button
          variant="ghost"
          tone="neutral"
          size="sm"
          :disabled="busy"
          @click="request()"
          >{{ t("به‌روزرسانی فهرست", "Refresh")
          }}<Glyph name="rotate-ccw" :size="16"
        /></Button>
      </div>
    </div>
    <Notice v-if="!data" :tone="busy ? 'info' : 'warning'">{{
      busy
        ? t("در حال دریافت فهرست…", "Loading…")
        : t("فهرست را دوباره دریافت کنید.", "Refresh to get the latest list.")
    }}</Notice>
    <article :data-package="p.id" v-for="p in data?.packages" :key="p.id">
      <div class="package-row">
        <div class="package-title">
          <Glyph name="package" :size="22" />
          <h3>{{ t(p.title, p.english) || p.id }}</h3>
          <bdi dir="ltr">v{{ p.version }}</bdi>
          <Badge v-if="data.installed[p.id]?.digest" tone="info">ZIP</Badge>
        </div>
        <Badge :tone="status(data.installed[p.id])[1]">{{
          status(data.installed[p.id])[0]
        }}</Badge>
      </div>
      <div class="package-row">
        <div class="package-meta">
          <span
            >{{ t("ماژول", "Module") }}
            <bdi>{{ p.modules.join(", ") }}</bdi></span
          ><span
            >{{ t("پیش‌نیاز", "Requires") }}
            <bdi>{{ p.requires.join(", ") || "—" }}</bdi></span
          >
        </div>
        <div class="package-actions">
          <Button
            v-for="key in actions(p)"
            :key="key"
            :data-command="key"
            :tone="commands[key][1]"
            :variant="key === 'rollback' ? 'ghost' : 'soft'"
            :disabled="busy"
            @click="
              choice = {
                action: key,
                id: p.id,
                version: p.version,
                revision: data.revision,
              }
            "
            >{{ commands[key][0] }}<Glyph :name="commands[key][2]" :size="16"
          /></Button>
        </div>
      </div>
    </article>
  </section>
  <Overlay v-model="opened" :title="choice ? commands[choice.action][0] : ''">
    <template v-if="choice">
      <strong v-if="!choice.file"
        ><bdi dir="ltr">{{ choice.id }} · v{{ choice.version }}</bdi></strong
      >
      <p v-if="choice.file">
        <bdi>{{ choice.file.name }}</bdi>
      </p>
      <p>{{ commands[choice.action][3] }}</p>
      <Notice v-if="choice.action === 'rollback'"
        >{{ t("وضعیت پس از بازگشت", "Restored state") }} ·
        {{ status(data.previous.installed[choice.id])[0] }}</Notice
      >
    </template>
    <template #footer v-if="choice">
      <Button
        variant="ghost"
        tone="neutral"
        :disabled="busy"
        @click="opened = false"
        >{{ t("انصراف", "Cancel") }}</Button
      >
      <Button
        :tone="commands[choice.action][1]"
        :busy="busy"
        @click="request(choice)"
        >{{ t("تأیید", "Confirm") }}</Button
      >
    </template>
  </Overlay>
</template>
<style scoped>
.packages,
article {
  display: grid;
  gap: 16px;
  min-width: 0;
}
.packages {
  margin-block-start: 20px;
}
.package-row,
.package-title,
.package-meta,
.package-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
.package-row {
  justify-content: space-between;
}
article {
  background: var(--bg);
  border-radius: var(--lab-radius);
  padding: clamp(14px, 2vw, 24px);
}
h2,
h3,
p {
  margin: 0;
}
h2,
h3 {
  font-size: 16px;
}
p,
.package-meta,
.package-title bdi {
  color: var(--muted);
  font-size: 14px;
}
.package-meta {
  gap: 20px;
}
.package-meta bdi {
  color: var(--ink);
  margin-inline-start: 4px;
}
.package-actions {
  margin-inline-start: auto;
}
</style>
