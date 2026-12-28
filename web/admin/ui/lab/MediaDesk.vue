<script setup>
import { ref, computed, onUnmounted, watch } from "vue";
import Button from "../Button.vue";
import Glyph from "../Glyph.vue";
import SelectBox from "../SelectBox.vue";
import Choice from "./Choice.vue";
import Overlay from "./Overlay.vue";
import Empty from "./Empty.vue";
import Field from "./Field.vue";
import Tabs from "./Tabs.vue";
import { normalize } from "../normalize";
const props = defineProps({ id: String });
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
  removed = ref(null),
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
function add() {
  error.value = "";
  for (const file of input.value.files) {
    const ext = file.name.split(".").pop().toLowerCase();
    if (
      !/^(png|jpe?g|webp|gif|mp4|webm|mp3|wav|pdf|zip|txt|docx|xlsx)$/.test(
        ext,
      ) ||
      !file.name.includes(".") ||
      !file.size ||
      file.size > 64 * 1024 * 1024
    ) {
      error.value = "فایل نامعتبر یا بیش از ۶۴ مگابایت · " + file.name;
      continue;
    }
    const url = URL.createObjectURL(file);
    urls.push(url);
    list.value.unshift({
      url,
      name: file.name.slice(0, -ext.length - 1),
      ext,
      alt: "",
      type: file.type.split("/")[0],
      size: file.size,
      folder: folder.value || "اسناد",
    });
  }
  query.value = "";
  input.value.value = "";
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
      <button
        class="upload-zone"
        @click="
          pending = [...selection];
          dialog = true;
        "
      >
        <Empty v-if="!selection.length" title="انتخاب از کتابخانهٔ رسانه" /><span
          v-else
          >تغییر انتخاب · {{ selection.length.toLocaleString("fa") }} فایل</span
        >
      </button>
      <div class="file-set selected-files" :class="{ linear: mode }">
        <div class="asset-tile" v-for="x in shown" :key="x.url">
          <img v-if="x.type === 'image'" :src="x.url" :alt="x.alt" /><Glyph
            v-else
            name="clipboard-list"
          />
          <bdi>{{ label(x) }}</bdi><small dir="ltr">{{ size(x) }}</small>
          <button
            class="unpick"
            :aria-label="'حذف ' + label(x)"
            @click="selection = selection.filter((y) => y !== x)"
          >
            <Glyph name="x" :size="14" />
          </button>
        </div>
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
          }}</span
          ><Tabs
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
          <template v-if="management"
            ><input
              hidden
              type="file"
              multiple
              ref="input"
              @change="add"
            /><Button @click="input.click()">افزودن فایل</Button></template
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
        <small v-if="error" role="alert">{{ error }}</small>
        <div class="file-set" :class="{ linear: mode }">
          <button
            class="asset-tile"
            v-for="x in matches"
            :key="x.url"
            :aria-pressed="picker ? pending.includes(x) : undefined"
            @click="pick(x)"
          >
            <img v-if="x.type === 'image'" :src="x.url" :alt="x.alt" /><Glyph
              v-else
              name="clipboard-list"
              :size="36"
            />
            <bdi>{{ label(x) }}</bdi><small
              ><bdi dir="ltr">{{ size(x) }}</bdi> · {{ x.folder }}</small
            ><Glyph
              v-if="picker && pending.includes(x)"
              class="picked"
              name="check"
            />
          </button>
        </div>
        <Empty v-if="!matches.length" title="فایلی پیدا نشد" />
        <Button
          v-if="picker"
          @click="
            selection = [...pending];
            dialog = false;
            more = false;
          "
          >تأیید انتخاب · {{ pending.length.toLocaleString("fa") }}</Button
        >
        <Button
          v-if="removed"
          variant="soft"
          @click="
            list.unshift(removed);
            removed = null;
          "
          >بازگردانی {{ removed.name }}</Button
        >
      </div>
    </component>
    <Overlay v-model="detail" :title="label(draft)">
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
        >
        <div class="between">
          <Button
            :disabled="!draft.name?.trim()"
            @click="
              Object.assign(
                list.find((x) => x.url === draft.url),
                draft,
              );
              detail = false;
            "
            >ذخیره</Button
          ><Button
            tone="danger"
            variant="ghost"
            @click="
              removed = list.find((x) => x.url === draft.url);
              list = list.filter((x) => x.url !== draft.url);
              detail = false;
            "
            >حذف</Button
          >
        </div></template
      >
    </Overlay>
  </div>
</template>
