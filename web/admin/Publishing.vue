<script setup lang="ts">
import SelectBox from "./ui/SelectBox.vue"
import {ask} from "./ui/confirm"
import { computed, ref } from "vue";
import {normalize} from "./ui/normalize";
import MediaPicker from "./MediaPicker.vue";
import DatePicker from "./ui/DatePicker.vue";
import ComboBox from "./ui/ComboBox.vue";
const { t, module: area } = defineProps<{
  t: (fa: string, en: string) => string;
  module: string;
}>();
const nav = area === "navigation",
  base = "/api/v1/" + area;
type Row = Record<string, any>;
const kinds: Record<string, string> = {
  page: t("صفحه", "Page"),
  article: t("مقاله", "Article"),
  category: nav ? t("دستهٔ کالا", "Product category") : t("دستهٔ مقاله", "Topic"),
  collection: t("مجموعه", "Collection"),
  ...(nav
    ? {
        product: t("کالا", "Product"),
        brand: t("برند", "Brand"),
        topic: t("دستهٔ مجله", "Journal topic"),
        link: t("پیوند", "Link"),
        group: t("گروه", "Group"),
      }
    : { banner: t("بنر", "Banner") }),
};
const places = {
  header: t("بالای سایت", "Header"),
  mobile: t("موبایل", "Mobile"),
  account: t("حساب", "Account"),
  footer: t("پایین سایت", "Footer"),
};
const rows = ref<Row[]>([]),
  articles = ref<Row[]>([]),
  terms = ref<Row[]>([]),
  products = ref<Row[]>([]),
  draft = ref<Row>({}),
  kind = ref("page"),
  place = ref("header"),
  busy = ref(false),
  message = ref(""),
  filter = ref(""),
  query = ref(""),
  tags = ref("");
const date = ref<Row>({}),
  time = ref<Row>({});
