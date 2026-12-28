<script setup>
import { ref, computed, onUnmounted, watch } from "vue";
import FileTile from "./FileTile.vue";
import {
  AlertDialogRoot,
  AlertDialogContent,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
} from "reka-ui";
import Button from "../Button.vue";
import Glyph from "../Glyph.vue";
import SelectBox from "../SelectBox.vue";
import Choice from "./Choice.vue";
import Overlay from "./Overlay.vue";
import Empty from "./Empty.vue";
import Field from "./Field.vue";
import Tabs from "./Tabs.vue";
import { normalize } from "../normalize";
const props = defineProps({
  id: String,
  columns: {
    type: Number,
    default: 3,
    validator: (n) => [1, 2, 3].includes(n),
  },
});

const picker = props.id === "media";
const folders = ref(["محصولات", "تجهیزات", "اسناد"]);
const list = ref(
  ["چادر", "کوله", "کفش", "قمقمه", "فانوس", "کیسه خواب"].map((name, i) => ({
    name,
    url: "assets/" + i + ".webp",
    alt: name,
    ext: "webp",
    size: [21668, 21822, 25102, 5828, 16058, 18706][i],
    folder: folders.value[i % 2],
    type: "image",
  })),
);
const mode = ref(0),
  management = ref(!picker),
  multi = ref(true),
  selection = ref([]),
  pending = ref([]),
  more = ref(false),
  dialog = ref(false),
  query = ref(""),
  folder = ref(""),
  folderName = ref(""),
  draft = ref({}),
  detail = ref(false),
  input = ref(),
  error = ref(""),
  urls = [];
const matches = computed(() =>
  list.value.filter(
    (x) =>
      (!folder.value || x.folder === folder.value) &&
      normalize(x.name + " " + x.alt + " " + x.ext).includes(
        normalize(query.value),
      ),
  ),
);
const label = (x) => x.name + "." + x.ext;
const size = (x) =>
  x.size >= 1048576
    ? (x.size / 1048576).toFixed(1) + " MB"
    : Math.ceil(x.size / 1024) + " KB";
const confirm = ref(false),
  target = ref(null);
function ask(x) {
  target.value = x;
  confirm.value = true;
}
function remove() {
  if (picker)
    selection.value = selection.value.filter((x) => x.url !== target.value.url);
  else {
    list.value = list.value.filter((x) => x.url !== target.value.url);
    detail.value = false;
  }
}
const summary = computed(() => (picker ? selection.value : matches.value));
const total = computed(() =>
  size({ size: summary.value.reduce((sum, x) => sum + x.size, 0) }),
);
const shown = computed(() =>
  more.value ? selection.value : selection.value.slice(0, 4),
);
watch(multi, (v) => {
  if (!v) selection.value = selection.value.slice(0, 1);
});
function pick(x) {
  if (!picker) {
    draft.value = { ...x };
    detail.value = true;
    return;
  }
  pending.value = pending.value.includes(x)
    ? pending.value.filter((y) => y !== x)
    : multi.value
      ? [...pending.value, x]
      : [x];
}
const adding = ref(false),
  queue = ref([]),
  destination = ref("");
const extensions =
  ".png,.jpg,.jpeg,.webp,.gif,.mp4,.webm,.mp3,.wav,.pdf,.zip,.txt,.docx,.xlsx";
