<script setup>
import { useId } from "vue";
const formId = useId();
import { defaults } from "./MediaDesk.options.js";

import { ref, computed, onUnmounted, watch } from "vue";
import SearchBox from "../SearchBox.vue";
import UploadDemo from "./UploadDemo.vue";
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
  preview: Boolean,
  manage: { type: Boolean, default: true },
  view: { type: Number, default: defaults.view },
  multiple: { type: Boolean, default: defaults.multiple },
  columns: {
    type: Number,
    default: defaults.columns,
    validator: (n) => [1, 2, 3].includes(n),
  },
});

const picker = props.id === "media";
const folders = defineModel("folders", { default: () => [] });
const list = defineModel("files", { default: () => [] });
const mode = ref(props.view),
  management = ref(!picker && props.manage),
  multi = ref(props.multiple),
  selection = defineModel({ default: () => [] }),
  pending = ref([]),
  more = ref(false),
  dialog = ref(false),
  query = ref(""),
  folder = ref(""),
  folderName = ref(""),
  draft = ref({}),
  detail = ref(false),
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
  destination = ref("");
const extensions =
  ".png,.jpg,.jpeg,.webp,.gif,.mp4,.webm,.mp3,.wav,.pdf,.zip,.txt,.docx,.xlsx";
watch(adding, (open) => {
  if (open) destination.value = folder.value || folders.value.at(-1) || "";
});
function add(file, targetFolder) {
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
    folder: targetFolder,
  });
  query.value = "";
  if (folder.value) folder.value = targetFolder;
}
const creating = ref(false);
const duplicate = computed(() =>
  folders.value.some(
    (f) => normalize(f) === normalize(folderName.value.trim()),
  ),
);
function create() {
  const name = folderName.value.trim();
  if (!name || duplicate.value) return;
  folders.value.push(name);
  creating.value = false;
  folder.value = name;
  folderName.value = "";
  query.value = "";
}
onUnmounted(() => urls.forEach((url) => URL.revokeObjectURL(url)));
</script>
<template>
  <div class="suite library">
    <div class="media-tools">
      <Choice v-if="preview && picker" kind="switch" v-model="multi"
        >انتخاب چندتایی</Choice
      >
      <Choice v-else-if="preview" kind="switch" v-model="management"
        >امکانات مدیریت</Choice
      >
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
          <SearchBox
            v-model="query"
            label="جست‌وجوی رسانه با نام، پسوند یا متن جایگزین"
            clear-label="پاک کردن جست‌وجو"
            ><Glyph name="search" :size="17"
          /></SearchBox>
          <SelectBox
            ><select aria-label="پوشه" v-model="folder">
              <option value="">همهٔ پوشه‌ها</option>
              <option v-for="f in folders" :key="f">{{ f }}</option>
            </select></SelectBox
          >
          <Button
            v-if="management"
            variant="solid"
            icon-label="ساخت پوشه"
            title="ساخت پوشه"
            @click="
              folderName = '';
              creating = true;
            "
            ><template #icon><Glyph name="folder-plus" /></template
          ></Button>
        </div>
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
    <Overlay v-model="creating" title="ساخت پوشه">
      <form :id="formId" @submit.prevent="create">
        <Field
          label="نام پوشه"
          v-model="folderName"
          required
          maxlength="64"
          :error="duplicate ? 'پوشه‌ای با این نام وجود دارد.' : ''"
        />
      </form>
      <template #footer
        ><Button
          type="submit"
          :form="formId"
          tone="success"
          :disabled="!folderName.trim() || duplicate"
          >ساخت پوشه</Button
        ></template
      >
    </Overlay>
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
        <UploadDemo
          :preview="preview"
          automatic
          :extensions="extensions"
          :max-m-b="64"
          :destination="destination"
          @complete="add"
        />
      </div>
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
