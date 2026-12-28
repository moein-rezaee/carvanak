<script setup>
import { ref, onUnmounted } from "vue";
import { ProgressRoot, ProgressIndicator } from "reka-ui";
import Button from "../Button.vue";
import Choice from "./Choice.vue";
import Empty from "./Empty.vue";
import Glyph from "../Glyph.vue";
const props = defineProps({
  automatic: Boolean,
  extensions: String,
  destination: String,
  maxMB: { type: Number, default: 8 },
});
const emit = defineEmits(["complete"]);
const queue = ref([]),
  input = ref(),
  over = ref(false),
  failure = ref(false),
  errors = ref([]);
let serial = 0;
const states = {
  ready: "آماده",
  sending: "در حال ارسال",
  paused: "متوقف",
  failed: "ارتباط قطع شد",
  done: "تکمیل شد",
  cancelled: "لغو شد",
};
const types = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
function add(files) {
  over.value = false;
  errors.value = [];
  for (const file of files) {
    const dot = file.name.lastIndexOf(".");
    const allowed = props.extensions
      ? dot > 0 &&
        props.extensions.split(",").includes(file.name.slice(dot).toLowerCase())
      : types.includes(file.type);
    const reason = !allowed
      ? "نوع فایل مجاز نیست"
      : !file.size
        ? "فایل خالی است"
        : file.size > props.maxMB * 1048576
          ? "بیش از " + props.maxMB.toLocaleString("fa") + " مگابایت"
          : queue.value.some(
                (r) =>
                  r.file.name === file.name &&
                  r.file.size === file.size &&
                  r.file.lastModified === file.lastModified,
              )
            ? "فایل تکراری است"
            : !props.automatic && queue.value.length >= 5
              ? "حداکثر ۵ فایل"
              : "";
    if (reason) {
      errors.value.push(file.name + " · " + reason);
      continue;
    }
    queue.value.push({
      id: ++serial,
      file,
      url: file.type.startsWith("image/") ? URL.createObjectURL(file) : null,
      destination: props.destination,
      state: props.automatic ? "sending" : "ready",
      percent: 0,
    });
  }
  input.value.value = "";
}
function discard(r) {
  URL.revokeObjectURL(r.url);
  r.url = null;
}
function remove(row) {
  if (row.url) URL.revokeObjectURL(row.url);
  queue.value = queue.value.filter((r) => r.id !== row.id);
}
function start(row) {
  if (row.state === "cancelled") row.percent = 0;
  row.state = "sending";
}
const clock = setInterval(() => {
  for (const row of queue.value) {
    if (row.state !== "sending") continue;
    if (failure.value && row.percent >= 30) {
      row.state = "failed";
      failure.value = false;
      continue;
    }
    row.percent = Math.min(row.percent + 5, 100);
    if (row.percent === 100) {
      row.state = "done";
      emit("complete", row.file, row.destination);
    }
  }
}, 180);
onUnmounted(() => {
  clearInterval(clock);
  queue.value.forEach((r) => {
    if (r.url) URL.revokeObjectURL(r.url);
  });
});
</script>
<template>
  <div class="upload-demo">
    <input
      type="file"
      multiple
      hidden
      ref="input"
      :accept="extensions || types.join(',')"
      @change="add($event.target.files)"
    />
    <button
      type="button"
      class="upload-zone"
      :class="{ over }"
      @click="input.click()"
      @dragover.prevent="over = true"
      @dragleave="over = false"
      @drop.prevent="add($event.dataTransfer.files)"
    >
      <Empty title="انتخاب فایل یا رها کردن اینجا" />
      <small v-if="extensions"
        >هر فایل تا {{ maxMB.toLocaleString("fa") }} مگابایت</small
      ><small v-else
        >تا ۵ فایل JPG، PNG، WebP یا PDF · هر فایل تا ۸ مگابایت</small
      >
    </button>
    <div v-if="errors.length" role="alert">
      <p v-for="(e, i) in errors" :key="i">
        <bdi>{{ e }}</bdi>
      </p>
    </div>
    <article v-for="r in queue" :key="r.id" :data-state="r.state">
      <img v-if="r.url" :src="r.url" alt="" @error="discard(r)" /><Glyph
        v-else
        name="clipboard-list"
        :size="24"
      />
      <div>
        <bdi>{{ r.file.name }}</bdi>
        <ProgressRoot :model-value="r.percent" :aria-label="r.file.name"
          ><ProgressIndicator :style="{ width: r.percent + '%' }"
        /></ProgressRoot>
        <div class="between">
          <small role="status"
            >{{ states[r.state] }} ·
            {{ r.percent.toLocaleString("fa") }}٪</small
          >
          <small dir="ltr">{{
            r.file.size >= 1048576
              ? (r.file.size / 1048576).toFixed(1) + "M"
              : Math.ceil(r.file.size / 1024) + "k"
          }}</small>
        </div>
      </div>
      <div v-if="!automatic" class="row">
        <Button
          v-if="r.state === 'sending'"
          tone="warning"
          size="sm"
          variant="soft"
          @click="r.state = 'paused'"
          >توقف</Button
        >
        <Button v-else-if="r.state !== 'done'" size="sm" @click="start(r)">{{
          { failed: "تلاش مجدد", paused: "ادامه", cancelled: "شروع دوباره" }[
            r.state
          ] || "بارگذاری"
        }}</Button>
        <Button
          v-if="['paused', 'sending'].includes(r.state)"
          size="sm"
          variant="soft"
          tone="danger"
          @click="
            r.state = 'cancelled';
            r.percent = 0;
          "
          >لغو</Button
        >
        <Button
          v-else
          size="sm"
          variant="solid"
          tone="danger"
          :icon-label="'حذف ' + r.file.name"
          @click="remove(r)"
          ><template #icon><Glyph name="trash" /></template
        ></Button>
      </div>
    </article>
    <Choice v-if="!automatic" kind="switch" v-model="failure"
      >شبیه‌سازی یک بار قطع ارتباط</Choice
    >
    <small
      v-if="automatic && queue.some((r) => r.state === 'sending')"
      role="status"
      >با بستن پنجره، بارگذاری‌های ناتمام لغو می‌شوند.</small
    ><small v-if="!automatic"
      >این نمونه محلی است. فایلی ارسال یا ذخیره نمی‌شود.</small
    >
  </div>
</template>
