<script setup lang="ts">
import Glyph from "./ui/Glyph.vue"
import SelectBox from "./ui/SelectBox.vue"
import DropFile from "./ui/DropFile.vue"
import {ask} from "./ui/confirm"
import { ref, onMounted } from "vue";
import Field from "./ui/Field.vue";
import Choice from "./ui/Choice.vue";
import Overlay from "./ui/Overlay.vue";
type Asset = {
  id: string;
  name: string;
  alt: string;
  folder: string;
  mime: string;
  public: boolean;
  size: number;
  thumbnail: number;
  references: number;
  revision: number;
  width: number;
  height: number;
};
const { t, picker } = defineProps<{
  t: (fa: string, en: string) => string;
  picker?: boolean;
}>();
const emit = defineEmits<{ pick: [id: string] }>();
const files = ref<Asset[]>([]),
  folders = ref<string[]>([]),
  used = ref(0),
  quota = ref(0),
  total = ref(0),
  offset = ref(0);
const search = ref(""),
  folder = ref(""),
  unused = ref(false),
  busy = ref(false),
  error = ref(""),
  note = ref(""),
  dialog = ref(false),
  edit = ref<Asset>(),
  input = ref<File>(),
  target = ref(""),
  publish = ref(!!picker);
const url = (id: string) => "/media/library/" + id;
function bytes(n: number) {
  return (
    Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 1,
    }).format(
      n >= 1073741824 ? n / 1073741824 : n >= 1048576 ? n / 1048576 : n / 1024,
    ) + (n >= 1073741824 ? " GiB" : n >= 1048576 ? " MiB" : " KiB")
  );
}
async function request(path: string, method = "GET", body?: BodyInit) {
  const res = await fetch("/api/v1/media" + path, {
    method,
    headers: {
      "X-Carvanak": "1",
      "Content-Type":
        body instanceof File ? "application/octet-stream" : "application/json",
    },
    body,
    cache: "no-store",
  });
  if (!res.ok) throw res.status;
  if (res.status !== 204) return res.json();
}
async function run(fn: () => Promise<void>) {
  if (busy.value) return;
  busy.value = true;
  error.value = "";
  note.value = "";
  try {
    await fn();
  } catch (e) {
    const messages: Record<number, string> = {
      409: t(
        "فایل در حال استفاده، تکراری با دسترسی متفاوت یا نسخه قدیمی است.",
        "In use, different access for duplicate or stale version.",
      ),
      413: t(
        "حجم یا ابعاد فایل بیش از حد مجاز است.",
        "Size or dimensions exceeded.",
      ),
      507: t("فضای رسانه کافی نیست.", "Quota exceeded."),
      429: t("پردازشگر مشغول است. دوباره تلاش کنید.", "Busy. Try again."),
      400: t(
        "نام، مسیر پوشه یا محتوای فایل معتبر نیست.",
        "Invalid name, folder or file.",
      ),
    };
    error.value =
      messages[Number(e)] || t("درخواست انجام نشد.", "Request failed.");
  } finally {
    busy.value = false;
  }
}
async function list(start = 0) {
  const data = await request(
    "?" +
      new URLSearchParams({
        q: search.value,
        folder: folder.value,
        unused: unused.value ? "1" : "0",
        images: picker ? "1" : "0",
        offset: String(start),
      }),
  );
  files.value = data.files;
  folders.value = data.folders;
  used.value = data.used;
  quota.value = data.quota;
  total.value = data.total;
  offset.value = start;
}
onMounted(() => run(() => list()));
function upload() {
  const file = input.value;
  if (!file) return;
  run(async () => {
    const f = await request(
      "?" +
        new URLSearchParams({
          name: file.name,
          imageOnly: String(!!picker),
          public: String(publish.value),
          folder: target.value,
        }),
      "POST",
      file,
    );
    search.value = "";
    folder.value = "";
    unused.value = false;
    input.value = undefined;
    await list();
    note.value =
      t("در کتابخانه موجود است · ", "Available in library · ") + f.name;
    if (picker && f.thumbnail) emit("pick", f.id);
  });
}
function change(f: Asset) {
  error.value = "";
  edit.value = { ...f };
  dialog.value = true;
}
async function save(remove = false) {
  const f = edit.value!;
  if (remove && !await ask(t("فایل حذف شود؟ ", "Delete file? ") + f.name)) return;
  run(async () => {
    await request(
      "/" + f.id,
      remove ? "DELETE" : "PUT",
      JSON.stringify({
        name: f.name,
        folder: f.folder,
        public: f.public,
        alt: f.alt,
        revision: f.revision,
      }),
    );
    dialog.value = false;
    await list();
    note.value = t("انجام شد.", "Done.");
  });
}
</script>
<template>
  <div class="library">
    <div class="media-space">
      <strong>{{ t("فضای آزاد","Available") }} · <bdi>{{bytes(Math.max(0,quota-used))}}</bdi></strong>
      <span>{{ t("فضای مصرف‌شده", "Storage used") }}</span
      ><bdi>{{ bytes(used) }} / {{ bytes(quota) }}</bdi
      ><progress
        :max="quota || 1"
        :value="used"
        :aria-label="t('فضای رسانه', 'Storage')"
      />
    </div>
    <form class="media-tools" @submit.prevent="upload">
      <DropFile v-model="input" :disabled="busy" :accept="picker?'image/png,image/jpeg,image/webp':undefined" :label="t('انتخاب فایل','Choose file')"/>
      <Field
        :label="t('پوشهٔ مقصد', 'Destination folder')"
        v-model="target"
        placeholder="products/summer"
      />
      <Choice v-if="!picker" kind="switch" v-model="publish">{{
        t("دسترسی عمومی", "Public")
      }}</Choice>
      <button class="add-action" :disabled="busy||!input">
        {{
          picker
            ? t("بارگذاری عمومی", "Upload public image")
            : t("بارگذاری", "Upload")
        }}
      </button>
    </form>
    <small>{{
      t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP.",
      )
    }}</small>
    <nav class="folder-strip" v-if="folders.length" :aria-label="t('پوشه‌ها','Folders')">
       <button v-for="name in ['',...folders]" type="button" :aria-pressed="folder===name" :disabled="busy" @click="folder=name;run(()=>list())"><Glyph name="folder-open" :size="17"/>{{name||t("همهٔ فایل‌ها","All files")}}</button>
    </nav>
    <form class="media-tools" @submit.prevent="run(() => list())">
      <Field
        v-model="search"
        type="search"
        :label="t('نام یا متن جایگزین', 'Name or alt text')"
      />
      <label
        >{{ t("پوشه", "Folder")
        }}<SelectBox><select v-model="folder">
          <option value="">{{ t("همه", "All") }}</option>
          <option v-for="name in folders" :key="name">{{ name }}</option>
        </select></SelectBox></label
      >
      <Choice v-model="unused">{{ t("بدون ارجاع", "Unlinked") }}</Choice>
      <button :disabled="busy">
        {{ t("جست‌وجو در رسانه", "Find media") }}
      </button>
    </form>
    <p v-if="error && !dialog" role="alert">{{ error }}</p>
    <p role="status">{{ busy ? t("در حال پردازش…", "Working…") : note }}</p>
    <div class="media-cards">
      <button
        v-for="f in files"
        :key="f.id"
        type="button"
        class="asset"
        @click="picker ? emit('pick', f.id) : change(f)"
      >
        <img
          v-if="f.thumbnail"
          :src="url(f.id) + '?thumb=1'"
          :alt="f.alt"
          loading="lazy"
        /><bdi v-else>{{ f.mime }}</bdi> <bdi>{{ f.name }}</bdi><small
          >{{ f.public ? t("عمومی", "Public") : t("خصوصی", "Private") }} ·
          {{ bytes(f.size + f.thumbnail) }} · {{ f.references }}
          {{ t("ارجاع", "links") }}</small
        >
      </button>
    </div>
    <p v-if="!total && !busy">{{ t("فایلی پیدا نشد.", "No files found.") }}</p>
    <div v-if="total > 30" class="pair">
      <button
        type="button"
        :disabled="!offset"
        @click="run(() => list(offset - 30))"
      >
        {{ t("قبلی", "Previous") }}</button
      ><button
        type="button"
        :disabled="offset + 30 >= total"
        @click="run(() => list(offset + 30))"
      >
        {{ t("بعدی", "Next") }}
      </button>
    </div>
    <Overlay v-model="dialog" :title="t('مشخصات فایل', 'File details')">
      <form v-if="edit" @submit.prevent="save()">
        <bdi>{{ edit.id }}</bdi>
        <img
          v-if="edit.thumbnail"
          :src="url(edit.id) + '?thumb=1'"
          :alt="edit.alt"
        />
        <Field
          required
          v-model="edit.name"
          :label="t('نام فایل', 'File name')"
        />
        <Field v-model="edit.folder" :label="t('پوشه', 'Folder')" />
        <Field v-model="edit.alt" :label="t('متن جایگزین', 'Alt text')" />
        <Choice v-model="edit.public" :disabled="!!edit.references">{{
          t("دسترسی عمومی", "Public")
        }}</Choice>
        <a :href="url(edit.id) + '?download=1'">{{
          t("دریافت فایل", "Download")
        }}</a>
        <p v-if="error" role="alert">{{ error }}</p>
        <button :disabled="busy">
          {{ t("ذخیرهٔ فایل", "Save file") }}</button><button
          class="link"
          type="button"
          :disabled="busy || !!edit.references"
          @click="save(true)"
        >
          {{ t("حذف فایل", "Delete file") }}
        </button>
      </form></Overlay
    >
  </div>
</template>
