<script setup lang="ts">
import {uploadRetry} from "./ui/uploadRetry"
import {pendingTransfer,saveTransfer,transfer} from "./ui/mediaTransfer"
import Glyph from "./ui/Glyph.vue"
import SelectBox from "./ui/SelectBox.vue"
import DropFile from "./ui/DropFile.vue"
import {ask} from "./ui/confirm"
import { computed, ref, onMounted, onUnmounted } from "vue";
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
  if(n<1024)return n.toLocaleString(t("fa","en"))+" B"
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
        body instanceof Blob ? "application/octet-stream" : "application/json",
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
        "پوشه تکراری یا پر است، فایل در استفاده است یا نسخه تغییر کرده است.",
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
const selected=ref<Asset[]>([]),selecting=ref(false),action=ref(""),destination=ref(""),organizing=ref(false)
const tree=computed(()=>Array.from(new Set(folders.value.flatMap(f=>f.split("/").map((_,i,a)=>a.slice(0,i+1).join("/"))))))
const children=computed(()=>tree.value.filter(f=>f.split("/").slice(0,-1).join("/")===folder.value))
const crumbs=computed(()=>folder.value?folder.value.split("/").map((_,i,a)=>a.slice(0,i+1).join("/")):[])
function browse(f:string){
 folder.value=target.value=f
 search.value="";unused.value=false
 run(()=>list())
}
function choose(f:Asset){
 if(picker)return emit("pick",f.id)
 if(!selecting.value)return change(f)
 selected.value=selected.value.includes(f)?selected.value.filter(x=>x!==f):[...selected.value,f]
}
function organize(kind:string){
 error.value=""
 action.value=kind
 destination.value=kind==="rename"?folder.value:kind==="create"&&folder.value?folder.value+"/":""
 organizing.value=true
}
function commitOperation(){
 run(async()=>{
  const move=action.value==="move"
  await request("?organize=1","POST",JSON.stringify({
    action:action.value,source:move||action.value==="create"?"":folder.value,
    destination:destination.value.trim(),files:move?selected.value.map(({id,revision})=>({id,revision})):[]
  }))
  folder.value=target.value=action.value==="remove"?crumbs.value.at(-2)||"":destination.value.trim()
  organizing.value=selecting.value=false;search.value="";unused.value=false
  await list()
  note.value=t("تغییرات ذخیره شد.","Changes saved.")
 })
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
  selected.value=[]
  files.value = data.files;
  folders.value = data.folders;
  used.value = data.used;
  quota.value = data.quota;
  total.value = data.total;
  offset.value = start;
}
const pending=ref(),sent=ref(0)
let scope=""
function refreshLibrary(){
 if(location.hash==="#library"&&!picker)run(()=>list())
}
onMounted(()=>window.addEventListener("hashchange",refreshLibrary))
onUnmounted(()=>window.removeEventListener("hashchange",refreshLibrary))
onMounted(()=>run(async()=>{
 await list()
 try{
  const saved=await pendingTransfer(picker)
  scope=saved.key
  pending.value=saved.pending
 }catch{scope=""}
}))
function discard(){
 run(async()=>{
  await transfer(scope,pending.value,request,()=>{},true)
  pending.value=undefined
  input.value=undefined
 })
}
function upload() {
  const file = pending.value?.file||input.value
  if (!file) return
  run(async () => {
    const params=pending.value?.params||{name:file.name,imageOnly:String(!!picker),public:String(publish.value),folder:target.value}
    if(!pending.value&&scope&&file.size>0&&file.size<=67108864&&crypto.randomUUID){
      try{pending.value=await saveTransfer(scope,file,params)}catch{scope=""}
    }
    const f=pending.value?await transfer(scope,pending.value,request,(n:number)=>sent.value=n):await uploadRetry(()=>request("?"+new URLSearchParams(params),"POST",file))
    pending.value=undefined
    target.value=params.folder
    search.value = "";
    folder.value = target.value;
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
    <div class="media-space" :data-bytes="used">
      <strong>{{t("فضای مصرف‌شده","Storage used")}}</strong>
      <span>{{(quota?used/quota:0).toLocaleString(t("fa","en"),{style:"percent",maximumFractionDigits:3})}}</span
      ><bdi dir="ltr">{{bytes(used)}} / {{bytes(quota)}}</bdi>
      <small>{{used.toLocaleString(t("fa","en"))}} {{t("بایت با احتساب پیش‌نمایش‌ها و پیوست‌ها","bytes including previews and attachments")}}</small
      ><progress :class="{occupied:used>0}"
        :max="quota || 1"
        :value="used"
        :aria-label="t('فضای رسانه', 'Storage')"
      />
    </div>
    <div v-if="pending" class="resume-media">
      <bdi>{{pending.file.name}}</bdi>
      <span>{{pending.params.folder||t("ریشه","Root")}} · {{pending.params.public==="true"?t("عمومی","Public"):t("خصوصی","Private")}}</span>
      <progress :max="pending.file.size" :value="sent" :aria-label="t('بارگذاری','Upload')"/>
      <button :disabled="busy" @click="upload">{{t("ادامهٔ بارگذاری","Resume upload")}}</button>
      <button :disabled="busy" @click="discard">{{t("لغو","Cancel")}}</button>
    </div>
    <form v-else class="media-tools" @submit.prevent="upload">
      <DropFile v-model="input" :disabled="busy" :accept="picker?'image/png,image/jpeg,image/webp':undefined" :label="t('انتخاب فایل','Choose file')"/>
      <Field
        :label="t('پوشهٔ مقصد', 'Destination folder')"
        v-model="target" dir="ltr" class="folder-path"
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
    <div v-if="!picker" class="file-actions">
      <button class="add-action" :disabled="busy" @click="organize('create')">{{t("پوشهٔ جدید","New folder")}}</button>
      <button v-if="folder" :disabled="busy" @click="organize('rename')">{{t("تغییر مسیر پوشه","Rename folder")}}</button>
      <button v-if="folder&&!children.length&&!total" :disabled="busy" @click="organize('remove')">{{t("حذف پوشهٔ خالی","Remove empty folder")}}</button>
      <button :disabled="busy" :aria-pressed="selecting" @click="selecting=!selecting;selected=[]">{{selecting?t("لغو انتخاب","Cancel"):t("انتخاب چند فایل","Select files")}}</button>
      <button v-if="selected.length" :disabled="busy" @click="organize('move')">{{t("انتقال","Move")}} · {{selected.length.toLocaleString(t("fa","en"))}}</button>
    </div>
    <Overlay v-model="organizing" :title="t('مدیریت پوشه‌ها','Manage folders')">
     <form class="staff-card-form" @submit.prevent="commitOperation">
      <p v-if="action==='remove'">{{t("پوشهٔ خالی حذف شود؟","Delete empty folder?")}} <bdi>{{folder}}</bdi></p>
      <label v-else-if="action==='move'">{{t("مقصد","Destination")}}<SelectBox><select v-model="destination" dir="ltr" class="folder-path"><option value="">{{t("ریشه","Root")}}</option><option v-for="name in tree" :key="name">{{name}}</option></select></SelectBox></label>
      <Field v-else v-model="destination" dir="ltr" class="folder-path" :label="t('مسیر جدید پوشه','New folder path')" required maxlength="180"/>
      <p v-if="error" role="alert">{{error}}</p>
      <button :disabled="busy">{{action==="remove"?t("حذف","Delete"):t("ذخیره","Save")}}</button>
     </form>
    </Overlay>
    <nav class="folder-strip" v-if="folders.length" :aria-label="t('پوشه‌ها','Folders')">
       <button v-for="name in ['',...crumbs,...children]" type="button" :aria-pressed="folder===name" :disabled="busy" @click="browse(name)"><Glyph name="folder-open" :size="17"/>{{name.split("/").pop()||t("همهٔ فایل‌ها","All files")}}</button>
    </nav>
    <form class="media-tools media-search" @submit.prevent="run(() => list())">
      <Field
        v-model="search"
        type="search"
        :label="t('نام یا متن جایگزین', 'Name or alt text')"
      />
      <label
        >{{ t("پوشه", "Folder")
        }}<SelectBox><select v-model="folder" @change="browse(folder)">
          <option value="">{{ t("همه", "All") }}</option>
          <option v-for="name in tree" :key="name">{{ name }}</option>
        </select></SelectBox></label
      >
      <Choice v-model="unused">{{ t("بدون ارجاع", "Unlinked") }}</Choice>
      <button :disabled="busy">
        {{ t("جست‌وجو در رسانه", "Find media") }}
      </button>
    </form>
    <p v-if="error && !dialog && !organizing" role="alert">{{ error }}</p>
    <p role="status">{{ busy ? t("در حال پردازش…", "Working…") : note }}</p>
    <div class="media-cards">
      <button
        v-for="f in files"
        :key="f.id"
        type="button"
        class="asset"
        :aria-pressed="selecting?selected.includes(f):undefined" @click="choose(f)"
      >
        <span v-if="selecting">{{selected.includes(f)?t("✓ انتخاب شد","✓ Selected"):t("انتخاب","Select")}}</span>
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
        <Field v-model="edit.folder" dir="ltr" class="folder-path" :label="t('پوشه', 'Folder')" />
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