const dates = {
  start: t("شروع انتشار", "Publish from"),
  end: t("پایان نمایش", "Hide from"),
};
function reset(row?: Row) {
  const data = row
    ? { ...(rows.value.find(x=>x.id===row.id) || row) }
    : nav
      ? {
          location: place.value,
          kind: "link",
          target: "",
          auto: false,
          icon: "",
        }
      : {
          kind: kind.value,
          products: [],
          tags: [],
          brand: "",
          category: "",
          maxPrice: 0,
        };
  draft.value = {
    title: "",
    parent: "",
    position: 0,
    image: "",
    published: false,
    ...data,
  };
  tags.value = (data.tags || []).join("، ");
  for (const key of Object.keys(dates)) {
    const d = data[key] ? new Date(data[key]) : null;
    const local = d
      ? new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString()
      : "";
    date.value[key] = local.slice(0, 10);
    time.value[key] = local.slice(11, 16) || "00:00";
  }
}
reset();
async function api(path: string, method = "GET", doc?: Row) {
  const r = await fetch(path, {
    method,
    headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
    body: doc ? JSON.stringify(doc) : undefined,
  });
  if (!r.ok)
    throw new Error(
      r.status === 409
        ? t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh.",
          )
        : r.status === 401
          ? t("دوباره وارد شوید.", "Sign in again.")
          : t(
              "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
              "Check content, images, destination and dates.",
            ),
    );
  return r.status === 204 ? null : r.json();
}
async function run(fn: () => Promise<void>) {
  if (busy.value) return;
  busy.value = true;
  message.value = "";
  try {
    await fn();
  } catch (e) {
    message.value = (e as Error).message;
  } finally {
    busy.value = false;
  }
}
async function refresh() {
  const [list, dir, entries] = await Promise.all([
    api(base),
    api("/api/v1/catalog/taxonomy"),
    nav ? api("/api/v1/content") : null,
  ]);
  rows.value = list;
  terms.value = dir.terms;
  articles.value = entries || list;
  await search();
}
async function search() {
  const result = await api(
    "/api/v1/catalog/groups?q=" + encodeURIComponent(query.value),
  );
  const keep = products.value.filter(
    (x) => draft.value.target === x.id || draft.value.products?.includes(x.id),
  );
  products.value = [
    ...new Map([...keep, ...result].map((x) => [x.id, x])).values(),
  ];
}
function select(k: string) {
  if (nav) place.value = k;
  else kind.value = k;
  filter.value = "";
  message.value = "";
  reset();
}
const subset = computed(() =>
  rows.value.filter((x) =>
    nav ? x.location === place.value : x.kind === kind.value,
  ),
);
function path(x: Row, list: Row[]) {
  const names = [x.title || x.name];
  let p = x.parent;
  while (p && names.length < 10) {
    const parent = list.find((y) => y.id === p);
    if (!parent) break;
    names.unshift(parent.title || parent.name);
    p = parent.parent;
  }
  return names.join(" / ");
}
const tree = computed(() => {
  const list=nav?subset.value:rows.value.filter(x=>x.kind==="category")
  const children=new Map<string,Row[]>(),ids=new Set(list.map(x=>x.id))
  for(const x of list){
    const parent=ids.has(x.parent)?x.parent:""
    if(!children.has(parent))children.set(parent,[])
    children.get(parent)!.push(x)
  }
  const result:Row[]=[],seen=new Set()
  function walk(id:string,depth:number,blocked:boolean){
    for(const x of (children.get(id)||[]).sort((a,b)=>a.position-b.position||a.title.localeCompare(b.title,"fa"))){
      if(seen.has(x.id))continue
      seen.add(x.id)
      const omit=blocked||x.id===draft.value.id
      result.push({...x,depth,omit,label:path(x,list),branch:children.has(x.id)})
      walk(x.id,depth+1,omit)
    }
  }
  walk("",0,false)
  return result
})
const parents=computed(()=>tree.value.filter(x=>!x.omit))
const shown=computed(()=>{
 const source=nav||kind.value==="category"?tree.value:subset.value.map(x=>({...x,label:path(x,rows.value),depth:0}))
 return source.filter(x=>normalize(x.label).includes(normalize(filter.value)))
})
function options(k: string) {
  const src =
    k === "product"
      ? products.value
      : k === "brand" || k === "category"
        ? terms.value.filter((x) => x.kind === k)
        : articles.value.filter(
            (x) => x.kind === (k === "topic" ? "category" : k),
          );
  const values = src.map((x) => ({ value: x.id, label: path(x, src) }));
  if (k === "product") {
    for (const id of nav ? [draft.value.target] : draft.value.products || []) {
      if (id && !values.some((v) => v.value === id))
        values.push({
          value: id,
          label:
            t("کالای انتخاب‌شده", "Selected product") + " · " + id.slice(0, 8),
        });
    }
  }
  return values;
}
async function save(remove = false) {
  if (!remove && document.querySelector("#" + area + " [aria-invalid=true]")) {
    message.value = t("تاریخ را بررسی کنید.", "Check the date.");
    return;
  }
  const v = { ...draft.value };
  delete v.label;
  if (remove && !await ask(t("این مورد حذف شود؟", "Delete this entry?"))) return;
  run(async () => {
    if (!nav) {
      v.tags = tags.value
        .split(/[,،]/)
        .map((s) => s.trim())
        .filter(Boolean);
      for (const key of Object.keys(dates))
        v[key] = date.value[key]
          ? new Date(
              date.value[key] + "T" + (time.value[key] || "00:00"),
            ).toISOString()
          : null;
    }
    await api(
      base + (v.id ? "/" + v.id : ""),
      remove ? "DELETE" : v.id ? "PUT" : "POST",
      remove ? { revision: v.revision } : v,
    );
    reset();
    await refresh();
    message.value = remove ? t("حذف شد", "Deleted") : t("ذخیره شد", "Saved");
  });
}
function preview(v: Row) {
  const prefix: Row = {
    article: "blog",
    category: "topics",
    page: "pages",
    collection: "collections",
  };
  return "/" + prefix[v.kind] + "/" + encodeURIComponent(v.slug);
}
</script>
<template>
  <details
    :id="area"
    class="tax publisher"
    @toggle.self="($event.target as HTMLDetailsElement).open && run(refresh)"
  >
    <summary>
      {{
        nav
          ? t("فهرست‌های فروشگاه", "Store menus")
          : t("محتوا و مجله", "Content and journal")
      }}
    </summary>
    <nav>
      <button
        v-for="(label, key) in nav ? places : kinds"
        :aria-pressed="key === (nav ? place : kind)"
        @click="select(String(key))"
      >
        {{ label }}
      </button>
    </nav>
    <div class="pub-grid">
      <div>
        <input
          type="search"
          v-model="filter"
          :placeholder="t('جست‌وجو در عنوان', 'Find a title')"
          :aria-label="t('جست‌وجو در عنوان', 'Find a title')"
        />
        <div class="pub-line">
          <button class="link" @click="reset()">
            {{ t("＋ مورد جدید", "New entry") }}</button><button
            class="link"
            @click="run(refresh)"
          >
            {{ t("تازه‌سازی", "Refresh") }}
          </button>
        </div>
        <p v-if="!shown.length && !busy">
          {{ t("هنوز موردی برای نمایش نیست.", "No entries to display.") }}
        </p>
        <ul>
          <li v-for="v in shown" :key="v.id" :class="{child:v.depth}" :style="{paddingInlineStart:Math.min(v.depth,5)*14+'px'}">
            <button
              type="button"
              class="link"
              @click="reset(v)"
              :aria-pressed="draft.id === v.id"
            >
              <bdi :title="v.label"><span v-if="v.depth" aria-hidden="true">↳ </span>{{ v.depth && !filter ? v.title : v.label }}</bdi><small>{{
                !v.published
                  ? t("پیش‌نویس", "Draft")
                  : v.start && Date.parse(v.start) > Date.now()
                    ? t("زمان‌دار", "Scheduled")
                    : v.end && Date.parse(v.end) <= Date.now()
                      ? t("پایان‌یافته", "Expired")
                      : t("فعال", "Enabled")
              }}</small>
            </button>
          </li>
        </ul>
      </div>
      <form @submit.prevent="save()" :key="draft.id || kind + place">
        <label
          >{{ t("عنوان", "Title")
          }}<input
            name="editor-title"
            required
            v-model="draft.title"
            dir="auto"
        /></label>
        <template v-if="nav">
          <label
            >{{ t("نوع مقصد", "Destination type")
            }}<SelectBox><select
              name="destination"
              v-model="draft.kind"
              @change="
                draft.target = '';
                draft.auto = false;
              "
            >
              <option v-for="(label, k) in kinds" :value="k">
                {{ label }}
              </option>
            </select></SelectBox></label
          >
          <label v-if="draft.kind === 'link'"
            >{{ t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")
            }}<input
              name="target"
              dir="ltr"
              v-model="draft.target"
              required
              placeholder="/blog"
          /></label>
        </template>
        <template v-else>
          <label
            >{{
              t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title",
              )
            }}<input name="slug" v-model="draft.slug" dir="auto"
          /></label>
          <label v-if="kind === 'banner'"
            >{{ t("پیوند بنر", "Banner URL")
            }}<input dir="ltr" v-model="draft.link"
          /></label>
          <template v-else>
            <label
              >{{ t("خلاصه و توضیح جست‌وجو", "Summary and search description")
              }}<textarea v-model="draft.summary" rows="2" />
            </label>
            <label
              >{{ t("متن", "Body")
              }}<textarea
                name="body"
                dir="auto"
                v-model="draft.body"
                rows="6"
              />
            </label>
          </template>
          <template v-if="kind === 'article'"
            ><label
              >{{ t("نویسنده", "Author")
              }}<input v-model="draft.author" /></label
            ><label
              >{{ t("برچسب‌ها با ویرگول", "Comma-separated tags")
              }}<input v-model="tags" /></label
          ></template>
        </template>
        <ComboBox v-if="nav || kind === 'category' || kind === 'article'" searchable
          v-model="draft.parent" :label="nav?t('والد','Parent'):t('دستهٔ بالادست','Parent topic')"
          :options="[{value:'',label:t('ریشه','Root')},...parents.map(v=>({label:v.label,value:v.id}))]"/>
        <template
          v-if="
            nav
              ? draft.kind === 'product'
              : ['collection', 'article', 'page'].includes(kind)
          "
        >
          <div class="pub-line">
            <input
              v-model="query"
              type="search"
              :aria-label="t('نام کالا', 'Product name')"
              @keydown.enter.prevent="run(search)"
            /><button type="button" class="link" @click="run(search)">
              {{ t("جست‌وجوی کالا", "Find products") }}
            </button>
          </div>
          <ComboBox
            v-if="!nav"
            v-model="draft.products"
            :label="t('کالاهای مرتبط', 'Linked products')"
            multiple
            searchable
            clearable
            :max="100"
            :options="options('product')"
          />
        </template>
        <template v-if="nav && !['group', 'link'].includes(draft.kind)">
          <ComboBox searchable :label="t('مقصد','Destination')" v-model="draft.target" :options="options(draft.kind)" required/>
          <label
            class="pub-check"
            v-if="['topic', 'category'].includes(draft.kind)"
            ><input type="checkbox" v-model="draft.auto" />{{
              t("افزودن خودکار زیردسته‌ها", "Include descendants")
            }}</label
          >
        </template>
        <template v-if="!nav && kind === 'collection'">
          <label v-for="key in ['category', 'brand']"
            >{{
              key === "category"
                ? t("دستهٔ کالا", "Product category")
                : t("برند", "Brand")
            }}<SelectBox><select v-model="draft[key]">
              <option value="">—</option>
              <option v-for="v in options(key)" :value="v.value">
                {{ v.label }}
              </option>
            </select></SelectBox></label
          >
          <label
            >{{
              t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none",
              )
            }}<input type="number" min="0" v-model.number="draft.maxPrice"
          /></label>
        </template>
        <div
          v-for="key in nav
            ? ['image', 'icon']
            : kind === 'banner'
              ? ['image', 'mobile']
              : ['image']"
          class="pub-line"
        >
          <img
            v-if="draft[key]"
            width="50"
            height="50"
            :src="'/media/library/' + draft[key] + '?thumb=1'"
            alt=""
          />
          <MediaPicker
            :t="t"
            :label="
              key === 'icon'
                ? t('انتخاب آیکون', 'Pick icon')
                : key === 'mobile'
                  ? t('تصویر موبایل', 'Mobile image')
                  : t('انتخاب تصویر', 'Pick image')
            "
            @pick="(id) => (draft[key] = id)"
          />
          <button
            v-if="draft[key]"
            class="link"
            type="button"
            @click="draft[key] = ''"
          >
            {{ t("برداشتن", "Remove") }}
          </button>
        </div>
        <label
          >{{ t("ترتیب", "Position")
          }}<input
            type="number"
            min="0"
            v-model.number="draft.position"
            required
        /></label>
        <details v-if="!nav">
          <summary>
            {{ t("زمان‌بندی به وقت دستگاه", "Schedule in device time") }}
          </summary>
          <div class="pub-line" v-for="(label, k) in dates">
            <DatePicker
              v-model="date[k]"
              :label="label"
              :calendar="t('persian', 'gregory')"
            /><input type="time" v-model="time[k]" :aria-label="label" />
          </div>
        </details>
        <label class="pub-check"
          ><input
            name="published"
            type="checkbox"
            v-model="draft.published"
          />{{ t("انتشار در فروشگاه", "Publish on storefront") }}</label
        >
        <button :disabled="busy">{{ t("ذخیره تغییرها", "Save entry") }}</button>
        <a
          v-if="!nav && draft.id && draft.published && kind !== 'banner'"
          :href="preview(draft)"
          target="_blank"
          rel="noopener"
          >{{ t("مشاهده در فروشگاه", "Open storefront") }}</a
        >
        <button
          v-if="draft.id"
          type="button"
          class="link"
          :disabled="busy"
          @click="save(true)"
        >
          {{ t("حذف مورد", "Delete entry") }}
        </button>
        <p role="status" aria-live="polite">
          {{ busy ? t("در حال دریافت…", "Loading…") : message }}
        </p>
      </form>
    </div>
  </details>
</template>