watch(adding, (open) => {
  queue.value = [];
  error.value = "";
  if (open) destination.value = folder.value || "اسناد";
});
function stage(files) {
  const rejected = [];
  for (const file of files) {
    const dot = file.name.lastIndexOf(".");
    if (
      dot < 1 ||
      !extensions.split(",").includes(file.name.slice(dot).toLowerCase()) ||
      !file.size ||
      file.size > 64 * 1024 * 1024
    ) {
      rejected.push(file.name);
      continue;
    }
    queue.value.push(file);
  }
  error.value = rejected.length
    ? "فایل خالی، نامعتبر یا بیش از ۶۴ مگابایت · " + rejected.join("، ")
    : "";
  input.value.value = "";
}
function add() {
  if (!queue.value.length) return;
  for (const file of queue.value) {
    const ext = file.name.split(".").pop().toLowerCase();
    const url = URL.createObjectURL(file);
    urls.push(url);
    list.value.unshift({
      url,
      local: true,
      name: file.name.slice(0, -ext.length - 1),
      ext,
      alt: "",
      type: file.type.split("/")[0],
      size: file.size,
      folder: destination.value,
    });
  }
  query.value = "";
  if (folder.value) folder.value = destination.value;
  adding.value = false;
}
function create() {
  const name = folderName.value.trim();
  if (!name) return;
  if (!folders.value.includes(name)) folders.value.push(name);
  folder.value = name;
  folderName.value = "";
  query.value = "";
}
onUnmounted(() => urls.forEach((url) => URL.revokeObjectURL(url)));
</script>
<template>
  <div class="suite library">
    <div class="media-tools">
      <Choice v-if="picker" kind="switch" v-model="multi"
        >انتخاب چندتایی</Choice
      >
      <Choice v-else kind="switch" v-model="management">امکانات مدیریت</Choice>
      <Tabs v-model="mode" :items="['کارت', 'فهرست']" label="نمای رسانه" />
    </div>
    <template v-if="picker">
      <div
        class="file-set selected-files"
        :class="{ linear: mode }"
        :style="{ '--columns': props.columns }"
      >
        <FileTile
          v-for="x in shown"
          :key="x.url"
          :file="x"
          selected
          removable
          @remove="ask(x)"
        />
        <button
          class="add-asset"
          @click="
            pending = [...selection];
            dialog = true;
          "
        >
          <Glyph name="plus" :size="24" />{{
            selection.length ? "تغییر انتخاب" : "انتخاب فایل"
          }}
        </button>
      </div>
      <Button
        variant="ghost"
        v-if="selection.length > 4"
        @click="more = !more"
        >{{
          more
            ? "نمایش کمتر"
            : "نمایش " +
              (selection.length - 4).toLocaleString("fa") +
              " فایل دیگر"
        }}</Button
      >
    </template>
    <component
      :is="picker ? Overlay : 'div'"
      v-bind="picker ? { modelValue: dialog, title: 'انتخاب رسانه' } : {}"
      @update:model-value="dialog = $event"
    >
      <div class="library-body">
        <div class="media-tools" v-if="picker">
          <span>{{
            multi ? "چند فایل انتخاب کنید" : "یک فایل انتخاب کنید"
          }}</span><Tabs
            v-model="mode"
            :items="['کارت', 'فهرست']"
            label="نمای کتابخانه"
          />
        </div>
        <div class="media-tools">
          <input
            v-model="query"
            type="search"
            aria-label="جست‌وجوی رسانه"
            placeholder="نام، پسوند یا متن جایگزین"
          />
          <SelectBox
            ><select aria-label="پوشه" v-model="folder">
              <option value="">همهٔ پوشه‌ها</option>
              <option v-for="f in folders" :key="f">{{ f }}</option>
            </select></SelectBox
          >
        </div>
        <form v-if="management" class="media-tools" @submit.prevent="create">
          <input
            placeholder="پوشهٔ تازه برای دسته‌بندی فایل‌ها"
            aria-label="نام پوشه"
            v-model="folderName"
            maxlength="64"
          /><Button type="submit" variant="soft" :disabled="!folderName.trim()"
            >ساخت پوشه</Button
          >
        </form>

        <div
          class="file-set"
          :class="{ linear: mode }"
          :style="{ '--columns': props.columns }"
        >
          <FileTile
            v-for="x in matches"
            :key="x.url"
            :file="x"
            :marked="picker && pending.includes(x)"
            :removable="management"
            @open="pick(x)"
            @remove="ask(x)"
          />
          <button
            v-if="management"
            type="button"
            class="add-asset"
            @click="adding = true"
          >
            <Glyph name="plus" :size="24" />افزودن فایل
          </button>
        </div>
        <Empty v-if="!matches.length" title="فایلی پیدا نشد" />
      </div>
      <template v-if="picker" #footer>
        <Button
          tone="success"
          @click="
            selection = [...pending];
            dialog = false;
            more = false;
          "
          >تأیید انتخاب · {{ pending.length.toLocaleString("fa") }}</Button
        >
      </template></component
    >
    <div class="file-summary">
      <span>{{ summary.length.toLocaleString("fa") }} فایل</span
      ><bdi dir="ltr">{{ total }}</bdi>
    </div>
    <Overlay v-model="adding" title="افزودن فایل">
      <div class="media-import">
        <div class="import-destination">
          <span>پوشهٔ مقصد</span>
          <SelectBox
            ><select aria-label="پوشهٔ مقصد" v-model="destination">
              <option v-for="name in folders" :key="name">{{ name }}</option>
            </select></SelectBox
          >
        </div>
        <input
          hidden
          type="file"
          multiple
          ref="input"
          :accept="extensions"
          @change="stage($event.target.files)"
        />
        <button
          type="button"
          class="upload-zone"
          @click="input.click()"
          @dragover.prevent
          @drop.prevent="stage($event.dataTransfer.files)"
        >
          <Glyph name="plus" :size="24" />انتخاب فایل یا رها کردن اینجا
          <small>هر فایل تا ۶۴ مگابایت</small>
        </button>
        <small v-if="error" role="alert">{{ error }}</small>
        <div v-if="queue.length" class="import-list">
          <div v-for="(file, i) in queue" :key="i">
            <bdi>{{ file.name }}</bdi><bdi dir="ltr">{{ size(file) }}</bdi
            ><button
              type="button"
              :aria-label="'حذف از فهرست ' + file.name"
              @click="queue.splice(i, 1)"
            >
              ×
            </button>
          </div>
        </div>
      </div>
      <template #footer
        ><Button variant="ghost" @click="adding = false">انصراف</Button
        ><Button tone="success" :disabled="!queue.length" @click="add"
          >تأیید افزودن</Button
        ></template
      >
    </Overlay>
    <AlertDialogRoot v-model:open="confirm"
      ><AlertDialogPortal
        ><AlertDialogOverlay
          class="confirm-shade delete-layer"
        /><AlertDialogContent class="lab-confirm delete-layer" dir="rtl">
          <div class="dialog-head">
            <AlertDialogTitle>{{
              picker ? "از انتخاب حذف شود؟" : "فایل حذف شود؟"
            }}</AlertDialogTitle><AlertDialogCancel aria-label="بستن"
              >×</AlertDialogCancel
            >
          </div>
          <AlertDialogDescription
            >{{ target?.name }}
            {{
              picker
                ? "فقط از انتخاب فعلی کنار گذاشته می‌شود."
                : "از کتابخانهٔ نمونه حذف می‌شود."
            }}</AlertDialogDescription
          >
          <div class="dialog-actions">
            <AlertDialogCancel as-child
              ><Button variant="ghost">انصراف</Button></AlertDialogCancel
            ><AlertDialogAction as-child
              ><Button tone="danger" @click="remove"
                >حذف</Button
              ></AlertDialogAction
            >
          </div>
        </AlertDialogContent></AlertDialogPortal
      ></AlertDialogRoot
    >
    <Overlay v-model="detail" :title="'\u2066' + label(draft) + '\u2069'">
      <img
        v-if="draft.type === 'image'"
        :src="draft.url"
        :alt="draft.alt"
        style="width: 100%; height: 180px; object-fit: contain"
      />
      <video
        v-else-if="draft.type === 'video'"
        controls
        :src="draft.url"
        style="width: 100%"
      />
      <audio v-else-if="draft.type === 'audio'" controls :src="draft.url" />
      <a :href="draft.url" :download="label(draft)"
        >دریافت فایل · <bdi>{{ size(draft) }}</bdi></a
      >
      <template v-if="management"
        ><Field label="نام بدون پسوند" v-model="draft.name" /><Field
          v-if="draft.type === 'image'"
          label="متن جایگزین"
          v-model="draft.alt"
        />
        <label
          >انتقال به پوشه<SelectBox
            ><select v-model="draft.folder">
              <option v-for="f in folders" :key="f">{{ f }}</option>
            </select></SelectBox
          ></label
        > </template
      ><template #footer v-if="management"
        ><div class="media-actions">
          <Button
            tone="success"
            :disabled="!draft.name?.trim()"
            @click="
              Object.assign(
                list.find((x) => x.url === draft.url),
                draft,
              );
              detail = false;
            "
            ><template #icon><Glyph name="save" /></template>ذخیره</Button
          >
          <Button tone="danger" icon-label="حذف فایل" @click="ask(draft)"
            ><template #icon><Glyph name="trash" /></template
          ></Button></div
      ></template>
    </Overlay>
  </div>
</template>
